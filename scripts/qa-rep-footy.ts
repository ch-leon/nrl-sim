// npx vite-node scripts/qa-rep-footy.ts -- --count 48 --out e2e-output/rep-trial
import './primeField';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { REP_RULES } from '../src/data/repFooty';
import { policies, repTrial, type RepPolicy } from '../src/qa/personas/repFooty';
import { compareClubPayments, compareRivalSettings, repReport, type RepRun } from '../src/qa/personas/repFootyReport';
import { runLeaguePersona } from '../src/qa/personas/league';

const args = process.argv.slice(2);
const option = (name: string, fallback: string) => args.includes(name) ? args[args.indexOf(name) + 1]! : fallback;
const earned = args.includes('--earned');
const count = Number(option('--count', '48'));
const first = Number(option('--first', '0'));
const step = Number(option('--step', '1'));
const out = option('--out', 'e2e-output/rep-trial');
if (![count,first,step].every(Number.isSafeInteger) || count <= 0 || first < 0 || step <= 0) throw Error('Invalid run range');
if (args.includes('--report')) {
  const files = (dir: string, keys: readonly RepPolicy[]) => {
    const samples: RepRun[] = [];
    for (let i = first; i < count; i += step) {
      for (const policy of keys) {
        const sample: RepRun = JSON.parse(readFileSync(join(dir, i + '-' + policy + '.json'), 'utf8'));
        if (sample.seed !== 43101 + i || sample.policy !== policy || !!sample.opener !== earned) throw Error('Check trial file ' + i + '-' + policy);
        samples.push(sample);
      }
    }
    return samples;
  };
  const managed = option('--compare-managed', '');
  if (managed) {
    const report = compareClubPayments(files(managed, policies), files(out, policies));
    console.log(JSON.stringify(report, null, 2));
    process.exit(0);
  }
  const quick = option('--compare-quick', '');
  if (quick) {
    const report = compareRivalSettings(files(out, policies), files(quick, policies));
    console.log(JSON.stringify(report, null, 2));
    process.exit(0);
  }
  const alt = option('--compare', '');
  const supply = option('--compare-cap', '');
  const pay = option('--compare-payment', '');
  const report = repReport(files(out, policies), {
    ...(alt && { costs: files(alt, ['keep']) }),
    ...(supply && { cap: files(supply, ['release']) }),
    ...(pay && { payment: files(pay, ['release']) }),
  });
  console.log(JSON.stringify(report, null, 2));
  process.exit(0);
}
// Standalone QA processes only. The game and its match engine keep their defaults.
// The keep arm is the only one exposed to refusal costs.
const costs = option('--refusals', '');
const liveForSeed = (i: number) => !args.includes('--quick-rivals') && i % 2 === 1;
const cap = option('--cap', '');
const halfPayment = args.includes('--half-payment');
const managedOnly = args.includes('--managed-only');
if ([!!costs, !!cap, halfPayment, managedOnly].filter(Boolean).length > 1) throw Error('Change one setting per comparison');
if (managedOnly) {
  if (!('payRivals' in REP_RULES) || !REP_RULES.payRivals) throw Error('This build already pays only the managed club');
  Object.assign(REP_RULES, { payRivals: false });
}
if (halfPayment) Object.assign(REP_RULES, { matchBaseShare: 0.125 });
if (cap) {
  if (!['4', '5'].includes(cap)) throw Error('Compare four or five in isolation on the release arm');
  Object.assign(REP_RULES, { maxAway: Number(cap) });
}
if (costs) {
  const values = costs.split(',').map(Number);
  if (values.length !== 3 || values.some((v, i) => !Number.isSafeInteger(v) || v > 100 || v <= (values[i - 1] ?? 0)))
    throw Error('Expected three increasing positive refusal costs');
  Object.assign(REP_RULES, { refusalCosts: values });
}
mkdirSync(out, {recursive:true});

async function play(i: number, policy: RepPolicy): Promise<RepRun> {
  const seed = 43101 + i;
  const liveRivals = liveForSeed(i);
  const division = Math.floor(i / 2) % 3 as 0 | 1 | 2;
  const persona = Math.floor(i / 6) % 2 ? 'min-maxer' : 'casual-weekly';
  const trial = repTrial(policy, earned ? 'earned' : division);
  const result = await runLeaguePersona({seed, persona, mode: 'persona', liveRivals, seasons: trial.warmup + 3, careerMode: 'league'}, trial);
  if (result.problems.length) throw Error([seed, policy, ...result.problems].join(' '));
  if (trial.fingerprint === undefined || trial.asLive === undefined) throw Error('Did not finish setup');
  const seasons = result.seasons.slice(trial.warmup).map(s => {
    const regular = s.fixtures.filter(f => f.kind === 'regular');
    const games = (rep: boolean) => regular.filter(f => REP_RULES.weeks.some(w => w === f.week) === rep);
    const wins = (rep: boolean) => games(rep).filter(f => f.winnerId === 'player').length;
    if (wins(true) + wins(false) !== s.wins) throw Error('Club identity mismatch');
    return {
      season: s.season, league: s.leagueId, title: s.premiership, top: s.ladderPosition === 1, status: s.status,
      cash: s.cash, strength: s.bestNine, payroll: s.payroll, injuries: s.injuries, injuryWeeks: s.injuryWeeksLost,
      wins: s.wins, repWins: wins(true), otherWins: wins(false), repGames: games(true).length, otherGames: games(false).length,
      forfeits: regular.filter(f => f.decider === 'forfeit').length,
    };
  });
  const opener = result.seasons[0]!;
  return {seed, policy, persona, liveRivals, division: trial.division, fingerprint: trial.fingerprint, asLive: trial.asLive,
    ...(earned && { opener: opener.premiership ? 'title' : opener.ladderPosition === 1 ? 'ladder' : 'neither' }),
    rules: REP_RULES, seasons, weeks: trial.weeks, saves: result.saves.length, ...trial.totals };
}
for (let i = first; i < count; i += step) {
  let fingerprint: number | undefined;
  for (const policy of policies) {
    if ((costs && policy !== 'keep') || ((cap || halfPayment) && policy !== 'release')) continue;
    const file = join(out, i + '-' + policy + '.json');
    const then = Date.now();
    const resume = existsSync(file);
    const sample: RepRun = resume ? JSON.parse(readFileSync(file, 'utf8')) : await play(i, policy);
    if (JSON.stringify(sample.rules) !== JSON.stringify(REP_RULES) || sample.policy !== policy || sample.seed !== 43101 + i
      || sample.liveRivals !== liveForSeed(i) || !!sample.opener !== earned)
      throw Error('Changed experiment. Use a fresh --out directory.');
    if (fingerprint !== undefined && fingerprint !== sample.fingerprint) throw Error('Unmatched starting career ' + i);
    fingerprint = sample.fingerprint;
    if (!resume) writeFileSync(file, JSON.stringify(sample));
    console.log([i, policy, sample.persona, sample.liveRivals ? 'live' : 'quick', sample.division,
      sample.seasons.map(s=>s.wins).join('/'), sample.weeks.length, Math.round((Date.now()-then)/100)/10 + 's'].join(' '));
  }
}
