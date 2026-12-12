import { beforeEach, describe, expect, it } from 'vitest';
import { RETIRE_HARD_AGE } from '../../src/config';
import { bus, type Events } from '../../src/core/events';
import { migrateState } from '../../src/core/save';
import { getState, setState } from '../../src/core/state';
import { setCareerNamespace } from '../../src/core/storage/local';
import { advanceWeek } from '../../src/core/time';
import { acceptLeagueEntry, previewLeagueEntry } from '../../src/systems/leagueEntry';
import { isLiveMatchRecord, readLiveMatch } from '../../src/systems/liveMatchRecord';
import { runMatch } from '../../src/match/league/match';
import { lessonFixture, firstLessonUses, validLessonPlay, withLessonUses } from '../../src/systems/miniMissions/evidence';
import { traitLevel, withTrait } from '../../src/data/traits';
import { chooseEvent, eventChoiceProblem } from '../../src/systems/events';
import { captureMiniMissionAbandon, confirmMiniMission } from '../../src/systems/miniMissionCommit';
import { closeMiniMission } from '../../src/systems/miniMissions/participants';
import { miniMissionVariant } from '../../src/systems/miniMissions/variants';
import { miniMissionView } from '../../src/systems/miniMissions/view';
import { transferBetweenClubs } from '../../src/systems/playerTransfers';
import { leagueCareer, playSlot } from '../helpers/clubLoopCareer';
import { drawLesson, eventId, previewLesson, pupil, reload, startLesson, teacher } from '../helpers/miniMissionMentoring';
import { clone, installCupTestHooks } from '../helpers/openCupCareer';

installCupTestHooks();
beforeEach(() => setCareerNamespace(null));

describe('Pass it on (#1359)', () => {
  it('quotes actual XP and the missed level, then awards only level I after two saved pre-season lessons', async () => {
    const offered = await drawLesson();
    const preview = previewLesson();
    expect(preview.terms).toMatchObject({
      eventId,kind:'veteranMentor',cost:3000,skill:'offloadKing',teacherLevel:2,
      people:[{id:teacher().id},{id:pupil().id}],
    });
    expect(preview.lesson).toEqual({weeklyXp:15,totalXp:30,level:1,ordinaryLevel:2});
    expect(preview.dates.map(d => d.week)).toEqual([2,3]);
    expect(getState()).toBe(offered);
    const accepted = startLesson();
    expect(accepted.money).toBe(32000);
    expect(accepted.squad).toEqual(offered.squad);
    expect(playSlot()).toBe(false);
    const one = reload();
    expect(one.miniMissions.active).toMatchObject({won:1,used:1,log:[{proof:'lesson',xp:15}]});
    expect(miniMissionView(one,one.miniMissions.active!).forgoneXp).toBe(15);
    expect(pupil().xp).toBe(75);
    expect(traitLevel(pupil().traits,'offloadKing')).toBe(0);
    expect(playSlot()).toBe(false);
    const saved = reload();
    expect(saved.miniMissions.active).toBeNull();
    expect(saved.miniMissions.results[0]).toMatchObject({phase:'complete',won:2,reason:expect.stringContaining('Offload King I')});
    expect(saved.miniMissions.lessons).toEqual([{
      runKey:preview.terms.runKey,season:1,week:3,skill:'offloadKing',teacher:preview.terms.people[0],
      pupil:preview.terms.people[1],xp:30,
    }]);
    expect(pupil()).toMatchObject({xp:75,level:1,unspentPoints:0});
    expect(traitLevel(pupil().traits,'offloadKing')).toBe(1);
    expect(traitLevel(teacher().traits,'offloadKing')).toBe(2);
    expect(migrateState(clone(saved)).ok).toBe(true);
    for (const change of [
      (v: typeof saved) => { v.miniMissions.lessons!.push(v.miniMissions.lessons![0]); },
      (v: typeof saved) => { v.miniMissions.lessons![0].xp++; },
      (v: typeof saved) => { v.miniMissions.lessons![0].teacher.name = 'Impostor'; },
      (v: typeof saved) => { delete v.miniMissions.lessons; },
      (v: typeof saved) => { v.miniMissions.results[0].log[0].xp = -1; },
      (v: typeof saved) => { pupil(v).traits = []; },
    ]) {
      const copy = clone(saved);
      change(copy);
      expect(migrateState(copy).ok,String(change)).toBe(false);
    }
    playSlot();
    expect(reload().miniMissions.lessons).toEqual(saved.miniMissions.lessons);
    expect(pupil()).toMatchObject({level:2,xp:50,unspentPoints:1});
  });

  it('rejects incomplete terms at invitation, half-way and after either outcome', async () => {
    const invitation = clone(await drawLesson());
    startLesson();
    playSlot();
    const halfway = clone(reload());
    expect(halfway.miniMissions.active?.won).toBe(1);
    playSlot();
    const completed = clone(reload());
    const ended = closeMiniMission(halfway,halfway.miniMissions.active!,'Ended early');
    for (const s of [halfway,invitation,completed,ended]) {
      expect(migrateState(clone(s)).ok).toBe(true);
      for (const change of ['level','cost'] as const) {
        const copy = clone(s);
        const m = copy.miniMissions;
        const t = (m.invitation ?? m.active ?? m.results[0]).terms;
        if (change === 'level') Reflect.deleteProperty(t,'teacherLevel');
        else t.cost = 0;
        expect(migrateState(copy).ok,change).toBe(false);
      }
    }
  });

  it('keeps the lesson and its signed name when the mentor retires without a credited match', async () => {
    await drawLesson();
    const accepted = startLesson();
    const mentor = teacher();
    setState({squad:accepted.squad.map(p => p === mentor ? {...p, age:RETIRE_HARD_AGE - 1} : p)});
    while (getState().competitions!.leagueCareer!.phase === 'active') playSlot();
    const closed = reload();
    const pick = previewLeagueEntry(closed,closed.competitions!.leagueCareer!.accepted!.leagueId);
    if (!pick.ok) throw Error(pick.message);
    const next = acceptLeagueEntry(closed,pick.preview);
    if (!next.ok) throw Error(next.message);
    expect(next.state.playerPopulation.retired.some(p => p.id === mentor.id)).toBe(true);
    expect(next.state.miniMissions.lessons).toEqual(closed.miniMissions.lessons);
    expect(next.state.miniMissions.lessons![0].teacher).toEqual({id:mentor.id,name:mentor.name});
    expect(next.state.miniMissions.lessons![0].firstUse).toBeUndefined();
    expect(migrateState(clone(next.state)).ok).toBe(true);
  },15000);

  it('rejects impostors, dates and sidecar claims, and accepts a real play after the source leaves the log', async () => {
    await drawLesson();
    startLesson();
    playSlot();
    playSlot();
    let match: Events['match:started'] | undefined;
    const off = bus.on('match:started', m => {match = m;});
    advanceWeek();
    off();
    if (!match) throw Error('Expected a trial');
    const {home,away,fixture,live} = match;
    const own = home.clubId === getState().clubId ? home : away;
    const other = own === home ? away : home;
    const result = runMatch(home,away,live);
    const play = result.missionEvidence![0];
    const sidecar = readLiveMatch()!;
    expect(isLiveMatchRecord({...sidecar,sheets:{home,away}})).toBe(false);
    const late = {...getState(),miniMissions:{...getState().miniMissions,results:[]}};
    expect(lessonFixture(late,fixture,own)).toEqual(own.mission);
    expect(firstLessonUses(late,fixture,own,other,[play])).toEqual([]); // not accepted yet
    const stale = [
      {...play,actorId:teacher().id}, {...play,week:3}, {...play,teamId:other.clubId},
      {...play,fixtureId:'another'}, {...play,receiverId:'missing'}, {...play,tick:0},
      {...play,defenderId:'unexpected'}, {...play,tick:1,minute:3}, {...play,minute:9999},
      {...play,minute:6,tick:12000}, // A trial cannot enter golden point.
    ];
    let verified = false;
    const committed = bus.on('match:committed', () => {
      const applied = {...getState(),miniMissions:late.miniMissions};
      expect(firstLessonUses(applied,fixture,own,other,stale)).toEqual([]);
      const uses = firstLessonUses(applied,fixture,own,other,[play,play]);
      expect(uses).toHaveLength(1);
      const saved = withLessonUses(applied,uses);
      expect(saved.miniMissions.lessons![0].firstUse).toMatchObject(play);
      expect(firstLessonUses(saved,fixture,own,other,[play])).toEqual([]);
      verified = true;
    });
    bus.emit('match:finished',{fixture,result:{...result,missionEvidence:stale}});
    committed();
    expect(verified).toBe(true);
    expect(reload().miniMissions.lessons![0].firstUse).toBeUndefined();
  });

  it('requires a Finisher defender with the opposing club at the time of the fixture', async () => {
    await leagueCareer(42);
    const s = getState();
    setState({eventDeck:{...s.eventDeck,rng:7},miniMissions:{...s.miniMissions,eligibleDrawsPassed:2}});
    playSlot();
    const lesson = startLesson().miniMissions.active!.terms;
    if (lesson.kind !== 'veteranMentor') throw Error('Expected a lesson');
    expect(lesson.skill).toBe('finisher');
    playSlot();
    playSlot();
    let trial: Events['match:started'] | undefined;
    const off = bus.on('match:started', event => {trial=event;});
    playSlot();
    off();
    if (!trial) throw Error('Expected a trial');
    const {fixture,home,away} = trial;
    const opponent = home.clubId === s.clubId ? away : home;
    const settled = reload();
    const unrelated = settled.league.clubs.find(c => c.id !== opponent.clubId && c.id !== s.clubId && c.squad?.length)!;
    const move = (defenderId: string) => ({skill:'finisher',kind:'step',actorId:lesson.people[1].id,defenderId,
      fixtureId:fixture.id!,competitionId:fixture.competitionId!,teamId:s.clubId,season:1,week:fixture.slot!,
      minute:2,second:40,tick:4000} as const);
    const defend = (defenderId: string) => {
      const copy = clone(settled);
      copy.miniMissions.lessons![0].firstUse = {...move(defenderId),opponent:opponent.name};
      return migrateState(copy).ok;
    };
    expect(defend(opponent.roster![0].id!)).toBe(true);
    expect(defend(lesson.people[0].id)).toBe(false);
    expect(defend('unknown')).toBe(false);
    expect(defend(unrelated.squad![0].id)).toBe(false);
    const older = {...settled,season:3,competitions:{...settled.competitions!,instances:[]}};
    const archived = (id: string) => validLessonPlay(older,settled.miniMissions.lessons![0],move(id));
    expect(archived(opponent.roster![0].id!)).toBe(true);
    expect(archived(lesson.people[0].id)).toBe(false);
    expect(archived('unknown')).toBe(false);
  });

  it('pauses for an injured teacher, retaining normal weekly XP, points and match gains', async () => {
    await drawLesson();
    const s = startLesson();
    setState({squad:s.squad.map(p => p === teacher() ? {...p,injuredWeeks:1} : p === pupil() ? {...p,unspentPoints:3} : p)});
    playSlot();
    expect(reload().miniMissions.active).toMatchObject({won:0,used:0,log:[{proof:'pause'}]});
    expect(pupil()).toMatchObject({xp:90,unspentPoints:3});
    playSlot();
    expect(reload().miniMissions.active?.won).toBe(1);
    expect(playSlot()).toBe(true);
    expect(reload().miniMissions.lessons?.[0]).toMatchObject({xp:30,week:4});
    expect((pupil().level! - 1) * 100 + pupil().xp!).toBeGreaterThan(90);
    expect(pupil().unspentPoints!).toBeGreaterThanOrEqual(3);
  });

  it('requires a re-quote for Workhorse and never removes other gains when a pupil leaves', async () => {
    const s = await drawLesson();
    const old = previewLesson();
    setState({squad:s.squad.map(p => p === pupil() ? {...p,traits:withTrait(p.traits,'workhorse',2)} : p)});
    expect(confirmMiniMission(old)).toMatchObject({ok:false,reason:'changed'});
    expect(previewLesson().lesson?.weeklyXp).toBeCloseTo(19.8);
    startLesson();
    playSlot();
    const one = reload();
    expect(one.miniMissions.active?.log[0].xp).toBeCloseTo(19.8);
    const move = transferBetweenClubs(one,one.clubId,'rival-larrikins',pupil().id,0);
    if (!move.ok) throw Error(move.message);
    expect(move.state.miniMissions.results[0]).toMatchObject({won:1,phase:'ended',reason:expect.stringContaining(pupil().name)});
    expect(move.state.money).toBe(one.money);
    expect(move.state.miniMissions.lessons).toBeUndefined();
    expect(migrateState(clone(move.state)).ok).toBe(true);
  });

  it('blocks only another grant of the same trait until the coach ends the lesson', async () => {
    await drawLesson();
    const s = startLesson();
    const other = {id:'another',season:1,week:1,expiresAt:3,cardId:'specialistCoach',subjectId:pupil().id};
    const problem = () => eventChoiceProblem(getState(),other,[{kind:'playerTrait',trait:'offloadKing'}]);
    expect(problem()).toMatch(/end.*lesson/i);
    expect(eventChoiceProblem(s,other,[{kind:'playerTrait',trait:'workhorse'}])).toBeUndefined();
    const abandon = captureMiniMissionAbandon(s.miniMissions.active!.terms.runKey);
    if (!abandon.ok) throw Error(abandon.message);
    expect(confirmMiniMission(abandon.preview).ok).toBe(true);
    expect(reload().money).toBe(s.money);
    expect(problem()).toBeUndefined();
  });

  it.each([0,1,null])('keeps the ordinary reply or default (%s)', async choice => {
    const s = await drawLesson();
    expect(s.miniMissions.invitation?.terms.kind).toBe('veteranMentor');
    const before = teacher().morale;
    if (choice === null) {
      playSlot();
      playSlot();
    } else expect(chooseEvent(eventId,choice)).toBe(true);
    const current = getState();
    expect(current.miniMissions).toMatchObject({invitation:null,active:null,offered:['veteranMentor']});
    expect(current.miniMissions.lessons).toBeUndefined();
    expect(teacher().morale).toBe(Math.min(100,before + (choice === 0 ? 5 : 4)));
    if (choice === 0) expect(pupil()).toMatchObject({xp:5,level:2});
  });

  it.each([[42,'finisher'],[133,'bigBoot'],[6,'offloadKing']] as const)('offers only suitable pairs and skills in career %i', async (seed,skill) => {
    await leagueCareer(seed);
    const s = getState();
    const options = miniMissionVariant('veteranMentor')?.options(s,{eventId,runKey:'test',ruleVersion:1,season:1,clubId:s.clubId});
    expect(options?.some(t => t.kind === 'veteranMentor' && t.skill === skill)).toBe(true);
    if (seed === 42) expect(options?.map(t => t.people[1]!.name.split(' ')[0]).sort()).toEqual(['Bailey','Jaxon','Rafe']);
    if (seed === 6) {
      playSlot();
      playSlot();
      expect(reload().miniMissions.invitation?.terms.people.map(p => p.name)).toEqual(['Tyrese Addison','Rhys Bootle']);
    }
  });
});

describe('choosing the teacher', () => {
  it('binds the chosen veteran to the card, ordinary replies and frozen pupil combinations across reload', async () => {
    await leagueCareer(294);
    const s = getState();
    setState({eventDeck:{...s.eventDeck,rng:7},miniMissions:{...s.miniMissions,eligibleDrawsPassed:2}});
    playSlot();
    const offer = reload().miniMissions.invitation!;
    expect(offer?.terms.kind).toBe('veteranMentor');
    const other = offer.otherMentors![0].people[0];
    const broken = clone(getState());
    broken.miniMissions.invitation!.otherMentors![0].people[0].id = offer.terms.people[0]!.id;
    expect(migrateState(broken).ok).toBe(false);
    const forged = clone(getState());
    const invitation = forged.miniMissions.invitation!;
    const duplicate = clone(invitation.terms);
    duplicate.people[0]!.name = 'Fake';
    invitation.alternatives = [...(invitation.alternatives ?? []),duplicate];
    expect(migrateState(forged).ok).toBe(false);
    const original = previewLesson();
    const { selectMiniMissionMentor } = await import('../../src/systems/miniMissionCommit');
    expect(selectMiniMissionMentor(eventId,other.id)).toBeNull();
    expect(confirmMiniMission(original).ok).toBe(false);
    const saved = reload();
    expect(saved.miniMissions.invitation).toMatchObject({offeredAt:offer.offeredAt,terms:{people:[other,expect.anything()]}});
    expect(saved.eventDeck.pending[0]).toMatchObject({subjectId:other.id,subjectName:other.name,expiresAt:3});
    expect(previewLesson().options.every(t => t.people[0]?.id === other.id)).toBe(true);
    expect(saved.money).toBe(s.money + 2000);
    const morale = saved.squad.find(p => p.id === other.id)!.morale;
    expect(chooseEvent(eventId,0)).toBe(true);
    expect(getState().squad.find(p => p.id === other.id)?.morale).toBe(Math.min(100,morale+5));
  });
});
