#!/usr/bin/env python3
"""Render fee evidence from saved #870 persona-soak JSON. This does not run the sim."""
import argparse
from collections import Counter, defaultdict
from math import ceil
from pathlib import Path
from random import Random
from statistics import mean, median

from verify_matrix import SEEDS, load_pairs


def cash(n, signed=False):
    sign = '-' if n < 0 else '+' if signed else ''
    return f'{sign}${abs(n):,.0f}'


def table(columns, rows):
    return '\n'.join(['| ' + ' | '.join(columns) + ' |',
                      '| ' + ' | '.join('---' for _ in columns) + ' |',
                      *('| ' + ' | '.join(str(v) for v in row) + ' |' for row in rows)])


def has_cap_refusal(q):
    return 'salary-cap room' in (q['refusal'] or '').lower()


def blocked(quotes, count_copies=True):
    return Counter({name: sum(len(q['copies']) if count_copies else 1 for q in quotes if predicate(q))
                    for name, predicate in (
                        ('short', lambda q: q['short']),
                        ('feeAlone', lambda q: q['short'] and q['fee'] > 0 and q['cash'] < q['fee']),
                        ('releaseTips', lambda q: q['short'] and (q['fee'] == 0 or q['cash'] >= q['fee'])),
                        ('shortCap', lambda q: q['short'] and q['capGap'] > 0),
                        ('reserve', lambda q: q['reserveShort']),
                        ('capRefusal', has_cap_refusal),
                        ('capGap', lambda q: q['capGap'] > 0),
                    )})


def summarize(s):
    e = s['feeEvidence']
    wanted = lambda rows: [a for a in rows if a['quote']['type'] == 'player']
    actions = wanted(e['transitions'])
    counts = Counter(a['action'] for a in actions)
    offers = [d for d in e['deals'] if d['type'] == 'player']
    seen = [d for d in e['choices'] if d['type'] == 'player']
    counts.update({'dealt': len(offers), 'viewed': len(seen), 'unviewed': len(offers) - len(seen),
                   'cashRound7Observed': int(s['cashRound7'] is not None), 'complete': int(s['status'] == 'complete'),
                   'sacked': int(s['status'] == 'sacked'), 'endCashNegative': int(s['cash'] < 0),
                   'boostUses': len(e['boosts']), 'boostCareers': int(bool(e['boosts'])),
                   'boostCapAdded': sum(b['capAfter'] - b['capBefore'] for b in e['boosts']),
                   'dilemmaTakes': s['cardsKept'].get('dilemma', 0), 'dilemmaPlays': s['cardsPlayed'].get('dilemma', 0)})
    for key, value in blocked(seen, False).items():
        counts['choice_' + key] += value
    tiers = defaultdict(Counter)
    for d in offers:
        tiers[d['tier']]['dealt'] += 1
    waits = defaultdict(list)
    observed_waits = defaultdict(Counter)
    for a in actions:
        cat, method, q = a['action'], a['method'], a['quote']
        t = tiers[q['tier']]
        t[cat] += 1
        if cat == 'take':
            counts['take_' + q['intent']] += 1
            if method == 'direct':
                counts['directKeep'] += 1
            elif a['stackAfter'] == 0:
                counts['instantKeep'] += 1
            elif a['stackBefore']:
                counts['merge'] += 1
            else:
                counts['newStack'] += 1
            continue
        ages = [a['interval'] - c['interval'] for c in a['copies']]
        waits[cat].extend(ages)
        if cat == 'play':
            counts[q['intent']] += 1
            counts['playCopies'] += len(ages)
            t[q['intent']] += 1
            for tag, value in [('fee', a['feePaid']), ('release', a['releasePaid'])]:
                counts[tag] += value
                counts[tag + '_' + q['intent']] += value
                t[tag + '_' + q['intent']] += value
            waits[q['intent']].extend(ages)
        else:
            counts['discardCopies'] += len(ages)
            for key, value in blocked([{**q, 'copies': a['copies']}]).items():
                counts['discard_' + key] += value

    for w in e['heldWeeks']:
        held = [q for q in w['cards'] if q['type'] == 'player']
        if not held:
            continue
        counts['heldClubWeeks'] += 1
        for key, value in blocked(held).items():
            counts['heldCopyWeeks_' + key] += value
            counts['heldClubWeeks_' + key] += int(value > 0)
        for card in held:
            for key, hit in (('cashWait', card['short']), ('reserveWait', card['reserveShort']), ('capWait', has_cap_refusal(card))):
                if hit:
                    observed_waits[key].update(c['id'] for c in card['copies'])

    for key, samples in observed_waits.items():
        waits[key].extend(samples.values())

    endpoint = [q for q in e['endpoint']['holds'] if q['type'] == 'player']
    counts['endCopies'] += sum(len(h['copies']) for h in endpoint)
    for key, value in blocked(endpoint).items():
        counts['end_' + key] += value
    for h in endpoint:
        waits['censored'].extend(e['endpoint']['interval'] - c['interval'] for c in h['copies'])
    counts['unplayedCashShort'] = counts['discard_short'] + counts['end_short']
    counts['unplayedCashShortCapOverlap'] = counts['discard_shortCap'] + counts['end_shortCap']
    counts['unplayedCopies'] = counts['discardCopies'] + counts['endCopies']
    counts['hadCashShortWeek'] = int(counts['heldClubWeeks_short'] > 0)
    counts['hadReserveWeek'] = int(counts['heldClubWeeks_reserve'] > 0)
    assert counts['take'] == counts['newStack'] + counts['merge'] + counts['instantKeep'] + counts['directKeep']
    assert counts['take'] == counts['playCopies'] + counts['unplayedCopies']
    return {'season': s, 'counts': counts, 'tiers': tiers, 'waits': waits}


def case_metrics(case):
    s = case['season']
    e = s['feeEvidence']
    return {**case['counts'], **{k: s[k] for k in ('cashRound7', 'cash', 'wins', 'ladderPosition', 'strikes')},
            'headroomRound7': e['headroomRound7'], 'headroom': e['endpoint']['headroom'],
            'capLevel': e['endpoint']['capLevel'], 'cap': e['endpoint']['cap']}


def mean_or_none(values):
    return mean(values) if values else None


def format_mean(x):
    return '—' if x is None else f'{x:,.2f}'


BOOTSTRAPS = 10_000


def paired(stats, key):
    samples = [(seed, b.get(key, 0), a.get(key, 0)) for seed, b, a in stats]
    samples = [(seed, b, a) for seed, b, a in samples if b is not None and a is not None]
    if not samples:
        return '—'
    grouped = defaultdict(list)
    for seed, b, a in samples:
        grouped[seed].append(a - b)
    totals = {s: (sum(v), len(v)) for s, v in grouped.items()}
    rng = Random(870)
    seeds = sorted(totals)
    def resample():
        draw = [totals[rng.choice(seeds)] for _ in seeds]
        return sum(x[0] for x in draw) / sum(x[1] for x in draw)
    boots = sorted(resample() for _ in range(BOOTSTRAPS))
    low, high = boots[249], boots[9749]
    b = mean(b for _, b, _ in samples)
    a = mean(a for _, _, a in samples)
    f = cash if key in ('cashRound7', 'cash', 'headroomRound7', 'headroom', 'cap') else lambda n, signed=False: f'{n:+.2f}' if signed else format_mean(n)
    return f'{f(b)} → {f(a)} · {f(a - b, True)} [{f(low, True)}, {f(high, True)}], n={len(samples)}'


def totals(cases, key):
    return sum(x['counts'][key] for x in cases)


def span(values):
    if not values:
        return '— (0)'
    points = sorted(values)
    return f'{median(points):g} / {points[ceil(.9 * len(points)) - 1]} / {points[-1]} ({len(points):,})'


def render(directory):
    raw = load_pairs(directory)
    pairs = [(cohort, pack, b, summarize(b['seasons'][0]), summarize(a['seasons'][0])) for cohort, pack, b, a in raw]
    assert len(pairs) == 384 and {p[2]['seed'] for p in pairs} == set(SEEDS)
    cohorts = [('All', pairs), ('Camp only', [p for p in pairs if p[0] == 'camp']),
               ('Cup + Showground', [p for p in pairs if p[0] == 'bonus'])]
    cases = [[p[i] for p in pairs] for i in (3, 4)]
    b, a = cases
    chunks = []
    totals_pair = lambda key, rows=cases: tuple(totals(r, key) for r in rows)
    cohort_stats = [[(r['seed'], case_metrics(b), case_metrics(a)) for _, _, r, b, a in rows] for _, rows in cohorts]
    chunks += ['## Cash and League results', '',
               'Values are **before → after · paired change [95% seed-block interval]**. The interval resamples the same eight seeds across their matched packs, personas, difficulties and cohorts 10,000 times. It describes this cohort.', '',
               table(('Mean per career', *(label for label, _ in cohorts)),
                     [(label, *(paired(rows, key) for rows in cohort_stats)) for key, label in (
                         ('cashRound7', 'Cash after League round 7'), ('cash', 'Ending cash'), ('wins', 'Regular League wins'),
                         ('ladderPosition', 'Ladder position (lower is better)'), ('strikes', 'Strikes'),
                         ('signing', 'New player-card signings'), ('upgrade', 'Active player-card upgrades'),
                     )]), '']
    chunks += ['## Player-card arrivals, keeps and plays', '',
               'Marquee Gamble is separate. The deal counts each unique saved `(grant, card ID)` once, including unviewed faces. A take consumes one keep and represents one copy. One played stack may use several copies. The play counts are actions.', '',
               table(('Player-card count', 'Before', 'After'), [(label, *totals_pair(key)) for key, label in (
                   ('dealt', 'Faces dealt'), ('viewed', 'Faces first evaluated by the bot'), ('unviewed', 'Dealt faces never evaluated'),
                   ('take', 'Takes / copies acquired'), ('newStack', 'Takes into a new hand slot'), ('merge', 'Takes merged into a held stack'),
                   ('directKeep', 'Takes played directly from the pick'), ('instantKeep', 'Takes immediately applied as an active upgrade'),
                   ('play', 'Play actions'), ('signing', 'New signing actions'), ('upgrade', 'Active upgrade actions'),
                   ('playCopies', 'Copies consumed by play'), ('discardCopies', 'Copies discarded'), ('endCopies', 'Copies held at the endpoint'),
                   ('dilemmaTakes', 'Marquee Gamble takes'), ('dilemmaPlays', 'Marquee Gamble plays'),
               )]), '']
    chunks += [table(('Tier', 'Fee on this Local schedule', 'Dealt B / A', 'Taken B / A', 'Signings B / A',
                     'Upgrades B / A', 'Paid fees S / U (after)', 'Release payouts (B / A)'),
                    [(tier.title(), cash(fee), *tier_row(cases, tier)) for tier, fee in (('common', 8000), ('rare', 16000), ('gold', 24000))]),
               '', table(('Cash actually paid', 'Before', 'After'), [(label, *(cash(x) for x in totals_pair(key))) for key, label in (
                   ('fee_signing', 'Tier fees for new signings'), ('fee_upgrade', 'Tier fees for active upgrades'),
                   ('release_signing', 'Release payouts for new signings'), ('release_upgrade', 'Release payouts for active upgrades'),
               )]), '']
    chunks += ['## Cash, reserve, cap and the wait', '',
               'Held weeks are sampled once per career interval after Card Week decisions and before ordinary management. A club-week counts once per reason. It can count under more than one reason when several cards are held. A copy-week counts each held copy, including each copy in a merged stack. An actual cap refusal comes from the play quote. A cap gap is the quoted incoming salary shortfall after a still-present named release and can coexist with an earlier cash refusal. The reserve guard counts game-legal cards whose play would leave cash at or below the persona’s reserve. Endpoint and discard cash status are observed affordability, so they can overlap other blockers.', '',
               table(('Measure', 'Before', 'After'), [(label, *totals_pair(key)) for key, label in (
                   ('heldClubWeeks', 'Club-weeks holding a player card'), ('heldClubWeeks_short', 'Club-weeks with an actual cash-short card'),
                   ('heldCopyWeeks_short', 'Cash-short copy-weeks'), ('hadCashShortWeek', 'Careers with a cash-short held week'),
                   ('heldCopyWeeks_feeAlone', 'Cash-short copy-weeks where the tier fee alone exceeded cash'),
                   ('heldCopyWeeks_releaseTips', 'Remaining cash-short copy-weeks involving a release'),
                   ('heldClubWeeks_reserve', 'Club-weeks with a reserve-only block'), ('heldCopyWeeks_reserve', 'Reserve-only copy-weeks'),
                   ('hadReserveWeek', 'Careers with a reserve-only held week'), ('heldClubWeeks_capRefusal', 'Club-weeks with a game cap refusal'),
                   ('heldCopyWeeks_capRefusal', 'Game cap-refusal copy-weeks'), ('heldCopyWeeks_capGap', 'Mathematical cap-gap copy-weeks'),
                   ('heldCopyWeeks_shortCap', 'Copy-weeks with both cash shortfall and cap gap'), ('choice_short', 'Cash-short faces at first evaluation'),
                   ('choice_reserve', 'Reserve-only faces at first evaluation'), ('choice_capRefusal', 'Faces with a game cap refusal at first evaluation'),
                   ('unplayedCopies', 'Copies never played by the endpoint'), ('discard_short', 'Cash-short copies at discard'),
                   ('end_short', 'Cash-short copies still held at the endpoint'),
                   ('unplayedCashShort', 'Unplayed copies cash-short at discard or endpoint'),
                   ('unplayedCashShortCapOverlap', 'Of those, copies with a measured cap gap'),
               )]), '',
               'Wait is elapsed calendar intervals since take. Zero includes direct and other same-interval plays. Endpoint-held copies are right-censored. The table gives median / nearest-rank p90 / maximum (copy count).', '',
               table(('Copy outcome', 'Before', 'After'), [(label, *(span([v for c in arm for v in c['waits'][key]]) for arm in cases))
                     for key, label in (('play', 'All plays'), ('signing', 'Played to sign'), ('upgrade', 'Played to upgrade'),
                                        ('discard', 'Discarded'), ('censored', 'Still held at endpoint'))]), '']
    chunks += ['The next table counts observed blocked intervals per affected copy. Intervals can be nonconsecutive.', '',
               table(('Reason', 'Before', 'After'), [(label, *(span([v for c in arm for v in c['waits'][key]]) for arm in cases))
                     for key, label in (('cashWait', 'Cash short'), ('reserveWait', 'Reserve only'), ('capWait', 'Game cap refusal'))]), '']
    chunks += ['## Cap boost and headroom', '',
               table(('Measure', 'Before', 'After'), [(label, *(cash(v) if key == 'boostCapAdded' else v for v in totals_pair(key))) for key, label in (
                   ('boostUses', 'Cap boosts played'), ('boostCareers', 'Careers that used a boost'),
                   ('boostCapAdded', 'Total annual cap added at the actual boost plays'),
                   ('endCashNegative', 'Careers finishing below $0'), ('sacked', 'Sacked at season close'),
               )]), '', table(('Mean per career', 'Before → after · paired change'), [(label, paired(cohort_stats[0], key))
                            for key, label in (('cap', 'Published annual cap at endpoint'), ('capLevel', 'Purchased cap level'),
                                               ('headroomRound7', 'Cap headroom after League round 7'), ('headroom', 'Cap headroom at endpoint'))]),
               '', 'Headroom is published cap less signed salary commitment. It is recorded separately from cash and from the roster needed for a particular offer.', '']
    chunks += ['## Split by persona and difficulty', '',
               table(('Group', 'n pairs', 'R7 cash B / A', 'End cash B / A', 'Signings B / A per career', 'Upgrades B / A per career',
                      'Cash-short club-weeks B / A', 'Reserve-only club-weeks B / A', 'Cap refusal club-weeks B / A'),
                     (group_row(label, subset) for label, subset in splits(pairs))), '']

    bsign, asign = totals_pair('signing')
    intro = dict(pairs=len(pairs), beforeSignings=bsign, afterSignings=asign,
                 signingsDecline=1 - asign / bsign, beforeUpgrades=totals(b, 'upgrade'), afterUpgrades=totals(a, 'upgrade'),
                 beforeCash=mean(c['season']['cash'] for c in b), afterCash=mean(c['season']['cash'] for c in a),
                 beforeRound7=mean_or_none([c['season']['cashRound7'] for c in b if c['season']['cashRound7'] is not None]),
                 afterRound7=mean_or_none([c['season']['cashRound7'] for c in a if c['season']['cashRound7'] is not None]),
                 beforeCashShortWeeks=totals(b, 'heldClubWeeks_short'), afterCashShortWeeks=totals(a, 'heldClubWeeks_short'),
                 reserveWeeks=totals(a, 'heldClubWeeks_reserve'), cashShortUnplayed=totals(a,'unplayedCashShort'),
                 left=totals(a,'endCopies'), discard=totals(a,'discardCopies'),
                 fundingCosts=totals(a,'fee'), capWeeks=totals(a,'heldClubWeeks_capRefusal'))
    return intro, '\n'.join(chunks).rstrip()


def tier_row(cases, tier):
    b, a = [sum((x['tiers'][tier] for x in arm), Counter()) for arm in cases]
    return [*(f'{b[k]:,} / {a[k]:,}' for k in ('dealt', 'take', 'signing', 'upgrade')),
            f"{cash(a['fee_signing'])} / {cash(a['fee_upgrade'])}",
            f"{cash(b['release_signing'] + b['release_upgrade'])} / {cash(a['release_signing'] + a['release_upgrade'])}"]


def splits(pairs):
    for field in ('persona', 'difficulty'):
        for name in sorted({r[field] for _, _, r, _, _ in pairs}):
            yield name, [p for p in pairs if p[2][field] == name]
    for pack in ('au', 'uk'):
        yield pack.upper(), [p for p in pairs if p[1] == pack]


def group_row(label, pairs):
    cases = [[p[i] for p in pairs] for i in (3, 4)]
    def av_cash(key):
        cells = [mean_or_none([s['season'][key] for s in arm if s['season'][key] is not None]) for arm in cases]
        return ' / '.join(cash(v) if v is not None else '—' for v in cells)
    return [label, len(pairs), av_cash('cashRound7'), av_cash('cash'),
            *(' / '.join(format_mean(totals(arm, key) / len(pairs)) for arm in cases) for key in ('signing', 'upgrade')),
            *(' / '.join(str(totals(arm, key)) for arm in cases)
              for key in ('heldClubWeeks_short', 'heldClubWeeks_reserve', 'heldClubWeeks_capRefusal'))]


if __name__ == '__main__':
    import json
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('directory', type=Path)
    parser.add_argument('--summary', type=Path)
    args = parser.parse_args()
    summary, report = render(args.directory)
    if args.summary:
        args.summary.write_text(json.dumps(summary, indent=2) + '\n')
    print(report)
