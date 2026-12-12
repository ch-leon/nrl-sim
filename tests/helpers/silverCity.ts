import { getState, loadState } from '../../src/core/state';
import type { MickPreset } from '../../src/data/mickDerby';
import { openingCardAction } from '../../src/systems/cardWeek';
import { changeChallenge, currentIndividualChallenge, type ChallengeAction } from '../../src/systems/individualChallenges';
import { startMickTestCareer } from '../data/mickDerbyFixture';
import { confirmFoundingCards } from './foundingCards';
import { playCareer, throughWeek } from './rogueliteCareer';

export type DerbySignings = 'none' | 'hooker' | 'fullback' | 'all';

export async function startDerby(preset: MickPreset, signings: DerbySignings) {
  let state = confirmFoundingCards(await startMickTestCareer(preset));
  const opening = state.roguelite!.opening;
  if (opening.pack.length !== 8 || opening.library.length || state.money !== 60_000) throw Error('Unexpected opening');
  for (const card of opening.pack) {
    if (card.kind !== 'player' || (signings !== 'all' && card.player.position !== signings)) continue;
    const result = openingCardAction(state, card.cardId, 'play');
    if (typeof result === 'string') throw Error(result);
    state = result.state;
  }
  playCareer(state);
  throughWeek(5);
  return { fees: 60_000 - state.money, pack: opening.pack.map(c => c.cardId) };
}

export function derbyCommand(action: ChallengeAction) {
  const result = changeChallenge(getState(), 'showground', action);
  if (!result.ok) throw Error(result.message);
  loadState(result.state);
}

export function completeCamp() {
  derbyCommand({ kind: 'start' });
  for (const call of ['controlled', 'wrap', 'controlled', 'wrap', 'controlled', 'wrap'] as const) {
    if (currentIndividualChallenge(getState(), 'showground')?.status !== 'coaching') return;
    derbyCommand({ kind: 'call', call });
  }
  if (currentIndividualChallenge(getState(), 'showground')?.status === 'coaching') derbyCommand({ kind: 'finish' });
}
