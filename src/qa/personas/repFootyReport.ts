// A career is the unit of comparison. Three seasons on one seed share players,
// money, management choices and random streams, so never treat them as independent.
import { DIVISION_TIERS, FINANCE_TIERS } from '../../data/financeRules';
import type { REP_RULES } from '../../data/repFooty';
import type { RepObservation, RepPolicy } from './repFooty';

export interface RepRun {
  seed: number;
  policy: RepPolicy;
  persona: string;
  liveRivals: boolean;
  division: number;
  /** Set only for the sample whose first year had no controlled results. */
  opener?: 'title' | 'ladder' | 'neither';
  fingerprint: number;
  asLive?: number;
  rules: Omit<typeof REP_RULES, 'refusalCosts' | 'maxAway' | 'matchBaseShare' | 'payRivals'> & {
    maxAway: number; matchBaseShare: number; refusalCosts: readonly number[]; payRivals?: boolean;
  };
  seasons: {
    season: number; league: string; title: boolean; top: boolean; status: string;
    cash: number; strength: number; payroll: number; injuries: number; injuryWeeks: number;
    wins: number; repWins: number; otherWins: number; repGames: number; otherGames: number; forfeits: number;
  }[];
  weeks: RepObservation[];
  saves: number;
  leagueForfeits: number;
  leagueFixtures: number;
}
type Club = RepObservation['clubs'][number];
const sum = <T>(items: T[], fn: (v: T) => number) => items.reduce((s, v) => s + fn(v), 0);
const mean = <T>(items: T[], fn: (v: T) => number) => items.length ? sum(items, fn) / items.length : 0;
function median(values: number[]) {
  if (!values.length) return null;
  values.sort((a, b) => a - b);
  const m = Math.floor(values.length / 2);
  return (values[m]! + values[Math.floor((values.length - 1) / 2)]!) / 2;
}

function checkSeason(run: RepRun) {
  const { seed, weeks, seasons, rules, division } = run;
  const years = seasons.length;
  const tier = DIVISION_TIERS[division];
  if (!tier || (run.opener !== undefined && (!['title', 'ladder', 'neither'].includes(run.opener)
      || division !== Number(run.opener === 'title')))
    || !Number.isInteger(run.fingerprint) || years < 1 || years > 3
    || (years < 3 && seasons[years - 1]?.status !== 'sacked')
    || weeks.length !== years * 3 || run.leagueFixtures !== years * 56)
    throw Error('Incomplete career ' + seed);
  for (const [index, s] of seasons.entries()) {
    const dates = weeks.slice(index * 3, index * 3 + 3);
    if (s.season !== Math.max(division, 1) + 1 + index || s.league !== 'au-' + tier
      || !(s.status === 'complete' || (index === years - 1 && s.status === 'sacked'))
      || dates.some(w => w.season !== s.season)
      || s.repGames !== 3 || s.otherGames !== 11 || s.repWins + s.otherWins !== s.wins
      || dates.map(w => w.week).join() !== rules.weeks.join()
      || dates.filter(w => w.clubs.some(c => c.own && c.won)).length !== s.repWins)
      throw Error('Unmatched League season ' + seed);
  }
  for (const w of weeks) {
    const own = w.clubs.find(c => c.own);
    const played = w.status === 'played';
    if ((run.policy === 'off' ? w.status !== 'off' : !played && w.status !== 'cancelled')
      || !own || own.away + Number(!!w.refused) > own.named
      || (run.policy === 'off' && w.clubs.some(c => c.named !== 0))
      || w.payment !== own.away * FINANCE_TIERS[tier].matchBase * rules.matchBaseShare
      || w.clubs.length !== 8 || w.clubs.filter(c => c.own).length !== 1
      || w.clubs.some((c, i) => c.rank !== i + 1 || !Number.isInteger(c.fit) || c.fit < 0
        || [c.named, c.away].some(n => !Number.isInteger(n) || n < 0
          || n > Math.min(rules.maxAway, Math.max(0, c.fit - rules.minimumLeft))))
      || sum(w.clubs, c => c.away) !== w.bushPlayers + w.beachPlayers
      || [w.bushPlayers, w.beachPlayers].some(n => played ? n < 9 || n > 13 : n !== 0)
      || w.refused && (!played || run.policy !== 'keep' || !rules.refusalCosts.includes(w.refused)
        || !Number.isFinite(w.before) || !Number.isFinite(w.after)))
      throw Error('Inconsistent Hotplate week ' + seed);
  }
}

function limits(rows: Club[], rules: RepRun['rules']) {
  // Compare the unconstrained positional draw with the two simultaneous
  // ceilings. Do not claim a ceiling bound just because a club sent four.
  const excess = rows.filter(c => c.demand > Math.min(rules.maxAway, Math.max(0, c.fit - rules.minimumLeft)));
  const joint = rules.maxAway + rules.minimumLeft;
  return {
    n: rows.length, meanAway: mean(rows, c => c.away), meanDemand: mean(rows, c => c.demand),
    four: rows.filter(c => c.away === 4).length, five: rows.filter(c => c.away === 5).length,
    zero: rows.filter(c => !c.away).length,
    capOnly: excess.filter(c => c.fit > joint).length, both: excess.filter(c => c.fit === joint).length,
    floorOnly: excess.filter(c => c.fit < joint).length, winRate: mean(rows, c => Number(c.won)),
  };
}

const complete = (r: RepRun) => r.seasons.length === 3;

function totals(runs: RepRun[]) {
  const full = runs.filter(complete);
  const seasons = runs.flatMap(r => r.seasons);
  const weeks = runs.flatMap(r => r.weeks);
  const games = weeks.filter(w => w.status === 'played');
  const clubs = weeks.flatMap(w => w.clubs);
  const ours = clubs.filter(c => c.own);
  const rules = runs[0]!.rules;
  const byClub = (filter: (c: Club) => boolean) => limits(clubs.filter(filter), rules);
  const byRank = (fit: number) => [byClub(c => c.fit >= fit && c.rank <= 2),
    byClub(c => c.fit >= fit && c.rank > 2 && c.rank <= 6), byClub(c => c.fit >= fit && c.rank > 6)];
  return {
    careers: runs.length, complete: full.length, seasons: seasons.length, saves: sum(runs, r => r.saves),
    early: runs.filter(r => !complete(r)).map(r => ({ seed: r.seed, seasons: r.seasons.length })),
    titles: seasons.filter(s => s.title).length, top: seasons.filter(s => s.top).length,
    sacked: seasons.filter(s => s.status === 'sacked').length,
    repWins: sum(seasons, s => s.repWins), repGames: sum(seasons, s => s.repGames),
    otherWins: sum(seasons, s => s.otherWins), otherGames: sum(seasons, s => s.otherGames),
    leagueFixtures: sum(runs, r => r.leagueFixtures), walkovers: sum(runs, r => r.leagueForfeits),
    repDateWalkovers: clubs.filter(c => c.walkover).length / 2,
    clubInjuries: sum(seasons, s => s.injuries), clubWeeksLost: sum(seasons, s => s.injuryWeeks),
    cash: mean(seasons, s => s.cash), payroll: mean(seasons, s => s.payroll),
    bestNine: mean(seasons, s => s.strength), finalCash: full.length ? mean(full, r => r.seasons[2]!.cash) : null,
    // Derived from settled travelling lists. Rival bank balances also
    // reflect League receipts and transfers, which are outside this total.
    rivalFees: rules.payRivals ? sum(runs, r => sum(r.weeks, w =>
      sum(w.clubs, c => c.own ? 0 : c.away)) * FINANCE_TIERS[DIVISION_TIERS[r.division]!].matchBase * rules.matchBaseShare) : 0,
    payment: sum(games, w => w.payment), xp: sum(games, w => w.xp), unused: sum(games, w => w.unused),
    injuries: sum(games, w => w.injuries), injuryWeeks: sum(games, w => w.injuryWeeks),
    ownInjuries: sum(games, w => w.ownInjuries), travellers: sum(clubs, c => c.away),
    ownTravellers: sum(ours, c => c.away), ownOpponents: sum(ours, c => c.opposite),
    noCall: ours.filter(c => c.named === 0).length,
    noCover: ours.filter(c => c.named === 0 && c.fit <= rules.minimumLeft).length,
    ownAway: Array.from({ length: rules.maxAway + 1 }, (_, n) => ours.filter(c => c.away === n).length),
    played: games.length, cancelled: weeks.filter(w => w.status === 'cancelled').length,
    bush: games.filter(w => w.bush > w.beach).length, beach: games.filter(w => w.beach > w.bush).length,
    draws: games.filter(w => w.bush === w.beach).length, margin: mean(games, w => Math.abs(w.bush - w.beach)),
    bushRating: mean(games, w => w.bushRating / w.bushPlayers), beachRating: mean(games, w => w.beachRating / w.beachPlayers),
    short: games.filter(w => Math.min(w.bushPlayers, w.beachPlayers) < 13).length,
    bushShort: games.filter(w => w.bushPlayers < 13).length, beachShort: games.filter(w => w.beachPlayers < 13).length,
    benches: [0, 1, 2, 3, 4].map(n => games.flatMap(w => [w.bushPlayers, w.beachPlayers]).filter(p => p === 9 + n).length),
    // Optimistic bound on the exact same rosters. Ignore side, position and refusals.
    capacity: [4, 5, 6].map(maxAway => {
      const supply = weeks.map(w => sum(w.clubs, c => Math.min(maxAway, Math.max(0, c.fit - rules.minimumLeft))));
      return { maxAway, short: supply.filter(n => n < 26).length, unfilled: sum(supply, n => Math.max(0, 26 - n)),
        cancelled: supply.filter(n => n < 18).length };
    }),
    // Keep the depth cutoff fixed under both rules. With 18 fit, neither
    // version needs to protect a starter by reducing the club allowance.
    byRank: byRank(0), deepByRank: byRank(rules.minimumLeft + 5),
    byFit: [byClub(c => c.fit <= 13), byClub(c => c.fit >= 14 && c.fit <= 16), byClub(c => c.fit >= 17)],
    refusals: rules.refusalCosts.map(cost => {
      const rows = games.filter(w => w.refused === cost);
      return { cost, n: rows.length, before: median(rows.map(w => w.before!)), after: median(rows.map(w => w.after!)),
        low: rows.filter(w => w.after! <= 10).length, floor: rows.filter(w => w.after === 1).length };
    }),
  };
}

function paired(delta: number[]) {
  if (!delta.length) throw Error('At least one complete pair required');
  const change = mean(delta, n => n);
  const se = delta.length > 1 ? Math.sqrt(sum(delta, d => (d - change) ** 2) / (delta.length * (delta.length - 1))) : null;
  return { change, se };
}

const rep = (r: RepRun) => sum(r.seasons, s => s.repWins) / 9;
const other = (r: RepRun) => sum(r.seasons, s => s.otherWins) / 33;
const titlesWon = (r: RepRun) => mean(r.seasons, s => Number(s.title));

// Paired differences and their standard errors over whole seeds. The first
// arm is always the reference and rates are fractions, including draws.
// Retain every observed season in totals. A dismissal before year three
// has no three-year counterpart, so show the shared years separately.
function contrast(reference: RepRun[], variant: RepRun[]) {
  const left: RepRun[] = [], right: RepRun[] = [];
  const early = reference.flatMap((r, i) => {
    const other = variant[i]!;
    if (complete(r) && complete(other)) {
      left.push(r);
      right.push(other);
      return [];
    }
    const years = Math.min(r.seasons.length, other.seasons.length);
    const shared = (run: RepRun) => {
      const seasons = run.seasons.slice(0, years);
      const weeks = run.weeks.slice(0, years * 3);
      return { seasons: run.seasons.length, titles: seasons.filter(s => s.title).length,
        repWins: sum(seasons, s => s.repWins), otherWins: sum(seasons, s => s.otherWins),
        short: weeks.filter(w => w.status === 'played' && Math.min(w.bushPlayers, w.beachPlayers) < 13).length,
        cancelled: weeks.filter(w => w.status === 'cancelled').length };
    };
    return [{ seed: r.seed, years, reference: shared(r), variant: shared(other) }];
  });
  function compare(metric: (run: RepRun) => number) {
    return paired(right.map((r, i) => metric(r) - metric(left[i]!)));
  }
  // Stratify on the reference arm. Later fitness and strength can
  // themselves change under the policy being tested.
  const coachWeeks = right.flatMap((r, i) => r.weeks.map((w, j) => {
    const from = left[i]!.weeks[j]!.clubs.find(c => c.own)!;
    const to = w.clubs.find(c => c.own)!;
    return { from, to };
  }));
  function subset(choose: (c: Club) => boolean) {
    const selected = coachWeeks.filter(w => choose(w.from));
    return { n: selected.length, firstWins: selected.filter(w => w.from.won).length,
      secondWins: selected.filter(w => w.to.won).length, firstAway: sum(selected, w => w.from.away),
      secondAway: sum(selected, w => w.to.away), opponentsAway: sum(selected, w => w.to.opposite) };
  }
  const titles = right.flatMap((r, i) => r.seasons.map((s, j) => Number(s.title) - Number(left[i]!.seasons[j]!.title)));
  return {
    n: left.length, early, topTwo: subset(c => c.rank <= 2), others: subset(c => c.rank > 2),
    thin: subset(c => c.fit <= 13), limited: subset(c => c.fit > 13 && c.fit < 17), deep: subset(c => c.fit >= 17),
    rep: compare(rep), other: compare(other), relative: compare(r => rep(r) - other(r)),
    titles: compare(titlesWon),
    // Include called-off dates in the denominator. Track them separately from short benches.
    short: compare(r => mean(r.weeks, w => Number(w.status === 'played' && Math.min(w.bushPlayers, w.beachPlayers) < 13))),
    cancelled: compare(r => mean(r.weeks, w => Number(w.status === 'cancelled'))),
    low: compare(r => mean(r.weeks, w => Number(w.refused > 0 && w.after! <= 10))),
    gained: titles.filter(n => n > 0).length, lost: titles.filter(n => n < 0).length,
    finalCash: compare(r => r.seasons[2]!.cash),
    finalCashByCoach: Object.fromEntries([...new Set(left.map(r => r.persona))].map(key => [key,
      paired(right.flatMap((r, i) => r.persona === key ? [r.seasons[2]!.cash - left[i]!.seasons[2]!.cash] : []))])),
    strength: compare(r => r.seasons[2]!.strength),
    injuryWeeks: compare(r => mean(r.seasons, s => s.injuryWeeks)),
  };
}

interface Comparisons { costs?: RepRun[]; cap?: RepRun[]; payment?: RepRun[] }
export function repReport(runs: RepRun[], comparisons: Comparisons = {}) {
  const ordered = (rows: RepRun[]) => rows.sort((a, b) => a.seed - b.seed);
  const off = ordered(runs.filter(r => r.policy === 'off'));
  const release = ordered(runs.filter(r => r.policy === 'release'));
  const keep = ordered(runs.filter(r => r.policy === 'keep'));
  const optional = (rows?: RepRun[]) => rows && ordered([...rows]);
  const changed = optional(comparisons.costs);
  const cap = optional(comparisons.cap);
  const payment = optional(comparisons.payment);
  if (!off.length || new Set(off.map(r => r.seed)).size !== off.length || runs.length !== off.length * 3
    || release.length !== off.length || keep.length !== off.length
    || [cap, payment].some(arm => arm && (arm.length !== off.length || arm.some(r => r.policy !== 'release')))
    || changed && (changed.length !== off.length || changed.some(r => r.policy !== 'keep')))
    throw Error('Missing or duplicate policy runs');
  const rules = off[0]!.rules;
  if ([rules, ...(changed ? [changed[0]!.rules] : [])].some(r => r.refusalCosts.length !== 3
    || r.refusalCosts.some((n, i) => !Number.isSafeInteger(n) || n <= (r.refusalCosts[i - 1] ?? 0) || n > 100)))
    throw Error('Invalid trial costs');
  const alternative = changed && { ...rules, refusalCosts: changed[0]!.rules.refusalCosts };
  const capRules = cap && { ...rules, maxAway: cap[0]!.rules.maxAway };
  if (capRules && ![4, 5].includes(capRules.maxAway)) throw Error('Invalid cap');
  const payRules = payment && { ...rules, matchBaseShare: 0.125 };
  for (const [arm, expected] of [[off, rules], [release, rules], [keep, rules],
    [changed, alternative], [cap, capRules], [payment, payRules]] as const) {
    if (!arm) continue;
    for (const [i, run] of arm.entries()) {
      const original = off[i]!;
      if (run.seed !== original.seed || run.fingerprint !== original.fingerprint || run.division !== original.division
          || run.liveRivals !== original.liveRivals || run.persona !== original.persona
          || run.opener !== original.opener || !!run.opener !== !!off[0]!.opener
          || JSON.stringify(run.rules) !== JSON.stringify(expected))
        throw Error('Unmatched trial ' + run.seed);
      checkSeason(run);
    }
  }
  function group(arm: RepRun[]) {
    const all = totals(arm);
    const groups = (key: (r: RepRun) => string) => Object.fromEntries([...new Set(arm.map(key))].map(value => {
      const group = totals(arm.filter(r => key(r) === value));
      const { careers, complete, seasons, titles, repWins, repGames, otherWins, otherGames, ownTravellers, travellers, cancelled,
        bush, beach, draws, short, finalCash, injuries, sacked } = group;
      return [value, { careers, complete, seasons, titles, repWins, repGames, otherWins, otherGames, ownTravellers, travellers,
        cancelled, bush, beach, draws, short, finalCash, injuries, sacked }];
    }));
    return { ...all, setting: groups(r => r.liveRivals ? 'live' : 'quick'), league: groups(r => r.seasons[0]!.league),
      coach: groups(r => r.persona), ...(arm[0]?.opener && { opener: groups(r => r.opener!) }) };
  }
  return {
    seeds: off.map(r => r.seed), rules, off: group(off), release: group(release), keep: group(keep),
    releaseVsOff: contrast(off, release), keepVsRelease: contrast(release, keep), keepVsOff: contrast(off, keep),
    ...(payment && { payRules, payment: group(payment), paymentVsRelease: contrast(release, payment),
      paymentVsOff: contrast(off, payment) }),
    ...(cap && { capRules, cap: group(cap), capVsRelease: contrast(release, cap), capVsOff: contrast(off, cap) }),
    ...(changed && { alternativeRules: alternative, alternative: group(changed), alternativeVsKeep: contrast(keep, changed),
      alternativeVsRelease: contrast(release, changed), alternativeVsOff: contrast(off, changed) }),
  };
}

/** Re-run exactly the same matrix before and after paying the seven
 * rival clubs. The managed club earns the same rate in both runs. */
export function compareClubPayments(managed: RepRun[], all: RepRun[]) {
  const prior = repReport(managed);
  const current = repReport(all);
  const { payRivals: before, ...from } = prior.rules;
  const { payRivals: after, ...to } = current.rules;
  if (before || !after || JSON.stringify(from) !== JSON.stringify(to) || managed.length !== all.length) {
    throw Error('Only rival payments may change');
  }
  function comparison(policy: RepPolicy) {
    const ordered = (rows: RepRun[]) => rows.filter(r => r.policy === policy).sort((a, b) => a.seed - b.seed);
    const left = ordered(managed);
    const right = ordered(all);
    let identical = 0;
    for (const [i, r] of right.entries()) {
      const base = left[i]!;
      if (r.seed !== base.seed || r.fingerprint !== base.fingerprint || r.division !== base.division
        || r.liveRivals !== base.liveRivals || r.persona !== base.persona || r.opener !== base.opener)
        throw Error('Unmatched payment trial ' + r.seed);
      if (r.leagueForfeits === base.leagueForfeits && JSON.stringify(r.seasons) === JSON.stringify(base.seasons)
        && JSON.stringify(r.weeks) === JSON.stringify(base.weeks)) identical++;
    }
    if (policy === 'off' && identical !== left.length) throw Error('Series-off control changed');
    return { identical, ...contrast(left, right) };
  }
  return { seeds: prior.seeds, rules: current.rules, off: comparison('off'),
    release: comparison('release'), keep: comparison('keep') };
}

/** The ordinary matrix uses different seeds in each rival setting. Re-run
 * the played-out seeds in quick mode and compare treatment effects by seed. */
export function compareRivalSettings(live: RepRun[], quick: RepRun[]) {
  const playedOut = repReport(live);
  const quickScores = repReport(quick);
  if (live.length !== quick.length || JSON.stringify(playedOut.rules) !== JSON.stringify(quickScores.rules)) {
    throw Error('Unmatched settings');
  }
  const get = (rows: RepRun[], seed: number, policy: RepPolicy) =>
    rows.find(r => r.seed === seed && r.policy === policy);
  for (const r of live) {
    const q = get(quick, r.seed, r.policy);
    if (!r.liveRivals || !q || q.liveRivals || q.asLive !== r.fingerprint || q.opener !== r.opener
      || q.persona !== r.persona || q.division !== r.division) {
      throw Error('Unmatched settings for ' + r.seed);
    }
  }
  function byPolicy(policy: 'release' | 'keep') {
    const seeds = playedOut.seeds.filter(seed => [live, quick].every(rows =>
      complete(get(rows, seed, policy)!) && complete(get(rows, seed, 'off')!)));
    const change = (metric: (run: RepRun) => number) => paired(seeds.map(seed => {
      const effect = (rows: RepRun[]) => metric(get(rows, seed, policy)!) - metric(get(rows, seed, 'off')!);
      return effect(live) - effect(quick);
    }));
    return { n: seeds.length, early: playedOut.seeds.filter(seed => !seeds.includes(seed)),
      rep: change(rep), other: change(other), titles: change(titlesWon) };
  }
  return { playedOut, quickScores, playedOutMinusQuick: { release: byPolicy('release'), keep: byPolicy('keep') } };
}
