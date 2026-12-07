import { describe, expect, it } from 'vitest';
import { CAPTAIN_ID, OPENING_CATALOGUE, RIVAL_REGULARS } from '../../src/content/career/playerCatalogue';
import { exportSave, importSave } from '../../src/core/save';
import { overallRating } from '../../src/data/player';
import { prepareLeagueCareer, type LeagueCareerOptions } from '../../src/systems/leagueCareerSetup';
import { archiveRetirees, validatePlayerPopulation } from '../../src/systems/playerCareer';

const prepare = (options: Partial<LeagueCareerOptions> = {}) => prepareLeagueCareer({ clubName: 'Seed Test', seed: 19, ...options });

describe('canonical League Career openings', () => {
  it('records the selected fixed players, deals different clubs and saves identities', async () => {
    const opening = await prepare();
    const same = await prepare();
    const other = await prepare({ seed: 27, difficulty: 'hard' });
    expect(opening.squad).toEqual(same.squad);
    expect(opening.squad.map(p => p.catalogueId)).not.toEqual(other.squad.map(p => p.catalogueId));
    expect(opening.freeAgents).toHaveLength(12);
    expect(opening.freeAgents.every(p => overallRating(p) < 82)).toBe(true);
    const players = [...opening.squad, ...opening.freeAgents, ...opening.league.clubs.flatMap(club => club.squad ?? [])];
    const ids = players.map(p => p.catalogueId);
    expect(new Set(ids).size).toBe(476);
    expect(opening.playerPopulation.catalogue).toEqual({ openingVersion: 1, openingSeed: 19, admittedIds: ids });
    const captain = opening.squad.find(p => p.id === opening.lineup.captain);
    expect(captain?.catalogueId).toBe(CAPTAIN_ID);
    expect(other.squad.find(p => p.id === other.lineup.captain)?.stats).toEqual(captain?.stats);
    for (const club of opening.league.clubs) {
      if (club.id !== opening.clubId) expect(club.squad?.some(p => p.catalogueId === RIVAL_REGULARS[club.id])).toBe(true);
    }
    for (const p of players) expect(p.stats).toEqual(OPENING_CATALOGUE.find(entry => entry.id === p.catalogueId)?.stats);
    const restored = importSave(exportSave(opening));
    expect(restored.ok && restored.state.playerPopulation.catalogue).toEqual(opening.playerPopulation.catalogue);
    const captainId = opening.squad[0]!.catalogueId!;
    opening.freeAgents[0]!.catalogueId = captainId;
    expect(validatePlayerPopulation(opening)).toMatch(/catalogue ownership/i);
  });

  it('retains admissions and identity when a player retires', async () => {
    const opening = await prepare();
    const captain = opening.squad.find(p => p.catalogueId === CAPTAIN_ID)!;
    const state = { ...opening, squad: opening.squad.filter(p => p.id !== captain.id) };
    const retired = archiveRetirees(state, [captain], { season: 1, week: 1 });
    expect(retired.playerPopulation.retired[0]).toMatchObject({ id: captain.id, catalogueId: CAPTAIN_ID });
    expect(retired.playerPopulation.catalogue?.admittedIds).toContain(CAPTAIN_ID);
    expect(validatePlayerPopulation(retired)).toBeNull();
    retired.freeAgents[0]!.catalogueId = CAPTAIN_ID;
    expect(validatePlayerPopulation(retired)).toMatch(/catalogue ownership/i);
  });

  it('pins Silver City and the developer scenario across incoming career seeds', async () => {
    const ready = await prepare({ roguelite: true, mickPreset: 'ready' });
    const thin = await prepare({ roguelite: true, mickPreset: 'thin', seed: 3354 });
    const readyFinn = ready.squad.find(p => p.id === ready.roguelite?.mick?.participantId);
    const thinFinn = thin.squad.find(p => p.id === thin.roguelite?.mick?.participantId);
    expect(readyFinn?.catalogueId).toBe('v1-preset-finn-marlow');
    expect(thinFinn).toEqual(readyFinn);
    expect(ready.squad.find(p => p.id === ready.lineup.bench[0])?.catalogueId).toBe('v1-preset-clancy-tacklebox');
    expect(thin.squad.find(p => p.id === thin.lineup.bench[0])?.catalogueId).toBe('v1-preset-reg-tie-up');
    expect(ready.freeAgents).toEqual(thin.freeAgents);
    expect(ready.competitions?.instances).toEqual(thin.competitions?.instances);
    const dev = await prepare({ pinnedPlaytest: true });
    const again = await prepare({ pinnedPlaytest: true, seed: 42 });
    expect(dev.playerPopulation.catalogue?.openingSeed).toBe(519);
    expect(dev.squad).toEqual(again.squad);
    expect(dev.competitions?.instances).toEqual(again.competitions?.instances);
  });
});
