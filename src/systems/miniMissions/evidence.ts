// A first use belongs to the exact person and contest. No name, position or
// aggregate stat can establish it. A player can wait several seasons for one.
import type { Fixture, GameState } from '../../core/state';
import type { MiniMissionLesson } from '../../data/miniMissions';
import { TRAITS, hasTrait } from '../../data/traits';
import type { MissionEvidence, MissionFixture, TeamSheet } from '../../sim/events';

export type UsedLesson = MiniMissionLesson & { firstUse: NonNullable<MiniMissionLesson['firstUse']> };

export function lessonFixture(s: GameState, fixture: Fixture, sheet: TeamSheet): MissionFixture | undefined {
  if (!s.miniMissions?.lessons || s.cardWeek || !fixture.id || !fixture.competitionId
    || fixture.slot !== s.week || sheet.clubId !== s.clubId || s.competitions?.leagueCareer?.phase !== 'active') return;
  const players = [...(sheet.roster ?? []), ...(sheet.bench ?? [])];
  const lessons = s.miniMissions.lessons.flatMap(l => {
    if (l.firstUse || l.season > s.season || l.season === s.season && l.week >= s.week) return [];
    const actor = players.find(p => p.id === l.pupil.id);
    return actor && hasTrait(actor.traits,l.skill)
      ? [{actorId:l.pupil.id,pupil:l.pupil.name,teacher:l.teacher.name,skill:l.skill}] : [];
  });
  if (!lessons.length) return;
  return {teamId:s.clubId,competitionId:fixture.competitionId,fixtureId:fixture.id,season:s.season,week:s.week,lessons};
}

const id = (value: unknown) => typeof value === 'string' && value.trim().length > 0;
const integer = (value: number,min=1) => Number.isSafeInteger(value) && value >= min;

/** Also checked on load, when old competition calendars can have been pruned. */
export function validLessonPlay(s: GameState, lesson: MiniMissionLesson, play: MissionEvidence): boolean {
  if (!play || play.teamId !== s.clubId || play.actorId !== lesson.pupil.id || play.skill !== lesson.skill
    || !id(play.competitionId) || !id(play.fixtureId) || !integer(play.season) || !integer(play.week)
    || play.season > s.season || play.season < lesson.season || play.season === lesson.season && play.week <= lesson.week
    || !integer(play.tick) || !integer(play.minute,0) || !integer(play.second,0) || play.second >= 60) return false;
  switch (play.skill) {
    case 'offloadKing': return play.kind === 'offload' && id(play.receiverId) && play.receiverId !== play.actorId;
    case 'finisher': return ['step','fend','break-tackle'].includes(play.kind) && id(play.defenderId) && play.defenderId !== play.actorId;
    case 'bigBoot': return play.kind === 'kick';
  }
}

/** Matchday calls this only after accepting the original fixture. A worker
 * reply must still agree with that date and the two frozen team sheets. */
export function firstLessonUses(s: GameState, fixture: Fixture, own: TeamSheet, other: TeamSheet,
  evidence?: MissionEvidence[]): UsedLesson[] {
  const context = own.mission;
  if (!context || !evidence?.length || context.competitionId !== fixture.competitionId || context.fixtureId !== fixture.id
    || context.week !== s.week || context.season !== s.season || context.teamId !== s.clubId) return [];
  const game = s.competitions?.instances.find(i => i.id === fixture.competitionId && i.season === s.season)
    ?.fixtures.find(f => f.id === fixture.id && f.slot === s.week && f.homeId === fixture.homeId && f.awayId === fixture.awayId);
  if (game?.status !== 'completed' || !game.result || game.result.decider === 'forfeit') return [];
  const onSheet = (sheet: TeamSheet, playerId: string) =>
    sheet.roster?.some(p => p.id === playerId) || sheet.bench?.some(p => p.id === playerId);
  const uses: UsedLesson[] = [];
  for (const l of s.miniMissions.lessons ?? []) {
    if (l.firstUse || !context.lessons.some(p => p.actorId === l.pupil.id && p.skill === l.skill)) continue;
    const play = evidence.find(e => validLessonPlay(s,l,e) && e.fixtureId === fixture.id && e.competitionId === fixture.competitionId
      && e.week === s.week && e.season === s.season && (e.skill !== 'offloadKing' || onSheet(own,e.receiverId))
      && (e.skill !== 'finisher' || onSheet(other,e.defenderId)));
    if (play) uses.push({...l,firstUse:{...play,opponent:other.name}});
  }
  return uses;
}

/** This survives ordinary story pruning, even in a season with no active story. */
export function withLessonUses(s: GameState, uses?: UsedLesson[]): GameState {
  if (!uses?.length || !s.miniMissions.lessons) return s;
  const lessons = s.miniMissions.lessons.map(l => l.firstUse ? l : uses.find(u => u.runKey === l.runKey) ?? l);
  return {...s, miniMissions: {...s.miniMissions, lessons}};
}

const plays = {offload:'offload to support',kick:'long kick',step:'sidestep',fend:'fend','break-tackle':'tackle break'};
export function firstUseText(play: UsedLesson['firstUse']): string {
  return `First use · S${play.season} W${play.week} v ${play.opponent} · ${play.minute}:${String(play.second).padStart(2,'0')} · ${plays[play.kind]}`;
}

export function lessonReport(l: UsedLesson): string {
  return `${l.pupil.name} · ${TRAITS[l.skill].name} I · Taught by ${l.teacher.name} · ${firstUseText(l.firstUse)}`;
}
