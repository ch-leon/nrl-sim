import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { bindChallengeLane, type ChallengeLane } from '../../../src/ui/challengeLane';
import { __setStorage, __unlockSaves, migrateState, saveIfChanged, setActiveSlot } from '../../../src/core/save';
import { beginNativeCheckpointBoot } from '../../../src/core/storage/nativeCheckpoint';
import { NativeMirror, fileForKey } from '../../../src/core/storage/nativeMirror';
import { changeChallenge, challengeQualified, currentIndividualChallenge, settleIndividualChallenge } from '../../../src/systems/individualChallenges';
import { newCardWeek, type GameState, getState, loadState } from '../../../src/core/state';
import { CHALLENGE_EDITIONS, CHALLENGE_RATINGS, type ChallengeCall } from '../../../src/data/individualChallengeRules';
import { challengeCheckpoint, initialChallengeProgress, resolveChallengeAction } from '../../../src/systems/individualChallengeEngine';
import { clashFrame, LANE_MARKER, CLASH_DURATION } from '../../../src/scenes/individualChallengePresentation';
import { buildIndividualChallengeCards, openIndividualChallenge } from '../../../src/ui/screens/individualChallenges';
import { closeModal } from '../../../src/ui/dom';
import { decisionChipItems } from '../../../src/ui/decisions';
import { report } from '../../../src/ui/screens/individualChallengeCopy';
import { asCurrent } from '../../helpers/clubLoop';
import { applyAssignmentAward } from '../../../src/systems/assignmentTraining';
import { StubNode, stubDocument } from '../stubDom';

const edition = CHALLENGE_EDITIONS.showground;
const player = { ...edition.opponents[0], id: 'participant' };
function clash(index: number, call: ChallengeCall, j: number) {
  const cp = challengeCheckpoint(edition, player, { ...initialChallengeProgress(player), clashIndex: index })!;
  return resolveChallengeAction(cp, call, j);
}

it('shows every scored contact finishing on the correct side of the marker', () => {
  const outcomes = new Set<number>();
  for (let j = -12; j <= 12; j++) {
    const saved = clash(0, 'power', j);
    const frame = clashFrame(saved, CLASH_DURATION);
    outcomes.add(saved.score);
    expect(Math.sign(frame.carrier.x - LANE_MARKER)).toBe(saved.score - 1);
    expect(clashFrame(saved, 830).contact?.contact.carrier.who).toBe(player.id);
  }
  expect(outcomes.size).toBe(3);
});

it('gives all six calls distinct approach paths and poses using the committed identities', () => {
  for (const [index, calls] of [[0,['power','angle','controlled']],[1,['shoot','track','wrap']]] as const) {
    const paths = calls.map(call => {
      const saved = clash(index, call, 1);
      const f = clashFrame(saved, 465);
      const actual = index === 0 ? f.carrier : f.defender;
      expect(actual.picture.who).toBe(player.id);
      return JSON.stringify([actual.x,actual.y,actual.picture.movement]);
    });
    expect(new Set(paths).size).toBe(3);
  }
});

beforeEach(() => stubDocument());
afterEach(() => { closeModal(); bindChallengeLane(null); beginNativeCheckpointBoot(false); __setStorage(null); vi.unstubAllGlobals(); });
it('shows the Week 5 offer with player cards and saves the selection with one Confirm', async () => {
  const bytes = new Map<string,string>();
  __setStorage({getItem:key=>bytes.get(key) ?? null, setItem:(key,value)=>{bytes.set(key,value);}, removeItem:key=>{bytes.delete(key);}});
  __unlockSaves();
  setActiveSlot(1);
  const state = challengeCareer(5);
  loadState(state);
  expect(buildIndividualChallengeCards({...state, week:4})).toEqual([]);
  const cards = buildIndividualChallengeCards(state) as unknown as StubNode[];
  expect(cards.map(card => card.getAttribute('data-challenge-card'))).toEqual(['showground']);
  const page = openIndividualChallenge('showground') as unknown as StubNode;
  expect(page.words()).not.toMatch(/how to win|bonus carry/i);
  expect(page.words()).toMatch(/The Quiet Mouthguard.*one week shorter/);
  const picker = page.querySelectorAll('[data-challenge-player]');
  const eligible = state.squad.filter(p=> !p.injuredWeeks && !p.suspendedWeeks);
  expect(picker.map(card => card.getAttribute('data-challenge-player'))).toEqual(eligible.map(p => p.id));
  expect(picker.every(card => card.classList.contains('nrl-pcard') && card.tagName === 'BUTTON')).toBe(true);
  const confirm = page.querySelector('[data-challenge-confirm]')!;
  expect(confirm.textContent).toBe('Confirm');
  expect(confirm.disabled).toBe(true);
  picker[1]!.click();
  picker[0]!.click();
  expect(picker[1]!.getAttribute('aria-pressed')).toBe('false');
  expect(picker[0]!.getAttribute('aria-pressed')).toBe('true');
  for (const term of ['Strength','Speed','Stamina','Footy IQ']) expect(page.words()).toContain(term);
  expect(page.words()).not.toMatch(/auto.coach|title chance/i);
  expect(page.querySelector('[data-fatigue-event-preview]')).toBeNull();
  expect(getState()).toBe(state);
  expect(confirm.disabled).toBe(false);
  confirm.click();
  await vi.waitFor(() => expect(page.words()).toContain(`${eligible[0]!.name} is booked`));
  expect(record()).toMatchObject({status:'booked', bookedWeek:5, participantId:eligible[0]!.id});
});

function challengeCareer(week: number): GameState {
  const file = new URL(`../../fixtures/saves/v34-challenges/v34-au-week-${week}.json`, import.meta.url);
  return asCurrent(JSON.parse(readFileSync(file, 'utf8')));
}

function showgroundTitle() {
  const edition = CHALLENGE_EDITIONS.showground;
  const booking = challengeCareer(edition.bookingEndWeek);
  const event = challengeCareer(edition.eventWeek);
  const athlete = booking.squad.find(p => !p.injuredWeeks && !p.suspendedWeeks
    && event.squad.some(q => q.id === p.id && !q.injuredWeeks && !q.suspendedWeeks))!;
  const book = changeChallenge(booking, 'showground', { kind: 'book', participantId: athlete.id });
  if (!book.ok) throw Error(book.message);
  const ratings = Object.fromEntries(CHALLENGE_RATINGS.map(key => [key, 100]));
  const start = changeChallenge({
    ...event,
    squad: event.squad.map(p => p.id === athlete.id ? { ...p, stats: { ...p.stats, ...ratings } } : p),
    competitions: { ...event.competitions!, individualChallenges: book.state.competitions!.individualChallenges! },
  }, 'showground', { kind: 'start' });
  if (!start.ok) throw Error(start.message);
  const finish = changeChallenge(start.state, 'showground', { kind: 'finish' });
  if (!finish.ok) throw Error(finish.message);
  const settled = settleIndividualChallenge({ ...finish.state, week: edition.returnWeek });
  expect(challengeQualified(settled)).toBe(true);
  return settled.competitions!.individualChallenges!;
}

it.each(['showground', 'invitational'] as const)('forecasts the returning League fixture on the %s booking screen', editionId => {
  const week = CHALLENGE_EDITIONS[editionId].bookingEndWeek;
  const state = challengeCareer(week);
  if (editionId === 'invitational') {
    state.competitions = { ...state.competitions!, individualChallenges: showgroundTitle() };
    loadState(state);
    const invitation = openIndividualChallenge(editionId) as unknown as StubNode;
    expect(invitation.words()).toMatch(/White Boots.*30 supporters/);
    closeModal();
  }
  const [player] = state.squad.filter(p => !p.injuredWeeks && !p.suspendedWeeks);
  const cardWeek = { ...newCardWeek(855), weeklyFatigue: { [player!.id]: 100 } };
  loadState({ ...state, cardWeek });
  const d = openIndividualChallenge(editionId) as unknown as StubNode;
  d.querySelector(`[data-challenge-player="${player!.id}"]`)!.click();
  expect(d.querySelector('[data-fatigue-event-preview]')?.words()).toMatch(/Fatigue \d+ → \d+ at the event\. Kicks off Round \d+ v .+ on \d+, at [\d.]+% energy/);
  expect(d.querySelector('[data-challenge-confirm]')?.getAttribute('aria-describedby')).toBe('nrl-booking-fatigue');
});

function installCoaching() {
  const bytes = new Map<string,string>();
  const local = {getItem:(key:string) => bytes.get(key) ?? null, setItem:(key:string,value:string) => {bytes.set(key,value);}, removeItem:(key:string) => {bytes.delete(key);}};
  __setStorage(local); __unlockSaves(); setActiveSlot(1);
  function week(n: number): GameState {
    return asCurrent(JSON.parse(readFileSync(new URL(`../../fixtures/saves/v34-challenges/v34-au-week-${n}.json`, import.meta.url),'utf8')));
  }
  const original = week(5);
  const booked = changeChallenge(original,'showground',{kind:'book',participantId:original.squad.find(p=>!p.injuredWeeks && !p.suspendedWeeks)!.id});
  if (!booked.ok) throw Error(booked.message);
  const due = week(6);
  const start = changeChallenge({...due,competitions:{...due.competitions!,individualChallenges:booked.state.competitions!.individualChallenges!}},
    'showground',{kind:'start'});
  if (!start.ok) throw Error(start.message);
  loadState(start.state);
  return {bytes,local};
}
const opened = () => openIndividualChallenge('showground') as unknown as StubNode;
const record = () => currentIndividualChallenge(getState(),'showground')!;
const tap = (d:StubNode, name:string) => {
  const b = d.querySelector(`[data-challenge-${name}]`);
  expect(b,`available control ${name}`).not.toBeNull();
  b!.click();
};

it('shows the move guide once per save and lets the coach reopen it', () => {
  const { bytes } = installCoaching();
  const first = opened();
  expect(first.querySelector('[data-challenge-guide]')!.hasAttribute('hidden')).toBe(false);
  expect(first.querySelector('[data-challenge-guide]')!.words()).toMatch(/What beats what.*Bonus carry/i);
  first.querySelector('[data-challenge-call="angle"]')!.click();
  expect(record().contest!.clashes).toHaveLength(0);
  tap(first, 'help-close');
  expect(first.querySelector('[data-challenge-guide]')!.hasAttribute('hidden')).toBe(true);

  closeModal();
  loadState(JSON.parse(bytes.get('nrl-sim-save-slot-1')!));
  const second = opened();
  expect(second.querySelector('[data-challenge-guide]')!.hasAttribute('hidden')).toBe(true);
  tap(second, 'help');
  expect(second.querySelector('[data-challenge-guide]')!.hasAttribute('hidden')).toBe(false);
  tap(second, 'help-close');
  expect(record().contest!.clashes).toHaveLength(0);
});

it('saves before staging, skips to the next decision and discards a callback from a closed career', async () => {
  installCoaching();
  const stages: ChallengeLane[] = [];
  bindChallengeLane(lane=>{ stages.push(lane); return {pause:()=>{},close:()=>{}}; });
  const d = opened();
  tap(d,'help-close');
  expect(stages.filter(l=>l.clash)).toHaveLength(0);
  expect(d.querySelector('[data-challenge-defence]')).toBeNull();
  expect(d.querySelector('[data-challenge-watch]')).toBeNull();
  expect(d.querySelector('[data-challenge-options]')).toBeNull();
  expect(d.querySelector('.duel-choices')!.children.map(choice => choice.textContent)).toEqual(['Power through', 'Sidestep', 'Late fend']);
  expect(d.querySelector('[data-challenge-dialog]')!.words()).not.toMatch(/energy|Compare athletes/);
  d.querySelector('[data-challenge-call="angle"]')!.click();
  expect(d.querySelector('[data-challenge-defence]')).toBeNull();
  const week = getState().week;
  await vi.waitFor(()=>expect(d.querySelector('[data-challenge-skip]')).not.toBeNull());
  const saved = record().contest!.clashes[0]!;
  expect(d.querySelector('[data-challenge-attack]')!.getAttribute('data-challenge-attack')).toBe('angle');
  expect(d.querySelector('[data-challenge-defence]')!.getAttribute('data-challenge-defence')).toBe(saved.opponentCall);
  const animated = stages.find(l=>l.clash)!;
  expect(animated.clash).toEqual(saved);
  expect(d.querySelector('[data-challenge-outcome]')!.textContent).toBe('');
  animated.onOutcome!();
  expect(d.querySelector('[data-challenge-outcome]')!.words()).toContain(`+${saved.score} · Your side`);
  tap(d,'skip');
  expect(record().contest!.clashes).toHaveLength(1);
  expect(d.querySelector('[data-challenge-call="track"]')).not.toBeNull();
  expect(getState().week).toBe(week);
  d.querySelector('[data-challenge-call="track"]')!.click();
  await vi.waitFor(()=>expect(d.querySelector('[data-challenge-skip]')).not.toBeNull());
  animated.onOutcome!();
  animated.onFinish();
  expect(d.querySelector('[data-challenge-skip]')).not.toBeNull();
  expect(d.querySelector('[data-challenge-outcome]')!.textContent).toBe('');
  stages[stages.length - 1]!.onFinish();
  expect(d.querySelector('[data-challenge-skip]')).toBeNull();
  expect(record().contest!.clashes).toHaveLength(2);
  expect(d.querySelector('[data-challenge-call="controlled"]')).not.toBeNull();
  tap(d,'leave');
  const before = getState();
  animated.onFinish();
  expect(getState()).toBe(before);
  expect(d.isConnected).toBe(false);
});

it('resumes a saved Auto-coach contest with a manual pick and a valid replay', async () => {
  const {bytes} = installCoaching();
  const enabled = changeChallenge(getState(), 'showground', {kind:'set-auto',enabled:true});
  if (!enabled.ok) throw Error(enabled.message);
  const played = changeChallenge(enabled.state, 'showground', {kind:'auto-clash'});
  if (!played.ok) throw Error(played.message);
  loadState(played.state);
  expect(saveIfChanged(getState(), true)).toBe(true);
  const before = record();
  const d = opened();
  tap(d,'help-close');
  expect(d.words()).not.toMatch(/auto.coach/i);
  expect(record().contest!.autoCoach).toBe(true);
  d.querySelector('[data-challenge-call="track"]')!.click();
  await vi.waitFor(()=>expect(d.querySelector('[data-challenge-skip]')).not.toBeNull());

  const after = record();
  expect(after.revision).toBe(before.revision + 2);
  expect(after.contest!.autoCoach).toBe(false);
  expect(after.contest!.clashes[0]).toEqual(before.contest!.clashes[0]);
  expect(after.contest!.clashes[1]!.playerCall).toBe('track');
  expect(after.contest!.commands.slice(-2)).toEqual([{kind:'set-auto',at:1,enabled:false}, {kind:'call',at:1}]);
  expect(migrateState(JSON.parse(bytes.get('nrl-sim-save-slot-1')!))).toMatchObject({ok:true});
});

it('withholds a manual result after a failed native acknowledgement, then confirms the same saved bytes', async () => {
  const {bytes,local} = installCoaching();
  const attach = beginNativeCheckpointBoot(true);
  const d = opened();
  const stages: ChallengeLane[] = [];
  bindChallengeLane(lane=>{ stages.push(lane); return {pause:()=>{},close:()=>{}}; });
  tap(d,'help-close');
  d.querySelector('[data-challenge-call="angle"]')!.click();
  await vi.waitFor(()=>expect(d.querySelector('[data-challenge-retry]')).not.toBeNull());
  const single = bytes.get('nrl-sim-save-slot-1')!;
  expect(record().contest!.clashes).toHaveLength(1);
  expect(stages.some(s=>s.clash)).toBe(false);
  expect(d.words()).not.toMatch(/Last clash|crew [+−]|payable on return/);
  // A replacement web view reconstructs the reveal gate before drawing its lane.
  closeModal();
  const reopened = opened();
  expect(reopened.querySelector('[data-challenge-lane]')).toBeNull();
  const files = new Map<string,string>();
  let rejectWrites = false;
  const mirror = new NativeMirror({
    list:async()=>[...files.keys()], exists:async k=>files.has(k), read:async k=>files.get(k)!,
    write:async(k,v)=>{if(rejectWrites) throw Error('device full'); files.set(k,v);},
    remove:async k=>{files.delete(k);}, rename:async(from,to)=>{files.set(to,files.get(from)!);files.delete(from);},
  },()=>{});
  expect(attach(local,mirror)).toBe(true);
  tap(reopened,'retry');
  await vi.waitFor(()=>expect(reopened.querySelector('[data-challenge-call="wrap"]')).not.toBeNull());
  expect(files.get(fileForKey('nrl-sim-save-slot-1'))).toBe(single);
  expect(bytes.get('nrl-sim-save-slot-1')).toBe(single);
  rejectWrites = true;
  reopened.querySelector('[data-challenge-call="wrap"]')!.click();
  await vi.waitFor(()=>expect(reopened.querySelector('[data-challenge-retry]')).not.toBeNull());
  expect(record().contest!.clashes).toHaveLength(2);
  expect(reopened.querySelector('[data-challenge-lane]')).toBeNull();
  const second = bytes.get('nrl-sim-save-slot-1');
  rejectWrites=false;
  tap(reopened,'retry');
  await vi.waitFor(()=>expect(reopened.querySelector('[data-challenge-call="power"]')).not.toBeNull());
  expect(bytes.get('nrl-sim-save-slot-1')).toBe(second);
  expect(files.get(fileForKey('nrl-sim-save-slot-1'))).toBe(second);
});


it('does not hold the contest week for club cover: a short club is not blocked (no cover rule, 4 Dec 2026)', () => {
  installCoaching();
  const finished = changeChallenge(getState(),'showground',{kind:'finish'});
  if (!finished.ok) throw Error(finished.message);
  const participantId = finished.state.competitions!.individualChallenges![0]!.participantId;
  let available = 0;
  loadState({...finished.state, squad:finished.state.squad.map(p=>p.id===participantId ? p : {...p,injuredWeeks:++available <= 12 ? 0 : 2,suspendedWeeks:0})});
  expect(record().status).toBe('ready-for-interval');
  const d = opened();
  expect(d.words()).not.toContain('club cover');
  expect(decisionChipItems(getState())[0]?.note ?? '').not.toContain('club cover');
});

it.each([[71.99999999999999,'72'],[71.125,'71.13']])('formats settled XP %s without floating-point tails', (effectiveXp,shown) => {
  installCoaching();
  const finished = changeChallenge(getState(),'showground',{kind:'finish'});
  if (!finished.ok) throw Error(finished.message);
  const r = currentIndividualChallenge(finished.state,'showground')!;
  const entrant = finished.state.squad.find(p=>p.id===r.participantId)!;
  const xp = applyAssignmentAward(entrant,60,{clubFocus:'balanced',mode:'manual'}).receipt;
  const panel = report({...r,status:'completed',award:{xp:{...xp,effectiveXp},cash:0,honour:null}},edition,false) as unknown as StubNode;
  expect(panel.words()).toContain(`+${shown} XP`);
});
