import { BOARD } from '../config';
import { placeSavedGrounds } from '../core/groundsMigration';
import { getState, loadState, setState, type GameState, type PlacedFacility } from '../core/state';
import { overallRating } from '../data/player';
import { cardOfferView, passPick, playChosenCard } from '../systems/cardWeek';
import { signPlayer } from '../systems/freeagency';
import { captureMissionPreview, confirmMission } from '../systems/missionCommit';
import { postMissionOffer } from '../systems/missionOffers';
import { missionCandidates } from '../systems/missions';
import { captureRefreshPreview, confirmRefresh } from '../systems/recruitRefreshCommit';

export type RecruitmentStressMode = 'scouts' | 'cards';

export function recruitmentStress(mode: RecruitmentStressMode) {
  const observed = { scouts: 0, scoutFaces: 0, missions: 0, cardSignings: 0, cardPasses: 0, newProfiles: 0 };
  let admitted: Set<string> | undefined;
  const missionWeeks = [6, 15, 20];
  const scoutWeeks = [5, 10, 16, 21];

  function bookScouting(state: GameState): void {
    if (state.week === 1) {
      const facilities: PlacedFacility[] = [
        { id: 'qa-scout-office', defId: 'scoutOffice', level: 3, x: 0, y: 0 },
        { id: 'qa-academy', defId: 'academy', level: 3, x: 5, y: 5 },
      ];
      const grounds = placeSavedGrounds({ ...state,
        facilities: [...state.facilities.filter(f => f.defId !== 'scoutOffice' && f.defId !== 'academy'), ...facilities] });
      setState({ facilities: grounds.state.facilities, clubLoop: { ...state.clubLoop, smarts: Math.max(state.clubLoop.smarts, 1_000) } });
    }
    if (scoutWeeks.includes(state.week)) {
      const scout = captureRefreshPreview();
      if (!scout.ok) throw new Error(scout.message);
      const saved = confirmRefresh(scout.preview);
      if (!saved.ok) throw new Error(saved.message);
      if (saved.preview.players.length !== 8 || saved.preview.players.some(p => !p.catalogueId)) throw new Error('Out of fixed scout recruits');
      observed.scouts++; observed.scoutFaces += saved.preview.players.length;
    }
    if (missionWeeks.includes(state.week)) {
      const posted = postMissionOffer(getState(), 'bushBus', 'longInjury');
      const eligible = missionCandidates(posted, 'bushBus').find(({ block }) => !block);
      if (eligible && !posted.clubLoop.missions.out && posted.clubLoop.missions.offers.some(o => o.missionId === 'bushBus')) {
        loadState(posted);
        const trip = captureMissionPreview('bushBus', eligible.player.id, 'halves');
        if (!trip.ok) throw new Error(trip.message);
        const sent = confirmMission(trip.preview);
        if (!sent.ok) throw new Error(sent.message);
        observed.missions++;
      }
    }
    if (state.week === 1 || state.week === 10) {
      for (const prospect of [...getState().freeAgents].sort((a, b) =>
        Number(b.junior === true) - Number(a.junior === true) || overallRating(b) - overallRating(a))) {
        if (getState().squad.length >= 18) break;
        signPlayer(getState(), prospect.id, { toast: false, intoLineup: true });
      }
    }
  }

  function recruitCards(): void {
    // The policy accepts offered recruits when the real rules allow it. It lets
    // other cards pass, leaving room for the next match's normal weighted draw.
    while (getState().cardWeek?.offers.length) {
      const state = getState();
      const grant = state.cardWeek!.offers[0]!.grant;
      const face = cardOfferView(state, grant).cards.find(card => card.player && card.kind === 'player' && !card.upgrade && !card.refusal);
      if (face) {
        const played = playChosenCard('pick', face.index, undefined, grant, face.selectionKey);
        if (!played.ok) throw new Error(played.reason);
        observed.cardSignings++;
      } else {
        const passed = passPick(grant);
        if (!passed.ok) throw new Error(passed.reason);
        observed.cardPasses++;
      }
    }
  }

  function observe(state: GameState): void {
    const keys = state.playerPopulation.catalogue?.admittedIds ?? [];
    const next = new Set(keys);
    if (next.size !== keys.length || (admitted && [...admitted].some(key => !next.has(key))))
      throw new Error('Canonical admissions repeated or disappeared');
    if (admitted) observed.newProfiles += next.size - admitted.size;
    admitted = next;
  }

  return { cardWeek: mode === 'cards', observed, beforeInterval(state: GameState): void {
    observe(state);
    // This is an intake supply witness, independent of the board ending a career.
    if (state.boardPatience < BOARD.MAX_PATIENCE) setState({ boardPatience: BOARD.MAX_PATIENCE });
    if (mode === 'scouts') bookScouting(getState());
    else recruitCards();
    observe(getState());
  }, finish(): void {
    observe(getState());
    if (mode === 'scouts' && (observed.scouts < 72 || observed.missions < 24)) throw new Error('Too few Scout or Bush Bus trips for the supply stress check');
    if (mode === 'cards' && (observed.cardPasses < 24 || observed.cardSignings < 24)) throw new Error('Too few Card Week decisions for the supply stress check');
  } };
}
