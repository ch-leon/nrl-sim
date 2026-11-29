#!/usr/bin/env python3
"""Verify official League soak output for #870, including the read-only pilot."""
import argparse
from collections import Counter
from itertools import product
import gzip
import json
from pathlib import Path


PACKS = ('au', 'uk')
COHORTS = ('camp', 'bonus')
ARMS = ('before', 'after')
PERSONAS = ('careless', 'casual-weekly', 'min-maxer', 'newcomer')
DIFFICULTIES = ('easy', 'normal', 'hard')
SEEDS = (7919, 15838, 23757, 31676, 39595, 47514, 55433, 63352)


def read(directory, cohort, pack, arm):
    path = Path(directory) / f'{cohort}-{pack}-{arm}.json'
    if path.exists():
        return json.loads(path.read_bytes())
    with gzip.open(str(path) + '.gz', 'rt') as source:
        return json.load(source)


def check_recipe(data, pack, cohort, pilot):
    seeds, personas, difficulties = ((SEEDS[:1], ('min-maxer',), ('normal',))
                                     if pilot else (SEEDS, PERSONAS, DIFFICULTIES))
    assert (data['schema'], data['careerMode'], data['pack'], data['cardWeek']) == (1, 'league', pack, True)
    assert data.get('bonusEvents') == ('cup-showground' if cohort == 'bonus' else None)
    assert data['seasons'] == 1 and data['seeds'] == len(seeds) and data.get('observeFatigue') is True
    assert data['liveRivals'] is False and not data['tuning'] and 'weeks' not in data and 'shard' not in data
    assert tuple(data['match'][k] for k in ('fieldLength', 'halves', 'halfMinutes', 'totalMinutes')) == (100, 2, 2.5, 5)
    expected = set(product(seeds, personas, difficulties))
    actual = [(r['seed'], r['persona'], r['difficulty']) for r in data['results']]
    assert len(actual) == len(expected) and set(actual) == expected
    for r in data['results']:
        assert not r['problems'], (r['seed'], r['persona'], r['difficulty'], r['problems'])
        assert r['intervals'] == 25 and len(r['seasons']) == 1 and r['seasons'][0]['season'] == 1
        assert r['seasons'][0]['status'] in ('complete', 'sacked')
        assert r['saves'] == ['initial-choice', 'season-1-entry', f"season-1-{r['seasons'][0]['status']}"]


def check_observer(row, arm):
    s = row['seasons'][0]
    e = s['feeEvidence']
    assert e['staffCards'] == 0 and not e['staffCadence']
    assert e['endpoint']['interval'] == row['intervals']
    deals = {(d['grant'], d['cardId']) for d in e['deals']}
    choices = {(d['grant'], d['cardId']) for d in e['choices']}
    assert len(deals) == len(e['deals']) and len(choices) == len(e['choices']) and choices <= deals
    totals = Counter((a['action'], a['quote']['type']) for a in e['transitions'])
    for card_type in ('player', 'dilemma'):
        assert totals['take', card_type] == s['cardsKept'].get(card_type, 0)
        assert totals['play', card_type] == s['cardsPlayed'].get(card_type, 0)
    assert len(e['boosts']) == s['cardsPlayed'].get('capBoost', 0)
    assert all(b['capAfter'] > b['capBefore'] and
               b['capAfter'] - b['capBefore'] == b['headroomAfter'] - b['headroomBefore'] for b in e['boosts'])
    taken = Counter(c['id'] for a in e['transitions'] if a['action'] == 'take' for c in a['copies'])
    ended = Counter(c['id'] for a in e['transitions'] if a['action'] in ('play', 'discard') for c in a['copies'])
    ended.update(c['id'] for h in e['endpoint']['holds'] for c in h['copies'])
    assert taken == ended and set(taken.values()) <= {1}
    for a in e['transitions']:
        q = a['quote']
        if a['action'] == 'take':
            assert (a['grant'], a['cardId']) in choices and len(a['copies']) == 1
        if a['action'] == 'play':
            assert a['copies'] and a['feePaid'] == q['fee'] and a['releasePaid'] == q['release']
            assert all(c['interval'] <= a['interval'] for c in a['copies'])
        if arm == 'before' or q['type'] == 'dilemma':
            assert a['feePaid'] == q['fee'] == 0
        elif q['type'] == 'player':
            assert q['fee'] == {'common': 8000, 'rare': 16000, 'gold': 24000}[q['tier']]
    assert (s['cashRound7'] is None) == (e['headroomRound7'] is None)
    return e


def load_pairs(directory, pilot=False):
    pairs = []
    for cohort, pack in product(COHORTS, PACKS):
        arms = [read(directory, cohort, pack, arm) for arm in ARMS]
        for arm, data in zip(ARMS, arms):
            check_recipe(data, pack, cohort, pilot)
            for r in data['results']:
                check_observer(r, arm)
        seedkey = lambda r: (r['seed'], r['persona'], r['difficulty'])
        before, after = [sorted(d['results'], key=seedkey) for d in arms]
        for b, a in zip(before, after):
            assert seedkey(b) == seedkey(a)
            regular = lambda r: [(f['fixtureId'], f['round'], f['week'])
                                 for f in r['seasons'][0]['fixtures'] if f['kind'] == 'regular']
            assert regular(b) == regular(a), (cohort, pack, seedkey(b))
            pairs.append((cohort, pack, b, a))
    return pairs


def verify_pilot(control, observed):
    pairs = load_pairs(observed, pilot=True)
    for cohort, pack, arm in product(COHORTS, PACKS, ARMS):
        plain = read(control, cohort, pack, arm)
        traced = read(observed, cohort, pack, arm)
        for row in traced['results']:
            for season in row['seasons']:
                del season['feeEvidence']
        assert traced == plain, (cohort, pack, arm, 'observer changed official output')
    print(f'{len(pairs)} matched pilot pairs, {2 * len(pairs)} unaltered official outputs, no problems or changed regular fixture IDs.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('observed', type=Path)
    parser.add_argument('--control', type=Path)
    args = parser.parse_args()
    if args.control:
        verify_pilot(args.control, args.observed)
    else:
        pairs = load_pairs(args.observed)
        print(f'{len(pairs)} exact pairs, {2 * len(pairs)} careers, {6 * len(pairs)} verified save/reloads.')
