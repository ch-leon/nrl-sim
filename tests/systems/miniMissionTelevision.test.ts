import { beforeEach, describe, expect, it } from 'vitest';
import { bus } from '../../src/core/events';
import { migrateState } from '../../src/core/save';
import { getState, setState, type GameState, type Player } from '../../src/core/state';
import { setCareerNamespace } from '../../src/core/storage/local';
import { cardById } from '../../src/data/events';
import { chooseEvent } from '../../src/systems/events';
import { acceptLeagueEntry, previewLeagueEntry } from '../../src/systems/leagueEntry';
import { effectiveRating, LINEUP_SLOTS } from '../../src/systems/lineup';
import { captureMiniMissionAbandon, confirmMiniMission } from '../../src/systems/miniMissionCommit';
import { miniMissionRisk } from '../../src/systems/miniMissions/advance';
import { miniMissionCandidates } from '../../src/systems/miniMissions/offers';
import { miniMissionBooking, settleMiniMissions } from '../../src/systems/miniMissions/settle';
import { episodeText } from '../../src/systems/miniMissions/television';
import { validMiniMissions } from '../../src/systems/miniMissions/validation';
import { transferBetweenClubs } from '../../src/systems/playerTransfers';
import { settledMoments } from '../../src/systems/rewardMoments';
import { playSlot } from '../helpers/clubLoopCareer';
import { acceptVotes, active, beau, drawVotes, game, honour, nextGame, rafe, reece, terms, veto, votesQuote, zane } from '../helpers/miniMissionTelevision';
import { reload } from '../helpers/miniMissionMentoring';
import { clone, installCupTestHooks } from '../helpers/openCupCareer';

installCupTestHooks();
beforeEach(() => setCareerNamespace(null));

function edit(id: string, change: Partial<Player>) {
  setState({squad:getState().squad.map(p => p.id === id ? {...p,...change} : p)});
}
/** What the season's books hold for the programme, and the live balances around it. */
const events = (s: GameState) => s.finance.find(f => f.season === s.season)!.events;
function sell(p: Player) {
  const s = getState();
  const buyer = s.league.clubs.find(c => c.id !== s.clubId && c.squad)!;
  const move = transferBetweenClubs(s,s.clubId,buyer.id,p.id,10000);
  if (!move.ok) throw Error(move.message);
  return move.state;
}

/** The win or miss card for the programme that this settlement closed. */
const card = (before: GameState, after: GameState) => settledMoments(before,after).find(m => m.id.startsWith('mini:'));

describe('The fans pick (#1363)', () => {
  it('publishes three real reserves, the starters they displace and the next three League games', async () => {
    const s = await drawVotes();
    const t = terms();
    expect(beau()).toMatchObject({name:'Beau Edmunds',age:18});
    expect(effectiveRating(beau(),'fullback')).toBe(30);
    // He signs at 41 and has slipped a point by the time the crew arrives.
    expect(effectiveRating(reece(),'fullback')).toBe(40);
    expect(t.votes[0]).toMatchObject({reserveId:beau().id,starterId:reece().id,slot:0});
    expect(t.votes.map(v => v.reserveId)).toEqual([beau().id,rafe().id,zane().id]);
    for (const v of t.votes) {
      expect(s.miniMissions.sheets.map(f => f.starters.includes(v.reserveId))).toEqual([false,false]);
      expect(s.miniMissions.sheets[1].starters[v.slot]).toBe(v.starterId);
      const [kid,starter] = [v.reserveId,v.starterId].map(id => s.squad.find(p => p.id === id)!);
      expect(effectiveRating(starter,LINEUP_SLOTS[v.slot])).toBeGreaterThan(effectiveRating(kid,LINEUP_SLOTS[v.slot]));
    }
    const q = votesQuote();
    expect(q.dates.map(d => d.week)).toEqual(t.votes.map(v => v.week));
    expect(q.dates.every(d => d.opponentId)).toBe(true);
    expect([q.cost,q.options.length]).toEqual([0,1]);
    expect(terms()).toEqual((reload(),t));
  });

  it.each([0,1,'timeout'] as const)('keeps the ordinary answer %s, with no votes to follow', async choice => {
    const s = await drawVotes();
    const q = votesQuote();
    if (choice === 'timeout') for (let i = 0; i < 2; i++) playSlot();
    else expect(chooseEvent(q.eventId,choice)).toBe(true);
    expect(getState().miniMissions).toMatchObject({invitation:null,active:null});
    expect(getState().miniMissions.episodes).toBeUndefined();
    if (choice === 0) expect(getState().eventDeck.modifiers.length).toBeGreaterThan(s.eventDeck.modifiers.length);
    expect(confirmMiniMission(q).ok).toBe(false);
  });

  it('starts free, without the ordinary match effects', async () => {
    const s = await drawVotes();
    const started = acceptVotes();
    expect([started.money,started.reputation]).toEqual([s.money,s.reputation]);
    expect(started.eventDeck.modifiers).toEqual(s.eventDeck.modifiers);
  });

  it('takes one veto, films two losses and pays $5,000 and 180 supporters once', async () => {
    await drawVotes();
    acceptVotes();
    veto();
    const vetoed = game();
    expect(vetoed.featuredId).toBeUndefined();
    expect(vetoed.miniMissions.active).toMatchObject({won:0,used:1});
    expect(vetoed.miniMissions.episodes).toBeUndefined();
    honour();
    const first = game(6,30);
    expect(first.featuredId).toBe(rafe().id);
    expect(first.miniMissions.active).toMatchObject({won:1,used:2});
    expect(first.miniMissions.episodes).toHaveLength(1);
    nextGame();
    honour();
    setState({reputation:44});
    const paid: {delta:number; reason:string; booked?:boolean}[] = [];
    const off = bus.on('money:changed',m => { if (m.reason.includes(cardById('tvFeature')!.title)) paid.push(m); });
    const before = getState();
    const done = game(0,42);
    off();
    expect(done.miniMissions.active).toBeNull();
    expect(done.miniMissions.results[0]).toMatchObject({phase:'complete',won:2,used:3,reason:expect.stringMatching(/\$5,000.*\+180 supporters/)});
    expect(events(done)-events(before)).toBe(5000);
    expect(paid).toMatchObject([{delta:5000,booked:true}]);
    expect(card(before,done)).toMatchObject({outcome:'won',why:'The documentary went to air.',
      prizes:[{value:'$5,000',label:'programme fee'},{value:'+180',label:'supporters'}]});
    // The same settlement reaches 1,800 supporters, so talks with the sports store open.
    expect(before.clubLoop.supporters.reached).not.toContain('gotASong');
    expect(done.clubLoop.supporters.reached).toContain('gotASong');
    expect(done.miniMissions.episodes).toMatchObject([
      {player:{name:'Rafe Sidestepney'},score:{us:6,them:30},involvement:{kind:'tackle',minute:1,second:12}},
      {player:{name:'Zane Paewai'},score:{us:0,them:42}},
    ]);
    expect(episodeText(done.miniMissions.episodes![0]).play).toBe('First involvement · 1:12 · a tackle');
    expect(settleMiniMissions(done,{})).toBe(done);
    const settled = events(done);
    playSlot();
    expect(events(reload())).toBe(settled);
    expect(getState().miniMissions.episodes).toEqual(done.miniMissions.episodes);
  });

  it('ends on the second veto after warning, with nothing paid', async () => {
    await drawVotes();
    acceptVotes();
    veto();
    // The first veto is an ordinary missed vote.
    expect(miniMissionRisk(getState(),false)).toBeUndefined();
    expect(miniMissionRisk(getState(),true)).toBeUndefined();
    game();
    nextGame();
    expect(miniMissionRisk(getState(),false)).toMatchObject({irreversible:true,lineup:true,text:expect.stringMatching(/folds at 0\/2 votes.*\$5,000/)});
    const before = getState();
    const end = game();
    expect(end.miniMissions.results[0]).toMatchObject({phase:'ended',won:0,used:2});
    expect(events(end)).toBe(events(before));
    expect(end.miniMissions.episodes).toBeUndefined();
    expect(card(before,end)).toMatchObject({outcome:'missed',why:end.miniMissions.results[0].reason,
      prizes:[{value:'$5,000'},{label:'supporters'}]});
  });

  it('only counts the voted man in the voted spot', async () => {
    await drawVotes();
    acceptVotes();
    honour();
    const {starters} = getState().lineup;
    // Beau at five-eighth is not what they asked for.
    const swapped = [...starters];
    [swapped[0],swapped[4]] = [swapped[4],swapped[0]];
    setState({lineup:{...getState().lineup,starters:swapped}});
    const s = game();
    expect(s.featuredId).toBeUndefined();
    expect(s.miniMissions.active).toMatchObject({won:0,used:1});
    expect(s.miniMissions.active!.log.slice(-1)[0].reason).toBe('Beau Edmunds started at five-eighth. The fans wanted him at fullback.');
  });

  it('holds an injured pick’s vote for the next League game and shows the move', async () => {
    await drawVotes();
    const {votes} = terms();
    acceptVotes();
    nextGame();
    edit(beau().id,{injuredWeeks:3});
    expect(active()).toMatchObject({blocked:'Beau Edmunds is injured.'});
    playSlot();
    const s = reload();
    expect(s.miniMissions.active).toMatchObject({won:0,used:0});
    expect(s.miniMissions.active!.log.slice(-1)[0].proof).toBe('pause');
    const [row] = active().votes!;
    expect(row).toMatchObject({reserve:{name:'Beau Edmunds'},movedFrom:votes[0].week,state:'Next vote'});
    expect(terms().votes).toEqual(votes);
    nextGame();
    edit(beau().id,{injuredWeeks:0});
    honour();
    const filmed = game();
    expect(filmed.miniMissions.active).toMatchObject({won:1,used:1});
    expect(filmed.miniMissions.episodes![0].week).toBeGreaterThan(votes[0].week);
  });

  it('pays the cash but only the supporters that fit under the limit', async () => {
    await drawVotes();
    acceptVotes();
    honour();
    game();
    nextGame();
    honour();
    setState({reputation:97});
    expect(active().reward).toContain('+90 supporters');
    const before = getState();
    const done = game(0,60);
    expect(done.miniMissions.results[0].reason).toMatch(/\$5,000 · \+90 supporters/);
    expect(done.reputation).toBeLessThanOrEqual(100);
    expect(card(before,done)!.prizes[1].value).toBe('+90');
    expect(events(done)-events(before)).toBe(5000);
  });

  it.each([
    ['nothing recorded',null],
    ['another player',{actorId:'somebody-else'}],
    ['another fixture',{fixtureId:'elsewhere'}],
    ['an impossible clock',{minute:90}],
    ['an offload to a stranger',{kind:'offload',receiverId:'stranger'}],
  ] as const)('keeps the start and the score without inventing a highlight: %s', async (_name,shown) => {
    await drawVotes();
    acceptVotes();
    honour();
    const s = game(12,12,shown);
    const [e] = s.miniMissions.episodes!;
    expect(e).toMatchObject({player:{name:'Beau Edmunds'},score:{us:12,them:12},slot:0});
    expect(e.involvement).toBeUndefined();
    expect(episodeText(e)).toMatchObject({title:'Beau Edmunds · Started at fullback',play:expect.stringMatching(/Nothing that stood was recorded/)});
  });

  it('refuses stale votes and an unavailable pick before anything is saved', async () => {
    await drawVotes();
    const q = votesQuote();
    edit(rafe().id,{suspendedWeeks:2});
    expect(confirmMiniMission(q).ok).toBe(false);
    expect(getState().miniMissions.active).toBeNull();
    expect(chooseEvent(q.eventId,1)).toBe(true);
  });

  it('offers nothing without three genuine reserves', async () => {
    const s = clone(await drawVotes());
    s.miniMissions = {...s.miniMissions,invitation:null,offered:[],lastOfferedAt:null};
    const eligible = () => miniMissionCandidates(s,s.week,[cardById('tvFeature')!]).length > 0;
    s.week--;
    expect(eligible()).toBe(true);
    for (const change of [{injuredWeeks:1},{junior:true},{departed:true}]) {
      const index = s.squad.findIndex(p => p.id === zane().id);
      const kept = s.squad[index];
      const others = s.squad;
      s.squad = s.squad.filter(p => s.lineup.starters.includes(p.id) || [beau().id,rafe().id,zane().id].includes(p.id))
        .map(p => p.id === kept.id ? {...p,...change} : p);
      expect(eligible(),JSON.stringify(change)).toBe(false);
      s.squad = others;
    }
  });

  it('keeps a filmed episode when the coach ends it or the next pick is sold', async () => {
    await drawVotes();
    acceptVotes();
    honour();
    const first = game();
    const booked = active().dates[0].week;
    expect(miniMissionBooking(first,rafe().id,[booked])).toBeTruthy();
    expect(miniMissionBooking(first,beau().id,[booked])).toBeUndefined();
    // Beau's vote is in the can, so his sale changes nothing. The next pick's sale ends it.
    expect(validMiniMissions(sell(beau()))).toBe(true);
    expect(sell(beau()).miniMissions.active).toBeTruthy();
    const sale = sell(rafe());
    expect(sale.miniMissions).toMatchObject({active:null,results:[{phase:'ended',won:1}]});
    expect(sale.miniMissions.episodes).toHaveLength(1);
    expect(validMiniMissions(sale)).toBe(true);
    const q = captureMiniMissionAbandon(terms().runKey);
    if (!q.ok) throw Error(q.message);
    expect(confirmMiniMission(q.preview).ok).toBe(true);
    const end = reload();
    expect([end.money,end.reputation]).toEqual([first.money,first.reputation]);
    expect(end.miniMissions.episodes).toEqual(first.miniMissions.episodes);
  });

  it('refuses altered votes, episodes and evidence on load', async () => {
    const offered = await drawVotes();
    const bad = (from: GameState, change: (s: GameState) => void) => {
      const s = clone(from);
      change(s);
      return validMiniMissions(s);
    };
    const votes = (s: GameState) => {
      const t = (s.miniMissions.active ?? s.miniMissions.invitation)!.terms;
      if (t.kind !== 'tvFeature') throw Error('Expected votes');
      return t.votes;
    };
    expect(bad(offered,() => {})).toBe(true);
    expect(bad(offered,s => { votes(s)[0].week++; })).toBe(false);
    expect(bad(offered,s => { votes(s)[0].slot = 4; })).toBe(false);
    expect(bad(offered,s => { votes(s)[1] = {...votes(s)[0],week:votes(s)[1].week}; })).toBe(false);
    expect(bad(offered,s => { Object.assign(s.miniMissions.invitation!.terms,{cost:1}); })).toBe(false);
    acceptVotes();
    honour();
    const s = game();
    const episode = (change: object) => bad(s,s => { Object.assign(s.miniMissions.episodes![0],change); });
    const {involvement} = s.miniMissions.episodes![0];
    expect(episode({})).toBe(true);
    expect(episode({score:{us:60,them:0}})).toBe(false);
    expect(episode({slot:4})).toBe(false);
    expect(episode({opponent:'Somebody'})).toBe(false);
    expect(episode({week:4})).toBe(false);
    expect(episode({player:{id:zane().id,name:zane().name}})).toBe(false);
    expect(episode({involvement:{...involvement,kind:'miracle'}})).toBe(false);
    expect(episode({involvement:{...involvement,receiver:{id:'x',name:'X'}}})).toBe(false);
    expect(episode({involvement:{...involvement,kind:'offload',receiver:{id:'x',name:'X'}}})).toBe(false);
    expect(episode({involvement:{...involvement,kind:'offload',receiver:{id:reece().id,name:reece().name}}})).toBe(true);
    expect(episode({involvement:undefined})).toBe(false);
    expect(bad(s,s => { delete s.miniMissions.episodes; })).toBe(false);
    expect(bad(s,s => { s.miniMissions.episodes!.push(s.miniMissions.episodes![0]); })).toBe(false);
    expect(migrateState(clone(s)).ok).toBe(true);
  });

  it('carries both episodes into later seasons after the draws have gone', async () => {
    await drawVotes();
    acceptVotes();
    honour();
    game();
    nextGame();
    honour();
    const {episodes} = game().miniMissions;
    expect(episodes).toHaveLength(2);
    for (let i = 0; i < 2; i++) {
      while (getState().competitions!.leagueCareer!.phase === 'active') playSlot();
      const closed = reload();
      const entry = previewLeagueEntry(closed,closed.competitions!.leagueCareer!.accepted!.leagueId);
      if (!entry.ok) throw Error(entry.message);
      const next = acceptLeagueEntry(closed,entry.preview);
      if (!next.ok) throw Error(next.message);
      expect(next.state.miniMissions.episodes).toEqual(episodes);
      expect(migrateState(clone(next.state)).ok).toBe(true);
      const altered = clone(next.state);
      altered.miniMissions.episodes![0].fixtureId = 'made-up';
      expect(validMiniMissions(altered)).toBe(false);
      setState(next.state);
    }
  },20000);
});
