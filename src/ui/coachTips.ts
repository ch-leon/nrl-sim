// Mick's one line on a Management week's payout: the next useful thing to do.
// Derived from the club as it stands. No dice, no state writes, never saved.
import { repDuty } from '../systems/repDuty';
import type { GameState } from '../core/state';
import { DRILLS } from '../data/drills';
import { FACILITY_CATALOG } from '../data/facility';
import { SPONSOR_IDS, SPONSORS } from '../data/sponsors';
import { worstObjective } from '../systems/board';
import { buildPrice } from '../systems/buildPrice';
import { capRoomFor, publishedCap } from '../systems/cap';
import { canAfford, drillBlock, drillClub, drillUnlocked } from '../systems/drills';
import { leagueSeasonView, nextSeasonFixture } from '../systems/leagueSeasonView';
import { isSelectable, LINEUP_SLOTS, validTactics } from '../systems/lineup';
import { kickoffSquad } from '../systems/kickoffFitness';
import { lineupAbsences } from '../systems/playerAvailability';
import { kickoffRoster, playerRivalContext, rivalSheet } from '../systems/rivalRound';
import { cheapestSitDown, sponsorBoardLevel, sponsorSigned, sponsorUnlocked } from '../systems/sponsors';
import { playersWithSpendablePoints } from '../systems/training';
import { isFacilityOpen, isScreenOpen } from '../systems/unlocks';
import { fmtMoney } from '../utils/money';
import { attackAdvice } from './matchupRead';

/** The stat points list opens from Squad, not from a tile, so it has no screen key of its own. */
export const STAT_POINTS_SCREEN = 'statPoints';

export interface CoachTip {
  id: 'league' | 'fill' | 'unfit' | 'points' | 'plan' | 'drill' | 'sponsor' | 'sponsor-board' | 'short' | 'build' | 'cash' | 'board';
  text: string;
  /** A registered screen key, or STAT_POINTS_SCREEN. */
  screen: string;
  /** What to do there, as the button says it. */
  action: string;
}

/** Cash worth a word: enough for a decent player's fee, with something left over. */
const IDLE_CASH = 100_000;
/** Share of the cap that must be free before he points at the recruit list with it. */
const IDLE_CAP_SHARE = 0.05;

/** These cost a match if they wait, so they come before anything on rotation. */
function urgentTip(s: GameState): CoachTip | null {
  if (leagueSeasonView(s)?.choiceRequired) {
    return { id: 'league', text: 'Pick our league, coach. Nobody kicks off till you do.', screen: 'ladder', action: 'Choose a league' };
  }
  // As Lineup and kick-off read it: a man due back by the match is fit to play in it.
  const away = lineupAbsences(s);
  const squad = kickoffSquad(s);
  for (const [i, position] of LINEUP_SLOTS.entries()) {
    const p = squad.find(q => q.id === s.lineup.starters[i]);
    if (!p) return { id: 'fill', text: `There's nobody at ${position}. Fill it before we run out.`, screen: 'lineup', action: 'Open Lineup' };
    if (!isSelectable(p, away)) return { id: 'unfit', text: `${p.name} can't play. Get someone else in the nine.`, screen: 'lineup', action: 'Open Lineup' };
  }
  return null;
}

function planTip(s: GameState): CoachTip | null {
  const f = nextSeasonFixture(s);
  const opp = f && s.league.clubs.find(c => c.id === (f.homeId === s.clubId ? f.awayId : f.homeId));
  if (!opp) return null;
  const ours = kickoffRoster(s);
  const sheet = rivalSheet(opp, playerRivalContext(s, ours));
  const advice = attackAdvice(ours, sheet.roster ?? [], validTactics(s.lineup.tactics), validTactics(sheet.tactics));
  if (!advice) return null;
  return { id: 'plan', text: `${opp.name} ${advice}`,
    screen: 'plan', action: 'Set the game plan' };
}

function drillTip(s: GameState): CoachTip | null {
  const club = drillClub(s);
  const drill = DRILLS.find(d => drillUnlocked(club.facilities, d) && canAfford(club, d)
    && club.squad.some(p => drillBlock(club, d, p) === null));
  return drill ? { id: 'drill', text: `We've got the gear for ${drill.name}. Run a few of the boys through it.`, screen: 'drills', action: 'Open Drills' } : null;
}

function sponsorTip(s: GameState): CoachTip | null {
  if (sponsorBoardLevel(s) === 0) {
    const keen = SPONSOR_IDS.find(id => SPONSORS[id].unlock.kind !== 'board' && sponsorUnlocked(s, id) && !sponsorSigned(s, id));
    const board = FACILITY_CATALOG.sponsorBoard;
    return keen && isFacilityOpen(s, 'sponsorBoard') && s.money >= buildPrice(s, board)
      ? { id: 'sponsor-board', text: `${SPONSORS[keen].name} is keen, but there's nowhere to hang a sign. We need a ${board.name}.`, screen: 'build', action: 'Open Build' } : null;
  }
  const def = cheapestSitDown(s);
  return def ? { id: 'sponsor', text: `${def.name} will sit down with us, and we've got the Snags.`, screen: 'sponsors', action: 'Open Sponsors' } : null;
}

function buildTip(s: GameState): CoachTip | null {
  // Half the bank at most, so the advice never empties the tin.
  const def = Object.values(FACILITY_CATALOG).find(d => isFacilityOpen(s, d.id)
    && !s.facilities.some(f => f.defId === d.id) && buildPrice(s, d) * 2 <= s.money);
  if (!def) return null;
  return { id: 'build', text: def.id === 'trainingPaddock' ? "Get a paddock down, coach. The boys can't train on a promise."
    : `We can afford the ${def.name} and still have half the tin left.`, screen: 'build', action: 'Open Build' };
}

/** Everything worth saying that can wait a week, in a fixed order. */
function waitingTips(s: GameState, pointsShown: boolean): CoachTip[] {
  const ready = pointsShown ? [] : playersWithSpendablePoints(s);
  const squad = kickoffSquad(s);
  const onDuty = repDuty(s)?.get(s.clubId);
  const short = [...new Set(LINEUP_SLOTS)].find(position =>
    squad.filter(p => p.position === position && isSelectable(p, onDuty)).length < LINEUP_SLOTS.filter(p => p === position).length);
  const board = isScreenOpen(s, 'staff') ? worstObjective(s) : null;
  const tips: (CoachTip | null)[] = [
    planTip(s),
    ready.length ? { id: 'points', text: ready.length === 1 ? `${ready[0]!.name} has stat points going begging.` : `${ready.length} players have stat points going begging.`,
      screen: STAT_POINTS_SCREEN, action: 'Spend them' } : null,
    drillTip(s),
    short ? { id: 'short', text: `We're short at ${short}. See who's on the recruit list.`, screen: 'recruit', action: 'Open Recruit' } : null,
    sponsorTip(s),
    buildTip(s),
    s.money >= IDLE_CASH && capRoomFor(s.squad, s.capAccount, s.season, publishedCap(s.capAccount) * IDLE_CAP_SHARE) ? { id: 'cash', text: `There's ${fmtMoney(s.money)} in the tin and it can't tackle. See who's on the recruit list.`, screen: 'recruit', action: 'Open Recruit' } : null,
    board ? { id: 'board', text: `The board's getting twitchy about this one. ${board.objective.text}.`, screen: 'staff', action: 'See the goals' } : null,
  ];
  return tips.filter(t => t !== null);
}

/**
 * This week's line, or null when there is nothing useful to say. What would cost
 * a match comes first. The rest take turns by the week, so one habit the coach
 * has decided against doesn't crowd out the others.
 * `pointsShown`: the payout already offers this week's stat points.
 */
export function weeklyCoachTip(state: GameState, opts: { pointsShown?: boolean } = {}): CoachTip | null {
  if (state.sacked) return null;
  const urgent = urgentTip(state);
  if (urgent) return urgent;
  const tips = waitingTips(state, opts.pointsShown ?? false);
  const turn = state.competitions?.calendar?.elapsedIntervals ?? state.week;
  return tips[turn % tips.length] ?? null;
}
