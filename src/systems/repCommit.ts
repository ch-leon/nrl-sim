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
  return commitRepStep(source, () => answerRepCall(source, answer));
}

/** A rep game never holds or writes a League fixture. Its progress travels
 * with the normal career, including exports, slot changes and failed writes. */
export function commitRepStep(source: GameState, change: () => RepDecision): RepDecision {
  const slot = getActiveSlot(), namespace = careerNamespace(), installation = stateInstallation();
  const current = () => getState() === source && getActiveSlot() === slot && careerNamespace() === namespace
    && installation === stateInstallation();
  if (!current()) return { ok: false, message: 'The week changed. Check the call again.' };
  if (weekHeld() || leagueIntervalInProgress() || parkedLeagueFixture(source))
    return { ok: false, message: 'Finish the match before answering the selectors.' };
  const problem = failedIntervalProblem() ?? pendingLeagueSaveProblem();
  if (problem) return { ok: false, message: problem };
  const next = change();
  if (!next.ok) return next;
  const invalid = leagueCareerStateProblem(next.state);
  if (invalid) return { ok: false, message: invalid.message };
  if (!current() || !saveIfChanged(next.state, true) || !current())
    return { ok: false, message: 'Couldn’t save the Hotplate. Check your storage and try again.' };
  commitUndo();
  // Keep the open Events screen attached to this career and refresh the row in place.
  setState({ competitions: next.state.competitions! });
  return { ok: true, state: getState() };
}
