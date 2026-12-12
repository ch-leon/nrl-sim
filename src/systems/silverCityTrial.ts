// Silver City recruitment playtest (#1271). The baseline stays off. The UI
// passes an explicit selection and every read checks the current career.
import type { GameState } from '../core/state';
import { CHALLENGE_EDITIONS } from '../data/individualChallengeRules';
import { challengeFixture, challengeRound } from '../data/individualChallenges';
import { derbyBranch, MICK_NAME, MICK_SEED } from '../data/mickDerby';
import { KICKER } from '../match/league/roles';
import { openingCardAction, pickBlocked } from './cardWeek';
import { challengeCover } from './individualChallenges';

export type DerbyTrial = 'warning' | 'cover';
const camp = CHALLENGE_EDITIONS.showground;
const opponent = 'rival-brollys';

function silverCity(state: GameState) {
  const branch = derbyBranch(state);
  if (!state.cardWeek || state.roguelite?.startingClub !== 'local' || !branch
    || !['thin', 'ready'].includes(branch.preset) || !branch.participantId
    || state.roguelite.deckVersion !== undefined || (state.pack ?? 'au') !== 'au'
    || state.competitions?.leagueCareer?.scheduleSeed !== MICK_SEED) return null;
  return branch;
}

function derbyFixture(state: GameState) {
  const match = state.competitions && challengeFixture(state.competitions, state.season, state.clubId, 'showground');
  if (!match || match.fixture.competitionId !== match.league.id) return null;
  const rival = match.fixture.homeId === state.clubId ? match.fixture.awayId : match.fixture.homeId;
  return rival === opponent ? match.fixture : null;
}

function pendingCamp(state: GameState) {
  const branch = silverCity(state);
  if (branch?.decision !== 'pending' || state.week > camp.bookingEndWeek || state.sacked) return null;
  return branch;
}

/** The projected starting slot matters even when the coach has already
 * moved Finn elsewhere. A booking remains an explicit Week 5 decision. */
export function derbyWarning(state: GameState, enabled: boolean): string | null {
  const branch = enabled && pendingCamp(state);
  if (!branch || state.roguelite!.opening.confirmed) return null;
  const name = state.squad.find(p => p.id === branch.participantId)?.name ?? MICK_NAME;
  const fixture = derbyFixture(state);
  const round = challengeRound('showground');
  const decision = `Week ${camp.bookingEndWeek} · Big Mick wants ${name} at camp.`;
  const invitation = 'Finish camp for a personal invitation to the Invitational.';
  const rival = state.league.clubs.find(c => c.id === opponent)?.name;
  if (fixture?.status !== 'scheduled' || !rival) {
    return `${decision} The Round ${round} derby clash is unconfirmed. ${invitation}`;
  }
  const projection = challengeCover(state, 'showground', branch.participantId);
  const half = projection.starters[KICKER];
  const cover = half ? `${half.name} (${half.position}) would play halfback.`
    : 'No fit, available player would cover halfback.';
  const stakes = `Send him and he’ll miss the Round ${fixture.round} derby against ${rival}.`;
  return `${decision} ${stakes} ${projection.reason ?? cover} ${invitation}`;
}

/** Probe only the revealed signing, never a library option or a consumed
 * card. The pure Play operation re-quotes releases, pays out and places the
 * recruit on a detached state, using Finn's actual protection. */
export function derbySigning(state: GameState, cardId: string, revealed: number, enabled: boolean): string | null {
  const branch = enabled && pendingCamp(state);
  if (!branch || derbyFixture(state)?.status !== 'scheduled' || pickBlocked(state)) return null;
  const career = state.roguelite!;
  const { opening } = career;
  if (opening.confirmed && !opening.remaining.includes(cardId)) return null;
  const card = opening.pack.slice(0, Math.max(0, revealed)).find(c => c.cardId === cardId);
  if (card?.kind !== 'player') return null;
  const before = challengeCover(state, 'showground', branch.participantId);
  if (before.reason) return null;
  const probe = { ...state, roguelite: { ...career, opening: {
    pack: [card], library: [], picks: [], confirmed: true, remaining: [cardId],
  } } };
  const result = openingCardAction(probe, cardId, 'play');
  if (typeof result === 'string' || !result.joined) return null;
  const after = challengeCover(result.state, 'showground', branch.participantId);
  const was = before.starters[KICKER];
  const now = after.starters[KICKER];
  if (after.reason || was?.id === now?.id) return null;
  const signing = `Sign ${result.joined.name} (${result.joined.position})`;
  if (!now) return `${signing} and there’s no halfback cover if Finn goes to camp.`;
  return `${signing} and ${now.name} could cover Finn at halfback${was ? ' instead of ' + was.name : ''}.`;
}
