// How Lineup, Squad and the player page name a player's trip: the camp, a contest or
// a mission (#999 names the mission and the week he is back for).
import { MISSIONS, isMissionReservationId } from '../data/missions';
import { CAMP_RULES } from '../data/playerAssignments';
import type { PlayerReservation } from '../systems/playerAvailability';

export type TripKind = 'camp' | 'contest' | 'mission' | 'rep';

export function reservationText(trips: readonly PlayerReservation[], id: string): string | null {
  const dates = trips.filter(t => t.playerId === id).sort((a,b) => a.week - b.week);
  return dates.map(t => `${t.title} · ${t.away ? 'Away now' : 'Away Week ' + t.week} · Back Week ${t.lastWeek+1}`).join(' / ') || null;
}
export function nextReservation(trips: readonly PlayerReservation[], id: string): PlayerReservation | undefined {
  return trips.filter(t=>t.playerId===id).sort((a,b)=>a.week-b.week)[0];
}
export function tripKind(trip: Pick<PlayerReservation, 'id' | 'title'>): TripKind {
  if (trip.id.startsWith('rep:')) return 'rep';
  return isMissionReservationId(trip.id) ? 'mission' : trip.title === CAMP_RULES.title ? 'camp' : 'contest';
}
/** "Camp", "Contest", or the mission's own name ("Open the New Roundabout"). */
export function tripLabel(trip: Pick<PlayerReservation, 'id' | 'title'>): string {
  const kind = tripKind(trip);
  return kind === 'mission' || kind === 'rep' ? trip.title : kind === 'camp' ? 'Camp' : 'Contest';
}
/** A pill or a narrow cell's word for the trip: "Camp", "Contest" or "Away" (a mission's name is too long for one). */
export function tripShort(trip: Pick<PlayerReservation, 'id' | 'title'>): string {
  const kind = tripKind(trip);
  if (kind === 'rep') return 'Rep duty';
  return kind === 'mission' ? 'Away' : kind === 'camp' ? 'Camp' : 'Contest';
}
/**
 * The line under a name: "Open the New Roundabout · back Week 6" for a mission (the
 * week after his last week away); the camp and contests keep "Skills Camp · Back W6".
 * `short` is Squad's list, where a long name has no room for it: "Roundabout · back Wk 6".
 */
export function tripLine(trip: PlayerReservation, opts: { camp?: 'label' | 'title'; short?: boolean } = {}): string {
  if (tripKind(trip) === 'mission') {
    if (!opts.short) return `${trip.title} · back Week ${trip.lastWeek + 1}`;
    const short = Object.values(MISSIONS).find(m => m.name === trip.title)?.short ?? trip.title;
    return `${short} · back Wk ${trip.lastWeek + 1}`;
  }
  return `${opts.camp === 'label' ? tripLabel(trip) : trip.title} · Back W${trip.lastWeek + 1}`;
}
/** The attribute that marks a row away on a trip, for the checks that find it. */
export function tripAttr(trip: Pick<PlayerReservation, 'id' | 'title'>): string {
  const kind = tripKind(trip);
  if (kind === 'rep') return 'data-rep-absence';
  return kind === 'mission' ? 'data-mission-absence' : kind === 'contest' ? 'data-challenge-absence' : 'data-camp-absence';
}
