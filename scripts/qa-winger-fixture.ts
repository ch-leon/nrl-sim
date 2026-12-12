// npx vite-node scripts/qa-winger-fixture.ts
// Prepare the matched Local offers, then exercise a legal call on copies.
// No inputs are replayed into the two playable saves.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { bus, type Events } from '../src/core/events';
import { installImportedSave, loadCareer, setActiveSlot } from '../src/core/save';
import { advanceWeek } from '../src/core/time';
import { LiveSim } from '../src/match/league/live';
import { MatchRecorder } from '../src/match/league/match';
import { fullMatch } from '../src/match/league/rules';
import { cardWeekPlayLine } from '../src/match/league/cardWeekPlay';
import type { CallInput } from '../src/match/league/calls';
import { roleSlot } from '../src/match/league/plays';
import { KICKER } from '../src/match/league/roles';
import { nextSeasonFixture } from '../src/systems/leagueSeasonView';
import { getState, loadState, type GameState } from '../src/core/state';
import { hasWingFinish, traitLevel } from '../src/data/traits';
import { cardOfferView, takeCard, playPickCard, rerollCard } from '../src/systems/cardWeek';
import { prepareLeagueCareer } from '../src/systems/leagueCareerSetup';
import { acceptLeagueEntry, previewLeagueEntry } from '../src/systems/leagueEntry';
import { resolveLineup } from '../src/systems/lineup';
import { buyPlay, togglePlay } from '../src/systems/playbook';
import { hireAttackCoach } from '../src/systems/staff';
import { confirmFoundingCards } from '../tests/helpers/foundingCards';
import { resetTestCareer, throughWeek, playCareer, restoreCareer } from '../tests/helpers/rogueliteCareer';

const cut = 'cut-out-winger';
const half = 'halfbackSigning';
const alternative = 'rare-signing:lock';
const path = 'e2e-output/recruitment-reports';
mkdirSync(path, { recursive: true });

function reset() {
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: resetTestCareer() });
}

async function initial(seed: number) {
  reset();
  // Freeze the original catalogue for reproducible saves across deck releases.
  const fresh = await prepareLeagueCareer({ seed, clubName: 'Harbour', difficulty: 'normal', roguelite: true, deckVersionForQA: 0 });
  const state = confirmFoundingCards(fresh);
  const preview = previewLeagueEntry(state, 'au-local');
  if (!preview.ok) throw Error(preview.message);
  const entry = acceptLeagueEntry(state, { leagueId: 'au-local', previewKey: preview.preview.previewKey });
  if (!entry.ok) throw Error(entry.message);
  loadState(entry.state);
  assert.ok(hireAttackCoach('width'));
  assert.ok(buyPlay(cut));
  const next = getState();
  return { ...next, lineup: togglePlay(next.lineup, cut, next.playbook.owned) };
}

async function ordinaryOffer() {
  playCareer(await initial(8));
  throughWeek(6);
  let state = getState();
  assert.equal(state.roguelite?.startingClub, 'local');
  assert.equal(state.roguelite?.mick, undefined);
  assert.equal(state.cardWeek!.offers.length, 1);
  assert.equal(state.cardWeek!.offers[0]!.kind, 'match');
  assert.equal(state.settings.difficulty, 'normal');
  assert.equal(state.roguelite!.opening.library.length, 0);
  for (let i = 0; i < 2; i++) {
    const next = rerollCard(state);
    if (typeof next === 'string') throw Error(next);
    state = next;
  }
  const unrelated = cardOfferView(state).cards.find(c => c.cardId === 'wreckingBall')!;
  const kept = takeCard(state, unrelated.index);
  if (typeof kept === 'string') throw Error(kept);
  return restoreCareer(kept);
}

function offers(state: GameState, paired: boolean) {
  const view = cardOfferView(state);
  assert.equal(state.money, 43_300);
  assert.equal(view.keepsLeft, 1);
  const common = view.cards.find(c => c.cardId === half)!;
  const other = view.cards.find(c => c.cardId === alternative)!;
  assert.ok(!other.refusal && !common.refusal && !other.takeRefusal && !common.takeRefusal);
  assert.deepEqual([common.price, other.price], [8_000, 16_000]);
  assert.deepEqual([common.player!.rating, other.player!.rating], [46, 48]);
  assert.deepEqual([common.player!.salary, other.player!.salary], [16_500, 15_600]);
  assert.equal(!!common.pairingLines?.some(line => line.includes('open edge')), paired);
  for (const face of [other, common]) {
    const played = playPickCard(state, face.index);
    if (typeof played === 'string') throw Error(played);
    assert.equal(played.state.money, state.money - face.price);
    assert.equal(played.state.cardWeek!.offers.length, 0);
    restoreCareer(played.state);
  }
  return common;
}

function kickoff() {
  const matches: Events['match:started'][] = [];
  const off = bus.on('match:started', m => matches.push(m));
  advanceWeek();
  off();
  assert.equal(matches.length, 1);
  return matches[0]!;
}

function exercise(state: GameState, paired: boolean) {
  reset();
  const recruit = offers(state, paired);
  const signed = playPickCard(state, recruit.index);
  if (typeof signed === 'string') throw Error(signed);
  assert.ok(signed.joined && traitLevel(signed.joined.traits, 'playmaker'));
  playCareer(signed.state);
  throughWeek(nextSeasonFixture(getState())!.slot!);
  const { home, away, live, fixture } = kickoff();
  const side = live.coachSide!;
  assert.ok(side && (side === 'home' ? home : away).clubId === state.clubId);
  const ours = side === 'home' ? home : away;
  assert.ok(ours.plays?.includes(cut));
  assert.equal(ours.roster![KICKER]!.id, signed.joined.id);
  const calls: CallInput[] = [];
  const sim = new LiveSim(home, away, live.seed, { ...live, calls, length: fullMatch() });
  const recorder = new MatchRecorder({ home: home.clubId, away: away.clubId });
  while (!sim.finished) {
    assert.ok(sim.tick < 100_000);
    if (!calls.length && sim.callRefusal(side, 'set-play', cut) === null) {
      calls.push({ tick: sim.tick + 1, side, call: 'set-play', play: cut });
    }
    sim.step();
    if (sim.tickEvents.length) recorder.add(sim.tickEvents, sim.snapshot());
    recorder.clock(sim.matchSeconds);
  }
  const result = recorder.result(sim);
  assert.equal(calls.length, 1);
  assert.equal(sim.callsMade[side], 1);
  const plays = result.events.flatMap(e => e.teamId === state.clubId && e.cardWeekPlay?.play === cut ? [e.cardWeekPlay] : []);
  assert.ok(plays.length, 'Expected a Cut-out launch');
  const first = plays[0]!;
  assert.equal(first.edge, 'right');
  assert.equal(first.passer.key, ours.roster![KICKER]!.id);
  assert.equal(first.target?.key, ours.roster![roleSlot('wing', first.edge)]!.id);
  assert.equal(first.matched, paired);
  const recap = cardWeekPlayLine(first);
  console.log('Call', side, calls[0]!.tick, 'seed', live.seed, 'fixture', fixture.id, 'vs', side === 'home' ? away.name : home.name);
  console.log('First launch', recap, 'Turnover', first.turnover);
  for (const play of plays.slice(1)) console.log('Automatic', cardWeekPlayLine(play));
  const start = { fixture, home, away, state: getState() };
  bus.emit('match:finished', { fixture, result });
  assert.equal(getState().week, state.week + 1);
  const label = paired ? 'A' : 'B';
  writeFileSync(path + '/winger-' + label + '.json', JSON.stringify({ kickoff: start, state: getState(), result, recap }));
  return { fixture, seed: live.seed, calls };
}

// Only one trait differs. The same right winger keeps his ID, rating,
// stats and selection in both arms. Neither save contains a coach call.
const b = await ordinaryOffer();
const a = structuredClone(b);
const wing = resolveLineup(a.lineup, a.squad).starters[roleSlot('wing', 'right')]!;
assert.ok(wing.position === 'winger' && !hasWingFinish(wing.traits));
a.squad.find(p => p.id === wing.id)!.traits.push({ id: 'finisher', level: 1 });
const first = exercise(structuredClone(a), true);
const second = exercise(structuredClone(b), false);
assert.deepEqual(first, second);
console.log('Winger', wing.name, 'right');
console.log('Build', execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim());

// Reopen each through the actual importer, including a return to slot 1.
reset();
for (const [state, label, slot] of [[a, 'A', 1], [b, 'B', 2]] as const) {
  const raw = JSON.stringify(state);
  const imported = installImportedSave(raw, slot);
  if (!imported.ok) throw Error(imported.message);
  assert.equal(imported.repairs.length, 0);
  writeFileSync(path + '/Local-' + label + '.json', raw);
}
for (const slot of [1, 2, 1]) {
  setActiveSlot(slot);
  const restored = loadCareer();
  if (restored.status !== 'ok') throw Error('Could not reload Local slot ' + slot);
  loadState(restored.state);
  offers(getState(), slot === 1);
}
