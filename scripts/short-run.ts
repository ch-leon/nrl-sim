// scripts/short-run.ts — plays the short Roguelite run (src/labs/shortRun/rules.ts) with a
// simple scripted coach, to set how tough its nine opponents are.
//   npx vite-node scripts/short-run.ts [runs] [first seed]
// The coach takes the best stats on offer, rests a tired side and makes no calls in the match.
import { runMatch } from '../src/match/league/match';
import { firstCardTarget } from '../src/systems/cardWeek';
import { prepareLeagueCareer } from '../src/systems/leagueCareerSetup';
import { autoPickKeepingPlan } from '../src/systems/lineup';
import { chooseStop, dealDecree, finishRunMatch, keepsLeft, leaveCards, newRun, runKickoff, runOffer, RUN_MATCHES, SHORT_RUN, sheetRating, startersTired, takeRunCard, type RunStep } from '../src/labs/shortRun/rules';

const runs = Number(process.argv[2] ?? 6);
const first = Number(process.argv[3] ?? 1);
const VALUE: Record<string, number> = { player: 10, dilemma: 9, training: 6, trait: 6, partnerDrill: 5, booster: 4, preparation: 4, recovery: 3, setPlay: 2, staff: 1 };

function pick(step: RunStep): RunStep {
  while (keepsLeft(step.state, step.run)) {
    const face = runOffer(step.state).filter(f => !f.refusal)
      .sort((a, b) => (VALUE[b.kind] ?? 0) + (b.floor?.gap ?? 0) / 10 - (VALUE[a.kind] ?? 0) - (a.floor?.gap ?? 0) / 10)[0];
    const next = face ? takeRunCard(step.state, step.run, face.index, firstCardTarget(face)) : leaveCards(step.state, step.run);
    if (typeof next === 'string') throw new Error(`${face!.cardId}: ${next}`);
    step = next;
  }
  return step.run.phase === 'road' || step.run.phase === 'stop' ? step : leaveCards(step.state, step.run);
}

const played = Array.from({ length: RUN_MATCHES }, () => ({ n: 0, won: 0, own: 0, tired: 0 }));
let titles = 0;
const ends: number[] = [];
for (let seed = first; seed < first + runs; seed++) {
  let step: RunStep = newRun(await prepareLeagueCareer({ clubName: 'Short Run XIII', seed, roguelite: true }), seed);
  while (step.run.phase !== 'over') {
    const { phase } = step.run;
    if (phase === 'stop') {
      const tired = startersTired(step.state);
      step = chooseStop(step.state, step.run, tired >= 45 ? 'ice' : step.run.stop % 2 ? 'trial' : 'cards');
    } else if (phase !== 'road') step = pick(dealDecree(step.state, step.run));
    else {
      step = { ...step, state: { ...step.state, lineup: autoPickKeepingPlan(step.state.squad, step.state.lineup) } };
      const match = runKickoff(step.state, step.run);
      if (typeof match === 'string') throw new Error(match);
      const at = played[step.run.stop]!;
      at.n++;
      at.own += sheetRating(match.fixture.homeId === step.state.clubId ? match.home : match.away);
      at.tired += startersTired(step.state);
      const { seed: matchSeed, weather, breakRuleSides = [], aiRival } = match.live;
      const result = runMatch(match.home, match.away, { seed: matchSeed, weather, goldenPoint: true, ratingSpread: SHORT_RUN.ratingSpread,
        breakRuleSides, ...(aiRival ? { aiRival } : {}) });
      step = finishRunMatch(step.state, step.run, match, result);
      const score = step.run.results[step.run.results.length - 1]!;
      if (score.us > score.them) at.won++;
    }
  }
  if (step.run.won) titles++;
  ends.push(step.run.stop + 1);
}
console.log(JSON.stringify({ runs, titles, ends, played: played.map((p, i) => ({
  match: i + 1, opponent: SHORT_RUN.opponents[i], n: p.n, won: p.won,
  own: p.n ? +(p.own / p.n).toFixed(1) : null, tired: p.n ? Math.round(p.tired / p.n) : null })) }));
