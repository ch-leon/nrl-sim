// #1279. A local experiment with one fact. Never reconstruct starters from a
// score, a name, the current line-up, an imported slot or season totals.
import type { CompetitionResult } from '../data/competition';
import { POSITIONS } from '../data/player';
import { profileAppearanceKey } from '../data/playerAppearance';
import { validCatalogueId } from '../data/playerCareer';
import { cardFor, hasVersionedDeck } from '../data/rogueliteDeck';
import { specialistByProfile } from '../data/rogueliteSpecialists';
import { releaseBuild } from '../labs/flags';
import type { TeamSheet } from '../sim/events';
import { getState, hasCareer, type Fixture, type GameState, type Player } from './state';
import { browserStorage, careerNamespace, type StorageLike } from './storage/local';
import { ROGUELITE_MEMORY_KEY } from './storageKeys';

export const MEMORY_LIMIT = 64;
interface Memory { player: string; career: number }
interface Final {
  current: () => boolean;
  seed: number;
  players: string[];
  competitionId: string;
  fixtureId: string;
}

/** The result object belongs to the accepted interval. Serialising, reloading or importing cannot copy its receipt. */
let awaitingSave = new WeakMap<CompetitionResult, Final>();

export function memoryTrial(state: GameState): boolean {
  if (!hasVersionedDeck(state) || !state.roguelite || 'weeklyChallenge' in state.roguelite || !state.cardWeek
    || careerNamespace() !== null || releaseBuild() || typeof location === 'undefined') return false;
  const catalogue = state.playerPopulation?.catalogue;
  const league = state.competitions?.leagueCareer;
  if (catalogue?.openingVersion !== 1 || !league || league.clubId !== state.clubId
    || league.scheduleSeed !== catalogue.openingSeed || state.competitions?.world?.profile.pack !== 'au') return false;
  const query = new URLSearchParams(location.search);
  return query.get('labs') === '1' && query.get('memoryTrial') === '1';
}

// The v1 opening batch, stock, fitted and specialist recruits use different
// career IDs. Require both the register and the matching art identity.
const openingKey = /^v1-(?:local|championship|premier|market|academy|standout)-\d{3}$/;
const cardKey = /^v1-card-week-offer-(stock-)?([a-z]+(?:-[a-z]+)?|p[0-8])-(1[7-9]|2\d|3[0-6])-([a-z0-9]+(?:-[a-z0-9]+)*)$/;

/** Fixed card stock has a rating and trait code. Fitted entries carry four encoded values, trait code and variant. */
function cardProfile(key: string, player: Player): boolean {
  const parts = cardKey.exec(key);
  if (!parts || (parts[2] !== player.position && parts[2] !== `p${POSITIONS.indexOf(player.position)}`)) return false;
  const numbers = parts[4]!.split('-');
  const stock = !!parts[1];
  if (numbers.length !== (stock ? 2 : 6)) return false;
  return numbers.slice(0, stock ? 1 : 4).every(code => {
    const n = parseInt(code, 36);
    return n >= 1_000_000 && n <= 100_000_000 && code === n.toString(36);
  });
}

function identity(state: GameState, player: Player, offer = false): string | undefined {
  const key = player.catalogueId;
  const catalogue = state.playerPopulation?.catalogue;
  if (!catalogue || catalogue.openingVersion !== 1 || !validCatalogueId(key) || player.appearanceKey !== profileAppearanceKey(key)) return;
  const specialist = specialistByProfile(key);
  const fixedCard = specialist
    ? specialist.position === player.position && cardFor(state, specialist.id) === specialist
    : cardProfile(key, player);
  if (offer && key === player.id && fixedCard && !catalogue.admittedIds.includes(key)) return key;
  if (!catalogue.admittedIds.includes(key)) return;
  if (openingKey.test(key) && player.id === `opening:${catalogue.openingSeed.toString(36)}:${key}`) return key;
  if (fixedCard && catalogue.intakeVersion === 1 && state.cardWeek?.cardPlayers.includes(player.id)) return key;
  return undefined;
}

/** Called only when a played result first lands. There is no profile access at this point. */
export function captureFinalStarters(before: GameState, after: GameState, fixture: Fixture, sheet: TeamSheet, current: () => boolean): void {
  if (!memoryTrial(before) || !current() || before !== getState() || !before.roguelite?.opening.confirmed
    || fixture.result || fixture.unplayed || !fixture.id || !fixture.competitionId || fixture.slot !== before.week
    || sheet.clubId !== before.clubId || !sheet.roster?.length) return;
  const instance = after.competitions?.instances.find(i => i.id === fixture.competitionId);
  const played = instance?.fixtures.find(f => f.id === fixture.id);
  if (instance?.season !== before.season || instance.definition.format.kind !== 'league' || !instance.definition.format.finalsSize
    || !played || !instance.definition.stages.some(stage => stage.id === played.stageId && stage.kind === 'knockout')
    || played.status !== 'completed' || !played.result || played.result.decider === 'forfeit'
    || played.slot !== before.week || played.homeId !== fixture.homeId || played.awayId !== fixture.awayId
    || ![played.homeId, played.awayId].includes(before.clubId)) return;
  const players: string[] = [];
  for (const entry of sheet.roster) {
    const player = before.squad.find(p => p.id === entry.id);
    if (!player || player.appearanceKey !== entry.appearanceKey || sheet.bench?.some(sub => sub.id === entry.id)) continue;
    const key = identity(before, player);
    if (key && !players.includes(key)) players.push(key);
  }
  if (players.length) awaitingSave.set(played.result, { current, players,
    seed: before.competitions!.leagueCareer!.scheduleSeed, competitionId: instance.id, fixtureId: played.id });
}

function read(storage: StorageLike): Memory[] | undefined {
  const raw = storage.getItem(ROGUELITE_MEMORY_KEY);
  if (raw === null) return [];
  const value: unknown = JSON.parse(raw);
  if (!Array.isArray(value) || value.length > MEMORY_LIMIT || !value.every(m => m && validCatalogueId(m.player)
    && (openingKey.test(m.player) || cardKey.test(m.player) || specialistByProfile(m.player))
    && Number.isInteger(m.career) && m.career >= 0 && m.career <= 0xffffffff)) return;
  return value.map(({ player, career }) => ({ player, career }));
}

/** Only the active slot's verified bytes may publish. An optional profile failure can never fail the career save. */
export function saveFinalStarters(state: GameState, storage: StorageLike): void {
  try {
    if (!memoryTrial(state) || !hasCareer() || state !== getState() || storage !== browserStorage()) return;
    for (const instance of state.competitions!.instances) {
      if (instance.definition.format.kind !== 'league') continue;
      for (const fixture of instance.fixtures) {
        const result = fixture.result;
        const proof = result && awaitingSave.get(result);
        if (!result || !proof || !proof.current()
          || proof.seed !== state.competitions!.leagueCareer!.scheduleSeed || instance.id !== proof.competitionId
          || fixture.id !== proof.fixtureId || fixture.status !== 'completed' || result.decider === 'forfeit') continue;
        awaitingSave.delete(result);
        const old = read(storage);
        if (!old || !proof.current() || state !== getState() || !memoryTrial(state) || storage !== browserStorage()) return;
        const additions = proof.players.filter(player => !old.some(m => m.player === player && m.career === proof.seed))
          .map(player => ({ player, career: proof.seed }));
        if (additions.length) storage.setItem(ROGUELITE_MEMORY_KEY, JSON.stringify([...old, ...additions].slice(-MEMORY_LIMIT)));
      }
    }
  } catch { /* Storage may be blocked. No game state, fallback unlock or retry obligation. */ }
}

export function recruitMemory(state: GameState, player: Player): string | undefined {
  if (!memoryTrial(state) || !hasCareer() || state !== getState() || state.squad.some(p => p.id === player.id)) return;
  const key = identity(state, player, true);
  if (!key) return;
  try {
    const storage = browserStorage();
    const current = state.competitions!.leagueCareer!.scheduleSeed;
    if (storage && read(storage)?.some(m => m.player === key && m.career !== current) && state === getState()) {
      return 'Started a League final for you in a previous career.';
    }
  } catch { /* Unavailable or malformed local history gives no claim. */ }
  return undefined;
}

export function clearRecruitMemories(expected: GameState): boolean {
  if (!hasCareer() || getState() !== expected || !memoryTrial(expected)) return false;
  try {
    const storage = browserStorage();
    if (!storage || expected !== getState() || !memoryTrial(expected)) return false;
    awaitingSave = new WeakMap();
    storage.removeItem(ROGUELITE_MEMORY_KEY);
    return storage.getItem(ROGUELITE_MEMORY_KEY) === null;
  } catch { return false; }
}
