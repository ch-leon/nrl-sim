// A Big Three club bids for one of your stars (#1872): when it comes, the three answers,
// and what he does at the season's end. One real AU career is played into its second
// season once; each test starts from it.
import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { STAR_BID } from '../../src/config';
import { bigThreeOf } from '../../src/content/career/bigThree';
import { bus } from '../../src/core/events';
import { __setStorage, importSave } from '../../src/core/save';
import { getState, loadState, setState, type GameState, type PendingEvent, type Player } from '../../src/core/state';
import { setCareerNamespace } from '../../src/core/storage/local';
import { signingFeeQuote } from '../../src/data/financeRules';
import { STAR_BID_CARD } from '../../src/data/events';
import { overallRating } from '../../src/data/player';
import { commitment, expiringPlayers, publishedCap, salaryDemand } from '../../src/systems/cap';
import { renewalRefusal, renewEarly } from '../../src/systems/contracts';
import { chooseEvent, eventsTick } from '../../src/systems/events';
import { confirmLeagueEntry } from '../../src/systems/leagueEntryCommit';
import { previewLeagueEntry } from '../../src/systems/leagueEntry';
import { validatePlayerPopulation } from '../../src/systems/playerCareer';
import { settledMoments } from '../../src/systems/rewardMoments';
import { answerBid, bidRenewalRefusal, starBidDue, strongYear, walkChance } from '../../src/systems/starBid';
import { decisionViews } from '../../src/ui/decisions';
import { makeRng } from '../../src/utils/rng';
import { leagueCareer, playSlot } from '../helpers/clubLoopCareer';

const phase = () => getState().competitions!.leagueCareer!.phase;
const seasonOver = () => { while (phase() === 'active') playSlot(); };
function nextSeason(): void {
  const preview = previewLeagueEntry(getState(), getState().competitions!.world!.divisions[0]!.id);
  if (!preview.ok) throw Error(preview.message);
  const entered = confirmLeagueEntry(preview.preview);
  if (!entered.ok) throw Error(entered.message);
}
const bidIn = (s: GameState): PendingEvent | undefined => s.eventDeck.pending.find(e => e.cardId === STAR_BID_CARD.id);
const rivalOf = (s: GameState, id: string) => s.league.clubs.find(c => c.id === id)!;
const rich = (s: GameState): GameState => ({ ...s, money: 900_000 });

/** The same club with last season's top-league title on its record. */
const champions = (s: GameState): GameState => ({ ...s, history: s.history.map(h => ({ ...h, ladderPosition: 1, premiership: true,
  league: { ...h.league!, leagueId: s.competitions!.world!.divisions.slice(-1)[0]!.id } })) });

/** Season 2, halfway: the club won the top league last year and its best men are on their last season. */
let ready: GameState;
let bid: PendingEvent;
let him: Player;
beforeAll(async () => {
  const bytes = new Map<string, string>();
  setCareerNamespace(null);
  __setStorage({ getItem: k => bytes.get(k) ?? null, setItem: (k, v) => { bytes.set(k, v); }, removeItem: k => { bytes.delete(k); } });
  await leagueCareer(7);
  seasonOver();
  loadState(rich(getState()));
  for (const p of expiringPlayers(getState().squad, 2)) renewEarly(getState(), p.id);
  nextSeason();
  // A local club's best is no star to the Big Three, so give this one a real one.
  const star = [...getState().squad].filter(p => p.age <= STAR_BID.MAX_AGE && !p.junior).sort((a, b) => overallRating(b) - overallRating(a))[0]!;
  const lift = (n: number): number => Math.max(n, 88);
  setState({ squad: getState().squad.map(p => p.id !== star.id ? p : { ...p, injuredWeeks: 0,
    stats: Object.fromEntries(Object.entries(p.stats).map(([k, v]) => [k, lift(v)])) as unknown as Player['stats'],
    ceilings: Object.fromEntries(Object.entries({ ...p.stats, ...p.ceilings }).map(([k, v]) => [k, lift(v)])) as unknown as Player['ceilings'] }) });
  // The Big Three open on little cash and save up over the seasons.
  const giants = bigThreeOf(getState().competitions!.world);
  setState({ league: { ...getState().league, clubs: getState().league.clubs.map(c => giants.has(c.id) ? { ...c, cash: 400_000 } : c) } });
  // The deck is shown a title year; the career itself keeps the season it really had, which its saves check.
  while (!bidIn(getState()) && getState().week < 23) {
    playSlot();
    const { eventDeck } = eventsTick(champions(getState())).state;
    if (bidIn({ ...getState(), eventDeck })) setState({ eventDeck });
  }
  ready = getState();
  bid = bidIn(ready)!;
  him = ready.squad.find(p => p.id === bid.subjectId)!;
}, 60_000);
beforeEach(() => { loadState(structuredClone(ready)); });

/** The same week with his mind already made up, by moving the odds saved with the bid. */
function certain(chance: 0 | 1): void {
  setState({ eventDeck: { ...getState().eventDeck, pending: [{ ...bid, vars: { ...bid.vars, chance: String(chance) } }] } });
}

describe('when a bid comes', () => {
  it('is one Big Three club after one of the best five, past halfway, once', () => {
    expect(bid).toBeDefined();
    expect(bigThreeOf(ready.competitions!.world).has(bid.rivalId!)).toBe(true);
    expect(bid.week).toBeGreaterThan(Math.floor(ready.competitions!.calendar!.slots.length / 2));
    const best = [...ready.squad].sort((a, b) => overallRating(b) - overallRating(a)).slice(0, STAR_BID.BEST);
    expect(best.map(p => p.id)).toContain(him.id);
    expect(bid.fee).toBeGreaterThan(salaryDemand(him) * 1.5);
    expect(ready.eventDeck.drawnSeason![STAR_BID_CARD.id]).toBe(2);
    expect(starBidDue({ ...champions(ready), eventDeck: { ...ready.eventDeck, pending: [] } })).toBeNull();
  });

  const fresh = (change: Partial<GameState> = {}): GameState => {
    const { drawnSeason: _drawn, ...eventDeck } = ready.eventDeck;
    return { ...champions(ready), eventDeck: { ...eventDeck, pending: [] }, ...change };
  };
  it('needs a strong year in the top league', () => {
    expect(starBidDue(fresh())).toMatchObject({ subjectId: him.id, rivalId: bid.rivalId });
    const past = (over: Partial<GameState['history'][number]>) => champions(ready).history.map(h => ({ ...h, premiership: false, ladderPosition: 5,
      league: { ...h.league!, final: { ...h.league!.final!, homeId: 'one', awayId: 'other' } }, ...over }));
    expect(strongYear(fresh({ history: past({}) }))).toBe(false);
    expect(starBidDue(fresh({ history: past({}) }))).toBeNull();
    expect(strongYear(fresh({ history: past({ ladderPosition: 2 }) }))).toBe(true);
    const lower = champions(ready).history.map(h => ({ ...h, league: { ...h.league!, leagueId: ready.competitions!.world!.divisions[0]!.id } }));
    expect(strongYear(fresh({ history: lower }))).toBe(false);
  });
  it('leaves a player on a longer deal alone', () => {
    const longer = ready.squad.map(p => ({ ...p, deal: { ...p.deal!, endSeason: 3 } }));
    expect(starBidDue(fresh({ squad: longer }))).toBeNull();
  });
  it('needs a club that can pay', () => {
    const broke = { ...ready.league, clubs: ready.league.clubs.map(c => ({ ...c, cash: 1_000 })) };
    expect(starBidDue(fresh({ league: broke }))).toBeNull();
  });
  it('is the same bid however often the week is replayed', () => {
    expect(starBidDue(fresh())).toEqual(starBidDue(structuredClone(fresh())));
  });
});

describe('the card', () => {
  it('shows all three answers with their cost first', () => {
    const view = decisionViews(getState()).find(v => v.id === bid.id)!;
    expect(view.text).not.toMatch(/[{}]/);
    expect(view.choices[0]!.price).toEqual({ kind: 'gain', amount: bid.fee });
    expect(view.choices[1]).toMatchObject({ price: { kind: 'noUpfront' }, sure: expect.stringContaining('to the end of season 4') });
    expect(view.choices[2]!.risks[0]).toMatch(/^\d+% risk/);
    expect(view.choices[2]!.isDefault).toBe(true);
    expect(view.choices.every(c => !c.problem)).toBe(true);
  });
  it('holds his renewal until it is answered', () => {
    expect(bidRenewalRefusal(getState(), him.id)?.reason).toBe('bid-open');
    expect(renewalRefusal(getState(), him)?.reason).toBe('bid-open');
  });
});

describe('sell', () => {
  it('moves him today, pays the fee once and books it', () => {
    const before = getState();
    const moves: { delta: number; reason: string }[] = [];
    const off = bus.on('money:changed', m => moves.push(m));
    expect(chooseEvent(bid.id, 0)).toBe(true);
    off();
    const s = getState();
    expect(s.squad.some(p => p.id === him.id)).toBe(false);
    expect(rivalOf(s, bid.rivalId!).squad!.some(p => p.id === him.id)).toBe(true);
    expect(s.money).toBe(before.money + bid.fee!);
    expect(moves).toEqual([expect.objectContaining({ delta: bid.fee, reason: `sell:${him.id}` })]);
    expect(validatePlayerPopulation(s)).toBeNull();
    const buyer = rivalOf(s, bid.rivalId!);
    expect(commitment(buyer.squad!, 2)).toBeLessThanOrEqual(publishedCap(buyer.capAccount!));
    expect(buyer.cash).toBeGreaterThanOrEqual(0);
    expect(chooseEvent(bid.id, 0)).toBe(false);
  });
});

describe('match', () => {
  it('signs him for two more seasons at the higher pay with no fee today', () => {
    const before = getState();
    expect(chooseEvent(bid.id, 1)).toBe(true);
    const kept = getState().squad.find(p => p.id === him.id)!;
    expect(kept.deal!.renewal).toEqual({ salary: Number(bid.vars!.salary), startSeason: 3, endSeason: 4 });
    expect(kept.deal!.salary).toBe(him.deal!.salary);
    expect(getState().money).toBe(before.money);
  });
  it('is refused, and the bid kept, when the cap has no room', () => {
    const other = getState().squad.find(p => p.id !== him.id)!;
    setState({ squad: getState().squad.map(p => p.id !== other.id ? p
      : { ...p, deal: { ...p.deal!, renewal: { salary: publishedCap(getState().capAccount) - 1_000, startSeason: 3, endSeason: 3 } } }) });
    const view = decisionViews(getState()).find(v => v.id === bid.id)!;
    expect(view.choices[1]!.problem).toContain('Not enough cap room');
    expect(chooseEvent(bid.id, 1)).toBe(false);
    expect(bidIn(getState())).toBeDefined();
  });
});

describe('say no', () => {
  it('keeps him this season, says nothing yet and holds his renewal', () => {
    expect(chooseEvent(bid.id, 2)).toBe(true);
    const s = getState();
    expect(s.squad.some(p => p.id === him.id)).toBe(true);
    expect(s.eventDeck.refusedBid).toMatchObject({ season: 2, playerId: him.id, clubId: bid.rivalId });
    expect(renewalRefusal(s, him)?.reason).toBe('bid-refused');
    expect(settledMoments(ready, s).some(m => m.id.startsWith('bid:'))).toBe(false);
  });
  it('is what happens when nobody answers', () => {
    const due = { ...getState(), eventDeck: { ...getState().eventDeck, pending: [{ ...bid, expiresAt: 0 }] } };
    const tick = eventsTick(due);
    expect(tick.state.eventDeck.refusedBid?.playerId).toBe(him.id);
    expect(tick.state.squad.some(p => p.id === him.id)).toBe(true);
  });
  it('gives the same answer after a reload, at the odds on the card', () => {
    const answers = [0, 1].map(() => {
      loadState(structuredClone(ready));
      chooseEvent(bid.id, 2);
      return getState().eventDeck.refusedBid;
    });
    expect(answers[0]).toEqual(answers[1]);
    expect(JSON.parse(JSON.stringify(getState())).eventDeck.refusedBid).toEqual(answers[0]);
    let gone = 0;
    for (let seed = 0; seed < 2_000; seed++) {
      const r = answerBid(ready, 'refuseBid', bid, makeRng(seed * 7_919));
      if (r.ok && r.state.eventDeck.refusedBid!.leaves) gone++;
    }
    expect(gone / 2_000).toBeCloseTo(Number(bid.vars!.chance), 1);
  });
  it('is likelier to cost you an unhappy player', () => {
    expect(walkChance(ready, { ...him, morale: 10 })).toBeGreaterThan(walkChance(ready, { ...him, morale: 95 }));
  });
});

describe('the season\'s end', () => {
  it('sees a player who goes off to the club that bid, and says why', () => {
    certain(1);
    chooseEvent(bid.id, 2);
    const said: string[] = [];
    const off = bus.on('ui:notify', n => said.push(n.text));
    let before = getState();
    while (phase() === 'active') { before = getState(); playSlot(); }
    const closed = getState();
    expect(said.some(t => t.startsWith(`${him.name} is off to `))).toBe(true);
    expect(settledMoments(before, closed).find(m => m.id === `bid:2:${him.id}`)).toMatchObject({ outcome: 'missed' });
    loadState(rich(closed));
    expect(renewalRefusal(getState(), closed.squad.find(p => p.id === him.id)!)?.reason).toBe('signed-elsewhere');
    expect(renewEarly(getState(), him.id).ok).toBe(false);
    for (const p of expiringPlayers(getState().squad, 3)) if (p.id !== him.id) renewEarly(getState(), p.id);
    nextSeason();
    off();
    const s = getState();
    expect(s.squad.some(p => p.id === him.id)).toBe(false);
    expect(s.freeAgents.some(p => p.id === him.id)).toBe(false);
    const club = s.league.clubs.find(c => c.squad?.some(p => p.id === him.id))!;
    expect(bigThreeOf(s.competitions!.world).has(club.id)).toBe(true);
    const spells = club.squad!.find(p => p.id === him.id)!.clubHistory!.spells;
    expect(spells.slice(-2)[0]).toMatchObject({ clubId: s.clubId, departure: 'expiry' });
    expect(spells.slice(-1)[0]).toMatchObject({ clubId: club.id, arrival: 'signing' });
    expect(club.squad!.find(p => p.id === him.id)!.deal!.startSeason).toBe(3);
    expect(signingFeeQuote(club.squad!.find(p => p.id === him.id)!.deal!.salary, false)).toBeGreaterThan(0);
    expect(s.eventDeck.refusedBid).toBeUndefined();
    expect(said.some(t => t.startsWith(`${him.name} has joined `))).toBe(true);
    expect(said.some(t => t.includes(`${him.name} is unsigned`))).toBe(false);
    expect(validatePlayerPopulation(s)).toBeNull();
  }, 60_000);
  it('lets you keep a player who knocks them back', () => {
    certain(0);
    chooseEvent(bid.id, 2);
    seasonOver();
    loadState(rich(getState()));
    expect(bidRenewalRefusal(getState(), him.id)).toBeNull();
    expect(renewEarly(getState(), him.id).ok).toBe(true);
    nextSeason();
    expect(getState().squad.some(p => p.id === him.id)).toBe(true);
    expect(getState().eventDeck.refusedBid).toBeUndefined();
  }, 60_000);
});

describe('the save', () => {
  it('refuses a broken record of the answer', () => {
    chooseEvent(bid.id, 2);
    const s = getState();
    const broken = importSave(JSON.stringify({ ...s, eventDeck: { ...s.eventDeck, refusedBid: { season: 2 } } }));
    expect(broken.ok).toBe(false);
    expect(broken.ok ? '' : broken.reason).toBe('corrupt');
  });
});
