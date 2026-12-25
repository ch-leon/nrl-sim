// The short Roguelite run (Developer settings, rough and hidden). Nine matches, three
// lives, one stop between matches. Pure: state in, state out. The screens are in screen.ts.
//
// A run is played on a throwaway Roguelite career in the playtest namespace (devCareer.ts),
// so the squad, cards, tiredness and line-up are the game's own. Its calendar never moves:
// the run makes its own fixtures and only borrows the clubs. RunState is the rest of it.
import type { Fixture, GameState, RivalClub } from '../../core/state';
import type { LiveMatchData } from '../../core/events';
import type { CardDef } from '../../data/cards';
import { deckCards, deckVersion } from '../../data/rogueliteDeck';
import type { MatchResult, RosterStats, TeamSheet } from '../../sim/events';
import { boosterMatch } from '../../systems/matchBoosters';
import { cardOfferView, drawOffer, playPickCard, type CardFaceView } from '../../systems/cardWeek';
import { acceptLeagueEntry, previewLeagueEntry } from '../../systems/leagueEntry';
import { resolveLineup } from '../../systems/lineup';
import { applySheetBoosters, playerMatchSheet } from '../../systems/playerMatchSheet';
import { playerRivalContext, rivalSheet } from '../../systems/rivalRound';
import { applyMatchStats } from '../../systems/stats';
import { applyMatchXp } from '../../systems/training';
import { applyMatchWeeklyFatigue, weeklyFatigueOf } from '../../systems/weeklyFatigue';
import { makeRng } from '../../utils/rng';

/** Every number in the run. Guesses to play-test, set with scripts/short-run.ts. */
export const SHORT_RUN = {
  lives: 3,
  legs: ['The bush', 'The regions', 'The big smoke'],
  matchesPerLeg: 3,
  /** Average stat of each opponent's nine, match by match. */
  opponents: [29, 31, 33, 34, 36, 38, 39, 41, 43],
  /** Share of the rating gap a run match keeps. Every other match keeps RATING.spread (0.2). */
  ratingSpread: 0.4,
  openingCards: 5,
  cardNight: { show: 5, keep: 2 },
  trialists: 3,
  decrees: 3,
  /** Everyone gets this back between matches; ice baths add more. A start costs 30. */
  tirednessBack: 15,
  iceBaths: 30,
} as const;

export const RUN_MATCHES = SHORT_RUN.opponents.length;
export const isLegFinal = (stop: number): boolean => stop % SHORT_RUN.matchesPerLeg === SHORT_RUN.matchesPerLeg - 1;
export const isGrandFinal = (stop: number): boolean => stop === RUN_MATCHES - 1;
export const legOf = (stop: number): number => Math.floor(stop / SHORT_RUN.matchesPerLeg);

/** Cards about money, buildings and sponsors do nothing in a run. Neither do club staff who only work weeks or contracts. */
const NOT_IN_A_RUN: ReadonlySet<CardDef['kind']> = new Set(['blueprint', 'capBoost', 'sponsor', 'clubExpense', 'cash', 'decree']);
const IDLE_STAFF: ReadonlySet<string> = new Set(['welfareManager', 'assistantCoach']);
export const suitsRun = (def: CardDef): boolean => !NOT_IN_A_RUN.has(def.kind) && !IDLE_STAFF.has(def.id);

/** Decrees that save wages, speed up training or read the career's last league match: nothing to a run. */
const IDLE_DECREES: ReadonlySet<string> = new Set(['tightShip', 'youthFirst', 'freshLegs']);

export type Stop = 'cards' | 'trial' | 'ice';
/** `road`: ready to kick off. `opening`, `cards`, `trial` and `decree` have an offer waiting on the career. */
export type RunPhase = 'opening' | 'road' | 'stop' | 'cards' | 'trial' | 'decree' | 'over';

export interface RunResult { stop: number; clubId: string; us: number; them: number }
/** A match left part-way, so a reload or Save & exit picks it up where it was. */
export type RunMatch = Pick<LiveMatchData, 'calls' | 'plans' | 'controls' | 'scuffles' | 'playbackSpeed'> & { seed: number; tick: number };

export interface RunState {
  version: 1;
  seed: number;
  phase: RunPhase;
  /** The match to play next, 0 to 8. */
  stop: number;
  lives: number;
  opponents: string[];
  results: RunResult[];
  won?: boolean;
  match?: RunMatch;
  /** This device's runs so far, kept through Go again. */
  record: { runs: number; best: number; titles: number };
}

/** Fees and wages are off, but the cards' own rules still ask for both. The club is only rich while a card is being read or played. */
const rich = (state: GameState): GameState => ({ ...state, money: 50_000_000 });

/** No cash to spend on the club's own screens, and a deal costs next to nothing. */
function moneyOff(state: GameState): GameState {
  return {
    ...state, money: 0,
    squad: state.squad.map(p => p.deal && p.deal.salary !== 1 ? { ...p, deal: { ...p.deal, salary: 1 } } : p),
  };
}

/** Three clubs from each league, weakest league first, the strongest club of each leg last. */
function drawOpponents(state: GameState, seed: number): string[] {
  const rng = makeRng((seed ^ 0x2f0a51d7) >>> 0);
  const world = state.competitions!.world!;
  const byId = new Map(state.league.clubs.map(c => [c.id, c]));
  const leagues = [...world.divisions].sort((a, b) => a.rank - b.rank);
  return leagues.slice(0, SHORT_RUN.legs.length).flatMap(division => {
    const field = state.competitions!.instances.find(i => i.id === division.instanceId)!.entrantIds
      .filter(id => id !== state.clubId && byId.has(id));
    return rng.shuffle([...field]).slice(0, SHORT_RUN.matchesPerLeg)
      .sort((a, b) => byId.get(a)!.strength - byId.get(b)!.strength);
  });
}

/** A new run on a freshly prepared Roguelite career. */
export function newRun(career: GameState, seed: number, record: RunState['record'] = { runs: 0, best: 0, titles: 0 }): { state: GameState; run: RunState } {
  const opening = career.roguelite!.opening;
  let state: GameState = { ...career, roguelite: { ...career.roguelite!, opening: { ...opening, confirmed: true, remaining: [] } } };
  const local = [...state.competitions!.world!.divisions].sort((a, b) => a.rank - b.rank)[0]!;
  const quote = previewLeagueEntry(state, local.id);
  if (!quote.ok) throw new Error(quote.message);
  const entered = acceptLeagueEntry(state, quote.preview);
  if (!entered.ok) throw new Error(entered.message);
  state = entered.state;
  state = moneyOff({ ...state, settings: { ...state.settings, tutorialDone: true } });
  const run: RunState = { version: 1, seed, phase: 'opening', stop: 0, lives: SHORT_RUN.lives,
    opponents: drawOpponents(state, seed), results: [], record: { ...record, runs: record.runs + 1 } };
  return { state: offer(state, SHORT_RUN.openingCards, suitsRun), run };
}

// ── Cards ────────────────────────────────────────────────────────────────────

function withOffer(state: GameState, draw: ReturnType<typeof drawOffer>): GameState {
  const cw = state.cardWeek!;
  const grant = cw.grants + 1;
  return { ...state, cardWeek: { ...cw, rng: draw.rng, starterLeft: 0, owed: draw.offer ? 1 : 0, grants: grant, seenGrant: grant,
    offers: draw.offer ? [{ ...draw.offer, grant, seen: true }] : [] } };
}

function offer(state: GameState, size: number, allowed: (def: CardDef) => boolean): GameState {
  const exclude = deckCards(deckVersion(state), 'match').filter(def => !allowed(def)).map(def => def.id);
  return withOffer(state, drawOffer(rich(state), 'match', [], { size, exclude }));
}

function clearOffers(state: GameState): GameState {
  return { ...state, cardWeek: { ...state.cardWeek!, offers: [], owed: 0, starterLeft: 0 } };
}

/** The cards name the career's own next fixture, which a run never plays. */
function plainMatch(state: GameState): (text: string) => string {
  const label = boosterMatch(state)?.label;
  return text => !label ? text : (text.startsWith(label) ? `Your next match${text.slice(label.length)}` : text).split(label).join('your next match');
}

export function runOffer(state: GameState): CardFaceView[] {
  const plain = plainMatch(state);
  return cardOfferView(rich(state)).cards.map(face => ({
    ...face, price: 0,
    ...(face.detail ? { detail: plain(face.detail) } : {}),
    ...(face.targets ? { targets: face.targets.map(t => 'label' in t ? { ...t, label: plain(t.label) } : t) } : {}),
  }));
}

/** How many more cards the coach may take from what is on show. */
export function keepsLeft(state: GameState, run: RunState): number {
  const shown = state.cardWeek!.offers[0];
  if (!shown) return 0;
  if (run.phase === 'opening') return shown.cards.length;
  const keep = run.phase === 'cards' ? SHORT_RUN.cardNight.keep : 1;
  return Math.min(shown.cards.length, keep - shown.keptCardIds.length);
}

export type RunStep = { state: GameState; run: RunState; news?: string };

const nextPhase = (run: RunState): RunPhase => run.phase === 'decree' ? 'stop' : 'road';

/** Take a card. It works straight away: a run has no hand to manage. */
export function takeRunCard(state: GameState, run: RunState, index: number, targetId?: string): RunStep | string {
  const left = keepsLeft(state, run);
  if (!left) return 'No pick is waiting.';
  // A second Decree takes over from the first.
  const cw = state.cardWeek!;
  const ready = run.phase === 'decree' && cw.decree
    ? { ...state, cardWeek: { ...cw, decree: null, active: cw.active.filter(card => card.kind !== 'decree') } } : state;
  const shown = ready.cardWeek!.offers[0]!;
  const taken = playPickCard(rich(ready), index, targetId, shown.grant);
  if (typeof taken === 'string') return taken;
  let next = moneyOff(taken.state);
  const told = taken.news[0]?.text.replace(/, (?:no signing fee|appointment fee waived)\.$/, '.').replace(/ at \$[\d,]+\/week/, '')
    .replace(' for the rest of the season', ' for the rest of the run');
  const news = told && plainMatch(ready)(told);
  const step = news ? { news } : {};
  if (left <= 1) return { state: clearOffers(next), run: { ...run, phase: nextPhase(run) }, ...step };
  // The opening keeps all five, more than a match pick allows, so put the others back on show each time.
  const cards = shown.cards.filter((_, i) => i !== index);
  next = { ...next, cardWeek: { ...next.cardWeek!, owed: 1,
    offers: [{ ...shown, cards, keptCardIds: run.phase === 'opening' ? [] : [...shown.keptCardIds, shown.cards[index]!.cardId] }] } };
  return { state: next, run, ...step };
}

/** Leave whatever is still on show. */
export function leaveCards(state: GameState, run: RunState): RunStep {
  return { state: clearOffers(state), run: { ...run, phase: nextPhase(run) } };
}

/** A leg final won: three Decrees on show. Dealt once the coach is back from the match. */
export function dealDecree(state: GameState, run: RunState): RunStep {
  if (run.phase !== 'decree' || state.cardWeek!.offers.length) return { state, run };
  // Every Decree this club could use, less the idle ones, then the first three.
  const { offer: all, rng } = drawOffer(state, 'decree', [], { size: Infinity });
  const cards = all?.cards.filter(card => !IDLE_DECREES.has(card.cardId)).slice(0, SHORT_RUN.decrees) ?? [];
  const next = withOffer(state, { rng, offer: all && cards.length ? { ...all, cards } : null });
  return { state: next, run: next.cardWeek!.offers.length ? run : { ...run, phase: 'stop' } };
}

export function chooseStop(state: GameState, run: RunState, stop: Stop): RunStep {
  if (run.phase !== 'stop') return { state, run };
  if (stop === 'ice') return { state: rest(state, SHORT_RUN.iceBaths), run: { ...run, phase: 'road' } };
  const next = stop === 'cards' ? offer(state, SHORT_RUN.cardNight.show, suitsRun)
    // Better men than card night's: no Commons.
    : offer(state, SHORT_RUN.trialists, def => def.kind === 'player' && def.tier !== 'common');
  return { state: next, run: { ...run, phase: next.cardWeek!.offers.length ? stop : 'road' } };
}

// ── Matches ──────────────────────────────────────────────────────────────────

function rest(state: GameState, points: number): GameState {
  const cw = state.cardWeek!;
  const weeklyFatigue = Object.fromEntries(Object.entries(cw.weeklyFatigue).map(([id, tired]) => [id, Math.max(0, tired - points)]));
  return { ...state, cardWeek: { ...cw, weeklyFatigue } };
}

/** Average tiredness of the nine who would start now. */
export function startersTired(state: GameState): number {
  const nine = resolveLineup(state.lineup, state.squad).starters.flatMap(p => p ? [weeklyFatigueOf(state, p.id)] : []);
  return nine.length ? Math.round(nine.reduce((a, b) => a + b, 0) / nine.length) : 0;
}

const STATS: readonly (keyof RosterStats)[] = ['speed', 'strength', 'stamina', 'handling', 'kicking', 'footyIQ'];

/** Average stat of a side's nine: what the match's rating gap is measured on. */
export function sheetRating(sheet: TeamSheet): number {
  const nine = (sheet.roster ?? []).flatMap(p => p.stats ? [p.stats] : []);
  return nine.reduce((total, stats) => total + STATS.reduce((a, key) => a + stats[key], 0) / STATS.length, 0) / Math.max(1, nine.length);
}

/** The club as it is, moved up or down together to the strength this match calls for. */
function atRating(sheet: TeamSheet, target: number): TeamSheet {
  const by = target - sheetRating(sheet);
  const shift = <T extends { stats?: RosterStats }>(p: T): T => p.stats
    ? { ...p, stats: Object.fromEntries(STATS.map(key => [key, Math.max(1, Math.min(100, p.stats![key] + by))])) as unknown as RosterStats } : p;
  const line = (value: number): number => Math.max(1, Math.min(100, Math.round(value + by)));
  return { ...sheet, attack: line(sheet.attack), defense: line(sheet.defense), kicking: line(sheet.kicking), fitness: line(sheet.fitness),
    ...(sheet.roster ? { roster: sheet.roster.map(shift) } : {}), ...(sheet.bench ? { bench: sheet.bench.map(shift) } : {}) };
}

export interface RunKickoff { fixture: Fixture; home: TeamSheet; away: TeamSheet; live: LiveMatchData }

export const opponentOf = (state: GameState, run: RunState, stop = run.stop): RivalClub =>
  state.league.clubs.find(c => c.id === run.opponents[stop])!;

/** This match: its fixture, both sheets and the options the Match scene plays it on. */
export function runKickoff(state: GameState, run: RunState): RunKickoff | string {
  const rival = opponentOf(state, run);
  // Home and away in turn; the grand final is away to the big club.
  const atHome = run.stop % 2 === 0 && !isGrandFinal(run.stop);
  const fixture: Fixture = { round: run.stop + 1, homeId: atHome ? state.clubId : rival.id, awayId: atHome ? rival.id : state.clubId };
  const picked = resolveLineup(state.lineup, state.squad);
  if (!picked.starters.some(Boolean)) return 'Nobody is fit to play.';
  const none: ReadonlySet<string> = new Set();
  const own = playerMatchSheet(state, picked, none, fixture);
  const other = atRating(rivalSheet(rival, { ...playerRivalContext(state, own.roster ?? []), setPlays: false }), SHORT_RUN.opponents[run.stop]!);
  applySheetBoosters(own, state, fixture, picked);
  const mine = atHome ? 'home' as const : 'away' as const;
  const theirs = atHome ? 'away' as const : 'home' as const;
  const saved = run.match;
  // A replayed grand final is a new match, so the results so far are part of the seed.
  const seed = saved?.seed ?? makeRng((run.seed + 7919 * (run.results.length + 1)) >>> 0).int(1, 2 ** 31);
  return {
    fixture, home: atHome ? own : other, away: atHome ? other : own,
    live: {
      seed, weather: 'clear', goldenPoint: true, ratingSpread: SHORT_RUN.ratingSpread,
      ...(isGrandFinal(run.stop) ? { knockout: true } : {}),
      calls: [...saved?.calls ?? []], plans: [...saved?.plans ?? []],
      ...(saved?.controls?.length ? { controls: [...saved.controls] } : {}),
      scuffles: saved?.scuffles ?? { mode: 'occasional' },
      ...(saved?.tick ? { resumeAt: saved.tick } : {}),
      ...(saved?.playbackSpeed !== undefined ? { playbackSpeed: saved.playbackSpeed } : {}),
      planSide: mine, coachSide: mine, breakRuleSides: [theirs], aiRival: { side: theirs, difficulty: 'normal' },
    },
  };
}

/** Full time: XP, tiredness and injuries on the squad, then the run moves on. */
export function finishRunMatch(state: GameState, run: RunState, match: Pick<RunKickoff, 'fixture' | 'home' | 'away'>, result: MatchResult): RunStep {
  const { fixture, home, away } = match;
  const atHome = fixture.homeId === state.clubId;
  const own = atHome ? home : away;
  const started = (own.roster ?? []).flatMap(p => p.id ? [p.id] : []);
  const used = new Set(result.benchPlayed);
  const bench = (own.bench ?? []).flatMap(p => p.id && used.has(p.id) ? [p.id] : []);
  const hurt = new Map(result.injuries.flatMap(i => i.teamId === state.clubId && i.playerId ? [[i.playerId, i.weeks] as const] : []));
  const squad = applyMatchXp(applyMatchStats(state.squad, result.events, own, state.season), own, result,
    fixture.homeId, fixture.awayId, [], state.training.focus, false, atHome ? away : home)
    // One match in a run stands for a week out.
    .map(p => ({ ...p, injuredWeeks: Math.max(Math.max(0, p.injuredWeeks - 1), hurt.get(p.id) ?? 0) }));
  const tired = applyMatchWeeklyFatigue({ ...state, squad }, true, started, bench, own.rogueliteCards?.preparation);
  const { preparation: _prep, matchBoosters: _boosts, ...cardWeek } = tired.cardWeek!;
  const next = rest({ ...tired, cardWeek }, SHORT_RUN.tirednessBack);

  const [us, them] = atHome ? [result.homeScore, result.awayScore] : [result.awayScore, result.homeScore];
  const won = us > them;
  // A draw costs nothing and moves on, except that only a win takes the grand final.
  const lives = us < them ? run.lives - 1 : run.lives;
  const { match: _match, ...rest_ } = run;
  const results = [...run.results, { stop: run.stop, clubId: run.opponents[run.stop]!, us, them }];
  const last = isGrandFinal(run.stop);
  const over = lives <= 0 || (last && won);
  const stop = over || last ? run.stop : run.stop + 1;
  const wins = results.filter(r => r.us > r.them).length;
  let after: RunState = { ...rest_, results, lives, stop, phase: over ? 'over' : 'stop' };
  if (over) after = { ...after, won: last && won,
    record: { ...run.record, best: Math.max(run.record.best, wins), titles: run.record.titles + Number(last && won) } };
  else if (won && isLegFinal(run.stop)) after = { ...after, phase: 'decree' };
  return { state: next, run: after };
}
