import { beforeEach, describe, expect, it } from 'vitest';
import { getState, setState, type GameState } from '../../src/core/state';
import { setCareerNamespace } from '../../src/core/storage/local';
import { SQUAD_CAP } from '../../src/config';
import { overallRating } from '../../src/data/player';
import { appearanceFor } from '../../src/art/prototype/player';
import { commitment, publishedCap } from '../../src/systems/cap';
import { chooseEvent } from '../../src/systems/events';
import { signingFee } from '../../src/systems/freeagency';
import { resolveLineup } from '../../src/systems/lineup';
import { captureMiniMissionPreview } from '../../src/systems/miniMissionCommit';
import { miniMissionRisk } from '../../src/systems/miniMissions/advance';
import { TWIN_BOOST, twinBond, withTwinBoost } from '../../src/systems/miniMissions/twinBond';
import { validMiniMissions } from '../../src/systems/miniMissions/validation';
import { playerMatchSheet } from '../../src/systems/playerMatchSheet';
import { transferBetweenClubs } from '../../src/systems/playerTransfers';
import { settledMoments } from '../../src/systems/rewardMoments';
import { kickoffSheet } from '../../src/systems/rivalRound';
import { leagueCareer, playSlot, sampleLeagueDraw } from '../helpers/clubLoopCareer';
import { dealClubStory } from '../helpers/clubStories';
import { active, drawTwins, dropTwin, game, nextGame, pair, signBrother, startBoth, terms, twinQuote } from '../helpers/miniMissionTwins';
import { clone, installCupTestHooks } from '../helpers/openCupCareer';

installCupTestHooks();
beforeEach(() => setCareerNamespace(null));

const sheet = (s: GameState) => playerMatchSheet(s,resolveLineup(s.lineup,s.squad),new Set());
const plain = (s: GameState) => sheet({...s,miniMissions:{...s.miniMissions,results:[]}});
async function earned() {
  await drawTwins();
  signBrother();
  startBoth(); game();
  startBoth(); return game();
}

describe('Two for one (#1890)', () => {
  it('offers a starter’s brother, at the ordinary fee and inside the cap', async () => {
    const s = await drawTwins();
    const t = terms();
    const brother = s.squad.find(p => p.id === t.people[0].id)!;
    expect(s.squad.some(p => p.id === t.people[1].id)).toBe(false);
    expect(t.people[1].name.split(' ').slice(1)).toEqual(brother.name.split(' ').slice(1));
    expect(t.people[1].name[0]).not.toBe(brother.name[0]);
    const q = twinQuote();
    const twin = q.people[1].after;
    expect(Math.abs(overallRating(twin) - overallRating(brother))).toBeLessThanOrEqual(7);
    expect(twin.age).toBe(brother.age);
    expect(q.cost).toBe(signingFee(s,q.people[1].before));
    expect(q.balanceAfter).toBe(s.money - q.cost);
    const after = signBrother();
    expect(after.money).toBe(s.money - q.cost);
    expect(after.squad).toHaveLength(s.squad.length + 1);
    expect(commitment(after.squad,1) - commitment(s.squad,1)).toBe(q.signing!.salary);
    expect(commitment(after.squad,1)).toBeLessThanOrEqual(publishedCap(after.capAccount));
    // Same face, whatever spot each of them plays.
    const [a,b] = pair(after);
    const face = (p: typeof a) => { const {skin,hair,head} = appearanceFor(p.appearanceKey ?? p.id); return {skin,hair,head}; };
    expect(face(b)).toEqual(face(a));
  });

  it.each([0,1,'timeout'] as const)('signs nobody on the ordinary answer %s', async choice => {
    const s = await drawTwins();
    const {eventId} = terms();
    if (choice === 'timeout') for (let i = 0; i < 2; i++) playSlot();
    else expect(chooseEvent(eventId,choice)).toBe(true);
    expect(getState().miniMissions).toMatchObject({invitation:null,active:null});
    expect(getState().squad.filter(p => p.id.startsWith('twin:'))).toEqual([]);
    expect(getState().squad.length).toBe(s.squad.length);
  });

  it('says why when there is no room, and leaves the club alone', async () => {
    const s = await drawTwins();
    const {eventId} = terms();
    setState({squad:[...s.squad,...Array.from({length:SQUAD_CAP - s.squad.length},(_,i) => ({...clone(s.squad[0]),id:`filler-${i}`}))]});
    expect(captureMiniMissionPreview(eventId)).toMatchObject({ok:false});
    setState({squad:s.squad,money:terms().cost - 1});
    expect(captureMiniMissionPreview(eventId)).toMatchObject({ok:false,message:'The club cannot afford this commitment.'});
    expect(getState().squad).toHaveLength(s.squad.length);
  });

  it('pays the boost after two starts together, on the match sheet only', async () => {
    await drawTwins();
    const signed = signBrother();
    nextGame();
    startBoth();
    expect(active().projected).toBe(1);
    expect(withTwinBoost(getState(),sheet(getState()))).toEqual(sheet(getState()));
    game();
    expect(active().earned).toBe(1);
    startBoth();
    const before = getState();
    const done = game();
    expect(done.miniMissions.results[0]).toMatchObject({phase:'complete',won:2,terms:{kind:'twinTrial'}});
    expect(twinBond(done)?.map(p => p.id)).toEqual(signed.miniMissions.active!.terms.people.map(p => p.id));
    startBoth();
    const s = getState();
    const kept = clone(s.squad);
    const [boosted,ordinary] = [sheet(s),plain(s)];
    const ids = terms().people.map(p => p.id);
    expect(boosted.roster).toEqual(ordinary.roster!.map(p => ids.includes(p.id!) ? {...p,boost:TWIN_BOOST} : p));
    expect(boosted.bench).toEqual(ordinary.bench);
    expect(s.squad).toEqual(kept);
    // Scouting reads the same nine that will kick off.
    expect(kickoffSheet(s)!.roster!.filter(p => ids.includes(p.id!)).map(p => p.boost)).toEqual([TWIN_BOOST,TWIN_BOOST]);
    expect(settledMoments(before,done).find(m => m.id.startsWith('mini:'))).toMatchObject({outcome:'won',prizes:[{value:`+${TWIN_BOOST} each`}]});
  });

  it('goes quiet when one is dropped or sold, and ends with the season', async () => {
    await earned();
    startBoth();
    expect(sheet(getState())).not.toEqual(plain(getState()));
    dropTwin();
    expect(sheet(getState())).toEqual(plain(getState()));
    startBoth();
    const s = getState();
    const buyer = s.league.clubs.find(c => c.id !== s.clubId && c.squad && c.squad.length < SQUAD_CAP)!;
    const move = transferBetweenClubs(s,s.clubId,buyer.id,terms().people[1].id,1000);
    if (!move.ok) throw Error(move.message);
    expect(twinBond(move.state)).toBeUndefined();
    expect(validMiniMissions(move.state)).toBe(true);
    expect(twinBond({...s,season:s.season + 1})).toBeUndefined();
  });

  it('allows one miss, warns before the last, then ends without the boost', async () => {
    await drawTwins();
    signBrother();
    nextGame();
    startBoth(); dropTwin();
    expect(miniMissionRisk(getState(),false)).toBeUndefined();
    expect(miniMissionRisk(getState(),true)?.text).toContain('They must both start every game left.');
    game();
    expect(active()).toMatchObject({earned:0,remaining:2});
    nextGame();
    dropTwin();
    expect(miniMissionRisk(getState(),false)?.text).toContain('stays signed, without the boost');
    const done = game();
    expect(done.miniMissions.results[0]).toMatchObject({phase:'ended',won:0});
    expect(pair(done)[1]).toBeDefined();
    expect(twinBond(done)).toBeUndefined();
  });

  it('refuses a save where the brother or the count was made up', async () => {
    await drawTwins();
    signBrother();
    startBoth();
    const s = game();
    expect(validMiniMissions(s)).toBe(true);
    const edit = (change: (s: GameState) => void) => { const copy = clone(s); change(copy); return validMiniMissions(copy); };
    const t = (c: GameState) => c.miniMissions.active!.terms as ReturnType<typeof terms>;
    expect(edit(c => { c.miniMissions.active!.won = 2; })).toBe(false);
    expect(edit(c => { t(c).twin.stats.speed = 101; })).toBe(false);
    expect(edit(c => { t(c).cost += 1; })).toBe(false);
    expect(edit(c => { t(c).people[1].id = 'somebody'; })).toBe(false);
    expect(edit(c => { c.miniMissions.sheets[c.miniMissions.sheets.length - 1].starters = c.miniMissions.sheets[c.miniMissions.sheets.length - 1].starters.map(id => id === t(c).people[1].id ? null : id); })).toBe(false);
  });

  it('never turns up without its goal', async () => {
    await leagueCareer(9);
    dealClubStory('twinTrial');
    const s = getState();
    const broke = {...s,money:0};
    const now = s.competitions!.calendar!.elapsedIntervals + 1;
    for (let seed = 1; seed < 400; seed++) expect(sampleLeagueDraw(broke,now,seed)?.cardId).not.toBe('twinTrial');
  });
});
