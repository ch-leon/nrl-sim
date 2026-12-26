import { getActiveSlot, pendingLeagueSaveProblem, saveIfChanged } from '../core/save';
import { getState, setState, stateInstallation, type GameState } from '../core/state';
import { careerNamespace } from '../core/storage/local';
import { failedIntervalProblem, leagueIntervalInProgress, weekHeld } from '../core/time';
import { leagueCareerStateProblem } from './leagueEntryValidation';
import { parkedLeagueFixture } from './parkedLeagueFixture';
import { answerRepCall, type RepAnswer, type RepDecision } from './repSeries';
import { commitUndo } from './undo';

/** Publish the exact preview the coach saw, only once it is in the slot. */
export function confirmRepCall(source: GameState, answer: RepAnswer): RepDecision {
  const slot = getActiveSlot(), namespace = careerNamespace(), installation = stateInstallation();
  const current = () => getState() === source && getActiveSlot() === slot && careerNamespace() === namespace
    && installation === stateInstallation();
  if (!current()) return { ok: false, message: 'The week changed. Check the call again.' };
  if (weekHeld() || leagueIntervalInProgress() || parkedLeagueFixture(source))
    return { ok: false, message: 'Finish the match before answering the selectors.' };
  const problem = failedIntervalProblem() ?? pendingLeagueSaveProblem();
  if (problem) return { ok: false, message: problem };
  const next = answerRepCall(source, answer);
  if (!next.ok) return next;
  const invalid = leagueCareerStateProblem(next.state);
  if (invalid) return { ok: false, message: invalid.message };
  if (!current() || !saveIfChanged(next.state, true) || !current())
    return { ok: false, message: 'Couldn’t save the answer. Check the call and try again.' };
  commitUndo();
  // Keep the open Events screen attached to this career and refresh the row in place.
  setState({ competitions: next.state.competitions! });
  return next;
}
