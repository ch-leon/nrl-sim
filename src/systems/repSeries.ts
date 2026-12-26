import type { GameState, Player } from '../core/state';
import { supportedCampCalendar } from '../data/playerAssignments';
import {
  REP_RULES, REP_SIDES, type RepBooking, type RepGame, type RepLine, type RepPick,
  type RepReceipt, type RepSeries, type RepSide,
} from '../data/repFooty';
import type { MatchResult } from '../sim/events';
import { applyAssignmentAward } from './assignmentTraining';
import { creditPlayerPrize } from './competitionRewards';
import { foldEvents } from './matchEventStats';
import { injuryClearsByKickoff } from './kickoffFitness';
import { matchIncomeTier } from './matchIncomeTier';
import { playMatchJob, type MatchJob } from './matchJobs';
import { clampMorale } from './morale';
import { coachedTeams, repJob } from './repCoach';
import { currentRepGame, currentRepSeries } from './repDuty';
import { repDeparture, repFitSquad, repMatchJob, selectRepTeams } from './repFooty';
import { refusalCost, repPayment } from './repHonours';
import { ownLeague } from './sponsorFixture';
import { levelPointSpendMode, spendsPointsMyself } from './training';

/** Annual entry is the sole caller. Nothing is inferred on load or on a settings change. */
export function openRepSeries(state: GameState): GameState {
  const c = state.competitions;
  if (state.week !== 1 || state.season < 2 || (state.pack ?? 'au') !== 'au' || state.roguelite || state.cardWeek
    || c?.leagueCareer?.phase !== 'active' || !supportedCampCalendar(c, 'au') || currentRepSeries(state)) return state;
  const clubs = ownLeague(state)?.entrantIds;
  if (clubs?.length !== 8) return state;
  const previous = c.repFooty ?? [];
  const support = previous[previous.length - 1]?.support;
  const job = repJob(state, state.season);
  const series: RepSeries = {
    season: state.season, hashVersion: REP_RULES.hashVersion, clubs: [...clubs], tier: matchIncomeTier(state),
    ...(support ? { support } : {}), ...(job ? { job } : {}), games: [],
  };
  return { ...state, competitions: { ...c, repFooty: [...previous, series] } };
}

export function recordRepGame(state: GameState, game: RepGame, support?: RepSide): GameState {
  const c = state.competitions!;
  const current = currentRepSeries(state)!;
  const games = [...current.games.filter(g => g.week !== game.week), game];
  const series = { ...current, ...(support ? { support } : {}), games };
  return { ...state, competitions: { ...c, repFooty: [...c.repFooty!.slice(0, -1), series] } };
}

/** Freeze both lists exactly once, on entry into the week. */
export function callForReps(state: GameState): GameState {
  const series = currentRepSeries(state);
  if (!series || !REP_RULES.weeks.some(w => w === state.week) || currentRepGame(state)) return state;
  const named = selectRepTeams(state);
  const week = state.week;
  if (!named) return recordRepGame(state, { week, status: 'cancelled' });
  return series.job || named.some(p => p.clubId === state.clubId)
    ? recordRepGame(state, { week, status: 'called', named })
    : recordRepGame(state, { week, status: 'confirmed', named, travellers: named, withdrawn: [] });
}

function booking(state: GameState, named: RepPick[], travellers: RepPick[], keep?: string, prior?: RepBooking, watching = false): RepBooking {
  const away = new Set(travellers.map(p => p.playerId));
  const withdrawn = named.map(p => p.playerId).filter(id => id !== keep && !away.has(id));
  const cover = [...prior?.cover ?? []];
  const refused = watching && keep && findRefused(state, keep);
  const keptInjury = refused && !injuryClearsByKickoff(refused, state) ? refused.injuredWeeks : undefined;
  if (currentRepSeries(state)?.job || watching) {
    const held = named.filter(p => p.clubId === state.clubId && withdrawn.includes(p.playerId)
      && !cover.some(snapshot => snapshot.held.includes(p.playerId))).map(p => p.playerId);
    if (held.length || watching && keep) {
      const fit = repFitSquad(state).map(p => p.id);
      // Keep injuries separate from bans and voluntary assignments. A
      // player kept home may have left the club after answering.
      const injured = watching && keep
        ? state.squad.filter(p => !injuryClearsByKickoff(p, state)).map(p => p.id) : undefined;
      if (injured && keep && keptInjury && !injured.includes(keep)) injured.push(keep);
      const unavailable = state.squad.map(p => p.id).filter(id => !fit.includes(id) && !injured?.includes(id));
      const released = travellers.filter(p => p.clubId === state.clubId).map(p => p.playerId);
      cover.push({ held, fit, unavailable, ...(injured ? { injured } : {}), released });
    }
  }
  return { status: 'confirmed', week: state.week, named, travellers, withdrawn,
    ...(keptInjury ? { keptInjury } : {}),
    ...(cover.length ? { cover } : {}), ...(keep ? { keep } : {}) };
}

export interface RepAnswer {
  season: number;
  week: number;
  support: RepSide;
  keep?: string;
  selection?: string[];
}

export type RepDecision = { ok: true; state: GameState } | { ok: false; message: string };

/** Preview and final confirmation use the same rule. A second name cannot fit the answer. */
export function answerRepCall(state: GameState, answer: RepAnswer): RepDecision {
  const series = currentRepSeries(state);
  const game = currentRepGame(state);
  if (!series || game?.status !== 'called' || answer.season !== state.season || answer.week !== state.week)
    return { ok: false, message: 'That call has closed.' };
  if (!REP_SIDES.includes(answer.support) || series.support && series.support !== answer.support)
    return { ok: false, message: 'Pick your side for the Hotplate.' };
  const { keep, week } = answer;
  if (Object.keys(answer).some(key => !['season', 'week', 'support', 'keep', 'selection'].includes(key))
    || keep !== undefined && !game.named.some(p => p.clubId === state.clubId && p.playerId === keep))
    return { ok: false, message: 'You can keep one of your named players home.' };
  let travellers = repDeparture(state, game.named, keep);
  if (answer.selection !== undefined) {
    if (!series.job || !travellers) return { ok: false, message: 'That team is for the selectors to name.' };
    const chosen = coachedTeams(state, answer.support, travellers, answer.selection, keep);
    if (!chosen.ok) return chosen;
    travellers = chosen.picks;
  }
  const next: RepGame = travellers
    ? booking(state, game.named, travellers, keep)
    : { week, status: 'cancelled' };
  return { ok: true, state: recordRepGame(state, next, answer.support) };
}

function findRefused(state: GameState, keep: string) {
  return [...state.squad, ...state.freeAgents, ...state.league.clubs.flatMap(c => c.squad ?? [])].find(p => p.id === keep);
}

/** Map the rep IDs back to the clubs before any weekly recovery or development. */
export function repResult(state: GameState, booking: RepBooking, job: MatchJob, result: MatchResult): RepReceipt {
  const series = currentRepSeries(state)!;
  const sheets = { bush: job.home, beach: job.away };
  const stats = { bush: foldEvents(result.events, job.home), beach: foldEvents(result.events, job.away) };
  const played = new Set([...(job.home.roster ?? []), ...(job.away.roster ?? [])].map(p => p.id));
  for (const id of result.benchPlayed ?? []) played.add(id);
  const players: RepLine[] = booking.travellers.map(p => {
    const sheet = sheets[p.side];
    const entry = [...sheet.roster ?? [], ...sheet.bench ?? []].find(q => q.id === p.playerId)!;
    const tally = stats[p.side].get(p.playerId);
    const injury = result.injuries.reduce((weeks, hit) => hit.playerId === p.playerId && hit.teamId === p.side
      ? Math.max(weeks, hit.weeks) : weeks, 0);
    return { ...p, name: entry.name, played: played.has(p.playerId), tries: tally?.tries ?? 0,
      tackles: tally?.tackles ?? 0, injury };
  });
  const keep = booking.keep;
  const refused = keep && findRefused(state, keep);
  const payment = players.filter(p => p.clubId === state.clubId).length * repPayment(series.tier);
  return {
    week: state.week, status: 'played', bush: result.homeScore, beach: result.awayScore, players, payment,
    ...(refused && (booking.live ? !booking.keptInjury : injuryClearsByKickoff(refused, state)) ? { refusal: { playerId: refused.id, name: refused.name, cost: refusalCost(series, refused.id) } } : {}),
  };
}

export interface RepTrip { state: GameState; result?: RepReceipt }

/** The last eligibility check happens once, just before either kind of kick-off. */
export function prepareRepDeparture(state: GameState, watching = false): GameState {
  const game = currentRepGame(state);
  if (game?.status !== 'confirmed' || game.live || game.pending) return state;
  const travellers = currentRepSeries(state)!.job
    ? repDeparture(state, game.travellers, undefined, game.keep)
    : repDeparture(state, game.named, game.keep);
  if (!travellers) return recordRepGame(state, { week: game.week, status: 'cancelled' });
  return recordRepGame(state, booking(state, game.named, travellers, game.keep, game, watching));
}

/** Held by the League interval. A watched score belongs to this same settlement. */
export function departForReps(source: GameState): RepTrip {
  const state = prepareRepDeparture(source);
  const booked = currentRepGame(state);
  if (booked?.status !== 'confirmed' || booked.live) return { state };
  if (booked.pending) return { state, result: booked.pending };
  const job = repMatchJob(state, booked.travellers);
  return { state, result: repResult(state, booked, job, playMatchJob(job)) };
}

/** After club training, recovery and mission facts, on the detached settlement candidate. */
export function settleReps(state: GameState, result: RepReceipt): GameState {
  const game = currentRepGame(state);
  if (game?.status !== 'confirmed' || result.week !== game.week) return state;
  const players = result.players.map(p => ({ ...p }));
  const travellers = new Map(players.map(p => [p.playerId, p]));
  if (game.travellers.length !== players.length || game.travellers.some(p => travellers.get(p.playerId)?.clubId !== p.clubId))
    throw new Error('The rep match does not match this week’s travellers.');
  const updated = (p: Player, clubId?: string) => {
    if (result.refusal?.playerId === p.id) return { ...p, morale: clampMorale(p.morale - result.refusal.cost) };
    const line = travellers.get(p.id);
    if (!line) return p;
    if (line.clubId !== clubId) throw new Error('A representative changed clubs on the trip.');
    travellers.delete(p.id);
    if (line.clubId === state.clubId) {
      const award = applyAssignmentAward(p, REP_RULES.baseXp, {
        clubFocus: state.training.focus, mode: levelPointSpendMode(spendsPointsMyself(state)),
      });
      line.xp = award.receipt.effectiveXp;
      p = award.player;
    }
    return { ...p, morale: clampMorale(p.morale + REP_RULES.morale), injuredWeeks: Math.max(p.injuredWeeks, line.injury) };
  };
  const involved = new Set(players.map(p => p.clubId));
  const refused = result.refusal?.playerId;
  const squad = state.squad.map(p => updated(p, state.clubId));
  const clubs = state.league.clubs.map(c => c.squad && (involved.has(c.id) || refused && c.squad.some(p => p.id === refused))
    ? { ...c, squad: c.squad.map(p => updated(p, c.id)) } : c);
  const freeAgents = refused ? state.freeAgents.map(p => updated(p)) : state.freeAgents;
  if (travellers.size) throw new Error('A returning representative is missing.');
  const paid = result.payment ? creditPlayerPrize(state, state.season, result.payment) : state;
  return recordRepGame({ ...paid, squad, freeAgents, league: { ...paid.league, clubs } }, { ...result, players });
}
