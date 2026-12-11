// QA only. Opt-in through the same saved League events and choices as the UI.
import { getState, type GameState } from '../../core/state';
import { CHALLENGE_EDITIONS } from '../../data/individualChallengeRules';
import { overallRating } from '../../data/player';
import { captureChallengeAction, confirmChallengeAction } from '../../systems/individualChallengeCommit';
import { currentIndividualChallenge, type ChallengeAction } from '../../systems/individualChallenges';
import { isSelectable } from '../../systems/lineup';
import { captureOpenCupEntryPreview, confirmOpenCupChoice } from '../../systems/openCupEntryCommit';
import { awayPlayerIds } from '../../systems/playerAvailability';
import { weeklyFatigueOf } from '../../systems/weeklyFatigue';
import { openingLineup } from './cardWeek';

export const BONUS_EVENT_COHORTS = ['cup', 'cup-showground'] as const;
export type BonusEventCohort = typeof BONUS_EVENT_COHORTS[number];
type Candidate = { playerId: string; fatigue: number };
export interface BonusEventObservation {
  cupEnteredWeek: number | null;
  openCupTiesPlayed: number;
  /** Refusals of otherwise legal participants. A replacement never skips the event gate. */
  showground: {
    bookingWeek: number | null;
    consideredTooTired: Candidate[];
    booked: Candidate | null;
    dueFatigue: number | null;
    outcome: 'not-reached' | 'not-in-cohort' | 'fatigue-at-booking' | 'no-legal-cover' | 'booked'
      | 'fatigue-at-departure' | 'departure-refused' | 'coached' | 'completed';
    gateReason: string | null;
    contestResult: string | null;
    fatigueAfterReturn: number | null;
  };
}

const edition = CHALLENGE_EDITIONS.showground;
const fresh = (cohort: BonusEventCohort): BonusEventObservation => ({
  cupEnteredWeek: null,
  openCupTiesPlayed: 0,
  showground: {
    bookingWeek: null,
    consideredTooTired: [],
    booked: null,
    dueFatigue: null,
    outcome: cohort === 'cup-showground' ? 'not-reached' : 'not-in-cohort',
    gateReason: null,
    contestResult: null,
    fatigueAfterReturn: null,
  },
});

async function challenge(action: ChallengeAction): Promise<void> {
  const offer = captureChallengeAction(edition.id, action);
  if (!offer.ok) throw new Error(`Showground ${action.kind}: ${offer.message}`);
  const applied = await confirmChallengeAction(offer.selection);
  if (!applied.ok) throw new Error(`Showground ${action.kind}: ${applied.message}`);
}

function cup(s: GameState): void {
  const captured = captureOpenCupEntryPreview();
  if (!captured.ok || !captured.preview.canChoose) {
    throw new Error(`Open Cup entry unavailable at Week ${s.week}: ${captured.ok ? 'booking is closed' : captured.message}`);
  }
  const { owner, offerId, previewKey } = captured.preview;
  const result = confirmOpenCupChoice({ owner, offerId, previewKey, choice:'enter' });
  if (!result.ok) throw new Error(`Open Cup: ${result.message}`);
  if (getState().competitions?.openCupEntry?.current.choice !== 'enter') throw new Error('Open Cup choice was not installed');
}

export function createLeagueBonusPolicy(cohort: BonusEventCohort, restAbove: number) {
  let observation = fresh(cohort);
  return {
    async beforeInterval(): Promise<void> {
      const before = getState();
      const cupOffer = before.competitions?.openCupEntry?.current;
      if (observation.cupEnteredWeek === null && cupOffer && before.week === cupOffer.deadline - 1) {
        cup(before);
        observation.cupEnteredWeek = before.week;
      }
      if (cohort !== 'cup-showground') return;
      const state = getState();
      const record = observation.showground;
      if (state.week === edition.bookingEndWeek) {
        record.bookingWeek = state.week;
        const away = awayPlayerIds(state);
        const starters = new Set(openingLineup(state).starters.map(p => p?.id));
        const priority = state.squad.filter(p => isSelectable(p, away)).sort((a,b) =>
          Number(starters.has(b.id)) - Number(starters.has(a.id)) || overallRating(b) - overallRating(a) || a.id.localeCompare(b.id));
        for (const player of priority) {
          const offer = captureChallengeAction(edition.id, {kind:'book',participantId:player.id});
          if (!offer.ok) {
            // No cover for this potential absence is a legitimate refusal. An
            // installation/save/version refusal invalidates the sample instead.
            if (offer.reason !== 'ineligible') {
              throw new Error(`Showground booking: ${offer.message}`);
            }
            record.gateReason = offer.message;
            continue;
          }
          const candidate = {playerId:player.id, fatigue:weeklyFatigueOf(state, player.id)};
          if (candidate.fatigue > restAbove) {
            record.consideredTooTired.push(candidate);
            continue;
          }
          const booked = await confirmChallengeAction(offer.selection);
          if (!booked.ok) throw new Error(`Showground book: ${booked.message}`);
          record.booked = candidate;
          record.gateReason = null;
          record.outcome = 'booked';
          break;
        }
        if (!record.booked) record.outcome = record.consideredTooTired.length ? 'fatigue-at-booking' : 'no-legal-cover';
      }
      if (state.week !== edition.eventWeek || !record.booked) return;
      const active = currentIndividualChallenge(getState(),edition.id);
      if (active?.status !== 'booked') throw new Error('Showground booking missing on its event week');
      record.dueFatigue = weeklyFatigueOf(getState(), active.participantId);
      if (record.dueFatigue > restAbove) {
        await challenge({kind:'withdraw'});
        record.outcome = 'fatigue-at-departure';
        return;
      }
      await challenge({kind:'start'});
      const started = currentIndividualChallenge(getState(),edition.id);
      if (started?.status === 'cancelled') {
        record.outcome = 'departure-refused';
        record.gateReason = started.reason;
        return;
      }
      if (started?.status !== 'coaching') throw new Error('Showground did not open a real playing checkpoint');
      await challenge({kind:'finish'});
      if (currentIndividualChallenge(getState(),edition.id)?.status !== 'ready-for-interval') {
        throw new Error('Showground did not reach a settled contest checkpoint');
      }
      record.outcome = 'coached';
    },
    afterInterval(): void {
      if (observation.showground.outcome !== 'coached') return;
      const state = getState();
      const record = currentIndividualChallenge(state,edition.id);
      if (record?.status !== 'completed' || !record.award) throw new Error('Showground did not settle on return');
      observation.showground.outcome = 'completed';
      observation.showground.contestResult = record.contest?.progress.result ?? null;
      observation.showground.fatigueAfterReturn = weeklyFatigueOf(state,record.participantId);
    },
    newSeason: () => { observation = fresh(cohort); },
    snapshot(openCupTiesPlayed: number): BonusEventObservation {
      return structuredClone({ ...observation, openCupTiesPlayed });
    },
  };
}
