// Save admission for the Hotplate. A settled receipt lives in the same slot as
// its call. Never run today's selectors against an old season or reroll a game.
import type { GameState } from '../core/state';
import { DIVISION_TIERS } from '../data/financeRules';
import { supportedCampCalendar } from '../data/playerAssignments';
import type { PlayerCareerHistory } from '../data/playerCareer';
import { REP_RULES, REP_SIDES, type RepBooking, type RepGame, type RepPick, type RepReceipt, type RepSeries, type RepSide } from '../data/repFooty';
import { DEFAULT_ROTATION } from '../match/league/bench';
import { DEFAULT_TACTICS } from '../match/league/presets';
import { MAX_MATCH_TICKS } from '../match/core/engine';
import { isLiveMatchRecord } from './liveMatchRecord';
import { matchIncomeTier } from './matchIncomeTier';
import { repJob } from './repCoach';
import { repSeed, repSide } from './repFooty';
import { repPayment } from './repHonours';
import { ownLeague } from './sponsorFixture';

const fields = (v: unknown, names: string): boolean => !!v && typeof v === 'object' && !Array.isArray(v)
  && Object.keys(v).every(k => names.split(' ').includes(k));
const integer = (n: number, high = 999) => Number.isSafeInteger(n) && n >= 0 && n <= high;
const name = (s: string) => typeof s === 'string' && !!s.trim();
const pickFields = 'playerId clubId side rating';

interface People {
  active: Map<string, string>;
  histories: Map<string, PlayerCareerHistory>;
}

function registered(people: People, id: string, club: string, season: number, week: number) {
  return people.histories.get(id)?.spells.some(s => s.clubId === club
    && (s.start.season < season || s.start.season === season && s.start.week <= week)
    && (!s.end || s.end.season > season || s.end.season === season && s.end.week >= week));
}

function validSides(s: RepSeries, week: number, picks: RepPick[], people: People, settled: boolean, kept?: string): boolean {
  if (!Array.isArray(picks) || picks.length < 18 || picks.length > 26) return false;
  const counts = new Map<string, number>();
  const ids = new Set<string>();
  for (const p of picks) {
    if (!fields(p, settled ? pickFields + ' name played tries tackles injury xp welcomed' : pickFields)
      || !name(p.playerId) || ids.has(p.playerId) || repSide(p.playerId) !== p.side || !s.clubs.includes(p.clubId)
      || !Number.isFinite(p.rating) || p.rating < 1 || p.rating > 100
      || (settled || p.playerId === kept ? !registered(people, p.playerId, p.clubId, s.season, week)
        : people.active.get(p.playerId) !== p.clubId)) return false;
    ids.add(p.playerId);
    const n = (counts.get(p.clubId) ?? 0) + 1;
    if (n > REP_RULES.maxAway) return false;
    counts.set(p.clubId, n);
  }
  return REP_SIDES.every(side => {
    const n = picks.filter(p => p.side === side).length;
    return n >= 9 && n <= 13;
  });
}

/** Use the pre-match partition of the registered squad. During settlement
 * injuries and bans have already ticked and a mission may have ended. */
function validCover(state: GameState, s: RepSeries, game: RepBooking, people: People, missing: string[]): boolean {
  const watchedKeep = (game.live || game.pending) && game.keep;
  if (!watchedKeep && ((!s.job && !game.live && !game.pending) || !missing.length)) return game.cover === undefined;
  if (!Array.isArray(game.cover) || !game.cover.length || game.cover.length > 2) return false;
  const { clubId } = state;
  const continuous = state.squad.filter(p => !p.clubHistory?.spells.some(spell =>
    spell.clubId === clubId && spell.start.season === s.season && spell.start.week === game.week));
  const check = (ids: string[]) => Array.isArray(ids) && new Set(ids).size === ids.length
    && ids.every(id => registered(people, id, clubId, s.season, game.week));
  const held = new Set<string>();
  const departure = game.cover[game.cover.length - 1]!;
  for (const snapshot of game.cover) {
    if (!fields(snapshot, 'held fit unavailable injured released')) return false;
    const { fit, unavailable, released, held: stopped, injured } = snapshot;
    if (watchedKeep && snapshot === departure ? !Array.isArray(injured) : injured !== undefined) return false;
    if (!Array.isArray(fit) || !Array.isArray(unavailable)) return false;
    const registeredSquad = [...fit, ...unavailable, ...(injured ?? [])];
    if (!check(registeredSquad)
      || !check(released) || !check(stopped) || !stopped.length && !(watchedKeep && snapshot === departure)
      || !continuous.every(p => registeredSquad.includes(p.id))
      || !stopped.every(id => missing.includes(id) && !held.has(id) && registeredSquad.includes(id))) return false;
    for (const id of stopped) held.add(id);
    const limit = Math.min(REP_RULES.maxAway, Math.max(0, fit.length - REP_RULES.minimumLeft));
    if (released.length > limit || (stopped.some(id => fit.includes(id)) && released.length !== limit)
      || released.some(id => id === game.keep || held.has(id) || !fit.includes(id))
      || !game.travellers.every(p => p.clubId !== clubId || released.includes(p.playerId))
      || !missing.every(id => held.has(id) || released.includes(id))) return false;
  }
  // A later ice bath, transfer or weekly recovery cannot be used as proof
  // either for or against a waiver. Only the injury list can waive it.
  if (!!game.keptInjury !== !!(watchedKeep && departure.injured?.includes(watchedKeep))) return false;
  return held.size === missing.length
    && departure.released.length === game.travellers.filter(p => p.clubId === clubId).length;
}

function validPlayback(state: GameState, s: RepSeries, g: RepBooking): boolean {
  const r = g.live;
  if (!isLiveMatchRecord(r) || !fields(r, 'season week round homeId awayId seed calls plans controls tick playbackSpeed halfMinutes engineId sheets')
    || !r.sheets || !r.halfMinutes || !r.engineId || r.tick >= MAX_MATCH_TICKS
    || state.competitions?.leagueCareer?.phase !== 'active' || r.season !== s.season || r.week !== g.week
    || r.round !== s.games.length || r.homeId !== 'bush' || r.awayId !== 'beach' || r.seed !== repSeed(state)) return false;
  const side = s.support === 'bush' ? 'home' : 'away';
  for (const inputs of [r.calls, r.plans ?? [], r.controls ?? []]) {
    let last = 1;
    for (const input of inputs) {
      if (!s.job || input.side !== side || input.tick < last || input.tick > r.tick + 1) return false;
      last = input.tick;
    }
  }
  if (r.calls.some(c => c.call === 'set-play' || c.play !== undefined)) return false;
  for (const key of REP_SIDES) {
    const sheet = r.sheets[key === 'bush' ? 'home' : 'away'];
    const starters = sheet.roster ?? [];
    const players = [...starters, ...sheet.bench ?? []];
    const ids = new Set(players.map(p => p.id));
    const picks = g.travellers.filter(p => p.side === key);
    if (!fields(sheet, 'clubId name attack defense kicking fitness colors roster bench rotation tactics kicker captain')
      || sheet.rotation !== DEFAULT_ROTATION || sheet.tactics?.attack !== DEFAULT_TACTICS.attack
      || sheet.tactics.defence !== DEFAULT_TACTICS.defence || !starters.every(p => p.startingEnergy === 1)
      || sheet.bench?.some(p => p.startingEnergy !== undefined)
      || starters.length !== 9 || ids.size !== players.length || players.length !== picks.length
      || !picks.every(p => ids.has(p.playerId)) || !starters.some(p => p.id === sheet.kicker)
      || !starters.some(p => p.id === sheet.captain)
      || !players.every(p => p.stats && p.injuryRisk !== undefined && p.injuryRisk <= 100
        && p.boost === undefined && p.morale === undefined && (p.startingEnergy === undefined || p.startingEnergy === 1))) return false;
  }
  return true;
}

function validGame(state: GameState, s: RepSeries, g: RepGame, club: string, people: People, due: boolean, refusals: Map<string, number>): boolean {
  if (g.status === 'cancelled') return fields(g, 'week status');
  if (due) {
    if (g.status === 'played' || !validSides(s, g.week, g.named, people, false, g.status === 'confirmed' ? g.keep : undefined)) return false;
    const own = g.named.filter(p => p.clubId === club);
    if (g.status === 'called') return fields(g, 'week status named') && (own.length > 0 || !!s.job);
    if (g.status !== 'confirmed' || !fields(g, 'week status named travellers withdrawn keep cover live pending keptInjury') || (own.length || s.job) && !s.support
      || g.keep !== undefined && !own.some(p => p.playerId === g.keep)
      || !validSides(s, g.week, g.travellers, people, false)) return false;
    const ids = new Set(g.travellers.map(p => p.playerId));
    const withdrawn = g.named.filter(p => p.playerId !== g.keep && !ids.has(p.playerId));
    if (!Array.isArray(g.withdrawn) || g.withdrawn.length !== withdrawn.length ||
      !withdrawn.every((p, i) => p.playerId === g.withdrawn[i])) return false;
    if (!validCover(state, s, g, people, withdrawn.filter(p => p.clubId === club).map(p => p.playerId))) return false;
    if (g.keptInjury !== undefined && (!g.keep || !integer(g.keptInjury) || g.keptInjury < 2 || !g.live && !g.pending)) return false;
    if (g.live !== undefined && (g.pending !== undefined || !validPlayback(state, s, g))) return false;
    if (g.pending !== undefined) {
      const r = g.pending;
      if (!r || r.week !== g.week || !validReceipt(s, r, club, people, refusals, true)
        || r.refusal?.playerId !== (g.keptInjury ? undefined : g.keep)
        || r.players.length !== g.travellers.length || !r.players.every((p, i) => {
          const pick = g.travellers[i]!;
          return p.playerId === pick.playerId && p.clubId === pick.clubId && p.side === pick.side && p.rating === pick.rating;
        })) return false;
    }
    return g.travellers.every(p => p.playerId !== g.keep && (p.clubId !== club || own.some(q => q.playerId === p.playerId)
        || !!s.job && p.side === s.support && !g.keep))
      && REP_SIDES.every(side => g.travellers.filter(p => p.side === side).length <= g.named.filter(p => p.side === side).length);
  }
  return g.status === 'played' && validReceipt(s, g, club, people, refusals, false);
}

function validReceipt(s: RepSeries, g: RepReceipt, club: string, people: People, refusals: Map<string, number>, pending: boolean) {
  if (g.status !== 'played' || !fields(g, 'week status bush beach players payment refusal') || !integer(g.bush) || !integer(g.beach)
    || !validSides(s, g.week, g.players, people, true)) return false;
  const ours = g.players.filter(p => p.clubId === club);
  if ((ours.length || g.refusal || s.job) && !s.support || g.payment !== ours.length * repPayment(s.tier)) return false;
  for (const p of g.players) {
    if (!name(p.name) || typeof p.played !== 'boolean' || !integer(p.tries) || !integer(p.tackles) || !integer(p.injury)
      || !p.played && (p.tries || p.tackles || p.injury)
      || (!pending && p.clubId === club ? !Number.isFinite(p.xp) || p.xp! <= 0 || p.xp! > 210 : p.xp !== undefined)
      || p.welcomed !== undefined && (pending || p.clubId !== club || p.welcomed !== true)) return false;
  }
  for (const side of REP_SIDES) {
    const players = g.players.filter(p => p.side === side && p.played);
    if (players.length < 9 || players.reduce((n, p) => n + p.tries, 0) * 4 > g[side]) return false;
  }
  const r = g.refusal;
  if (r !== undefined) {
    if (!fields(r, 'playerId name cost') || !name(r.name) || !registered(people, r.playerId, club, s.season, g.week)
      || ours.length >= REP_RULES.maxAway || g.players.some(p => p.playerId === r.playerId)) return false;
    const repeats = refusals.get(r.playerId) ?? 0;
    if (r.cost !== REP_RULES.refusalCosts[repeats]) return false;
    refusals.set(r.playerId, repeats + 1);
  }
  return true;
}

/** Called after the population and competition metadata have passed admission. */
export function validRepFooty(state: GameState): boolean {
  const c = state.competitions;
  const rows = c?.repFooty;
  if (!rows) return rows === undefined;
  if (!Array.isArray(rows) || !rows.length || rows.length >= state.season || state.cardWeek || state.roguelite
    || (state.pack ?? 'au') !== 'au' || !c?.leagueCareer || !supportedCampCalendar(c, 'au')) return false;
  const people: People = { active: new Map(), histories: new Map() };
  const clubs = new Set(state.league.clubs.map(club => club.id));
  for (const club of state.league.clubs) {
    for (const p of club.id === state.clubId ? state.squad : club.squad ?? []) {
      people.active.set(p.id, club.id);
      people.histories.set(p.id, p.clubHistory!);
    }
  }
  for (const p of [...state.freeAgents, ...state.playerPopulation.retired]) people.histories.set(p.id, p.clubHistory!);
  let last = 1;
  let support: RepSide | undefined;
  for (const s of rows) {
    if (!fields(s, 'season hashVersion tier clubs support job games') || !integer(s.season, state.season) || s.season <= last
      || s.hashVersion !== REP_RULES.hashVersion || !DIVISION_TIERS.includes(s.tier)
      || !Array.isArray(s.clubs) || s.clubs.length !== 8 || new Set(s.clubs).size !== 8 || !s.clubs.includes(state.clubId)
      || !s.clubs.every(id => clubs.has(id)) || s.support !== undefined && !REP_SIDES.includes(s.support)
      || support && s.support !== support || !Array.isArray(s.games)) return false;
    if (s.job !== undefined && s.job !== repJob(state, s.season)) return false;
    const current = s.season === state.season;
    if (current && (s.tier !== matchIncomeTier(state) || !ownLeague(state)?.entrantIds.every(id => s.clubs.includes(id)))) return false;
    const weeks = REP_RULES.weeks.filter(w => !current || w <= state.week);
    if (s.games.length !== weeks.length) return false;
    const refusals = new Map<string, number>();
    for (const [i, g] of s.games.entries()) {
      if (!g || g.week !== weeks[i] || !validGame(state, s, g, state.clubId, people, current && g.week === state.week, refusals)) return false;
    }
    last = s.season;
    support = s.support;
  }
  return true;
}
