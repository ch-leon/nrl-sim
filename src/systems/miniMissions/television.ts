// The fans pick (#1363). Three named reserves, two of them started, one
// documentary. It never runs the single-match TV effects of the ordinary reply.
import type { GameState, Player } from '../../core/state';
import type { MiniMissionEpisode, MiniMissionPerson, MiniMissionResult, MiniMissionRun, MiniMissionVote } from '../../data/miniMissions';
import { cardById } from '../../data/events';
import { POSITION_GROUPS } from '../../data/player';
import type { FeaturedKind } from '../../sim/events';
import { fmtMoney } from '../../utils/money';
import { stampMovement } from '../economy';
import { effectiveRating, isFieldable, LINEUP_SLOTS } from '../lineup';
import { clubReservations } from '../playerAvailability';
import { bookPlayerMovement } from '../playerCareer';
import { supporterChangeText } from '../supporters';
import { hasRecentMiniMissionSheets, regularMiniMissionGames, slotName, type MiniMissionMatch } from './facts';
import type { MiniMissionFact } from './progress';
import type { MiniMissionVariant } from './variants';

export const PROGRAMME_CASH = 5000;
/** Worth 180 supporters, less whatever the ceiling cuts off. */
export const PROGRAMME_REPUTATION = 6;
export const programmeReason = () => `event: ${cardById('tvFeature')!.title}`;

const person = ({id,name}: Player): MiniMissionPerson => ({id,name});

/** A genuine reserve has started neither of the last two games. */
function reserve(s: GameState, p: Player) {
  return !p.junior && !p.departed && isFieldable(p) && !s.miniMissions.sheets.some(sheet => sheet.starters.includes(p.id));
}

/** He started both games, has this spot now and is the better player there. */
function displaced(s: GameState, kid: Player, slot: number) {
  const [first,last] = s.miniMissions.sheets;
  const starter = s.squad.find(p => p.id === last?.starters[slot]);
  const position = LINEUP_SLOTS[slot];
  return starter && !starter.departed && isFieldable(starter) && first.starters.includes(starter.id)
    && POSITION_GROUPS[kid.position] === POSITION_GROUPS[position]
    && effectiveRating(starter,position) > effectiveRating(kid,position) ? starter : undefined;
}

/** The youngest faces get the votes. The order depends only on the squad, so
 * a reload can never publish a different three. */
function fanVotes(s: GameState): {kid: Player; starter: Player; slot: number}[] {
  const captain = s.miniMissions.sheets[1]?.captain;
  const away = new Set(clubReservations(s).map(r => r.playerId));
  const kids = s.squad.filter(p => reserve(s,p) && !away.has(p.id))
    .sort((a,b) => a.age - b.age || (a.id < b.id ? -1 : 1));
  const votes: {kid: Player; starter: Player; slot: number}[] = [];
  for (const kid of kids) {
    // Spread the pain. Two votes share a victim only when nobody else is left.
    const shared = (id: string) => Number(votes.some(v => v.starter.id === id));
    const best = LINEUP_SLOTS.flatMap((position,slot) => {
      const starter = displaced(s,kid,slot);
      return starter ? [{kid,starter,slot,fit:Number(position !== kid.position),
        gap:effectiveRating(starter,position) - effectiveRating(kid,position)}] : [];
    }).sort((a,b) => shared(a.starter.id) - shared(b.starter.id) || a.fit - b.fit
      || Number(a.starter.id === captain) - Number(b.starter.id === captain) || a.gap - b.gap)[0];
    if (best) votes.push({kid,starter:best.starter,slot:best.slot});
    if (votes.length === 3) break;
  }
  return votes;
}

/** What the programme would pay today. The supporter cap can cut it short. */
export function programmeReward(reputation: number) {
  const gain = Math.min(100,reputation + PROGRAMME_REPUTATION) - reputation;
  return {gain,text:`${fmtMoney(PROGRAMME_CASH)} · ${gain > 0 ? supporterChangeText(gain) : 'Supporters already at the limit'}`};
}

export const television: MiniMissionVariant = {
  options(s,base) {
    if (s.cardWeek || !hasRecentMiniMissionSheets(s)) return [];
    const picks = fanVotes(s);
    const games = regularMiniMissionGames(s).filter(f => f.slot! > s.week).sort((a,b) => a.slot! - b.slot!);
    if (picks.length < 3 || games.length < 3) return [];
    const [first,second,third] = picks.map(({kid,starter,slot},i): MiniMissionVote =>
      ({reserveId:kid.id,starterId:starter.id,slot,week:games[i].slot!}));
    const starters = [...new Set(picks.map(p => p.starter))];
    return [{...base,kind:'tvFeature',cost:0,people:[...picks.map(p => p.kid),...starters].map(person),votes:[first,second,third]}];
  },
  problem(s,t) {
    if (t.kind !== 'tvFeature' || s.cardWeek) return 'The camera crew has moved on.';
    const valid = hasRecentMiniMissionSheets(s) && t.votes.every(v => {
      const kid = s.squad.find(p => p.id === v.reserveId);
      return kid && reserve(s,kid) && displaced(s,kid,v.slot)?.id === v.starterId;
    });
    return valid ? null : 'The side has changed since the fans voted.';
  },
  reward(s) {
    return `${programmeReward(s.reputation).text} when the second vote counts. You don’t have to win.`;
  },
};

/** Watch today's voted man only if he actually runs out in the voted spot. */
export function featuredStarter(run: MiniMissionRun | null, match?: MiniMissionMatch): string | undefined {
  if (run?.terms.kind !== 'tvFeature') return;
  const vote = run.terms.votes[run.used];
  return vote && match?.sheet.starters[vote.slot] === vote.reserveId ? vote.reserveId : undefined;
}

/** The settled game supplies the score and opponent. Nothing here is guessed. */
export function filmEpisode(s: GameState, run: MiniMissionRun, match: MiniMissionMatch, fact: MiniMissionFact): MiniMissionEpisode | undefined {
  const {terms:t} = run;
  if (t.kind !== 'tvFeature' || fact.proof !== 'vote' || !fact.opponent) return;
  const {competitionId,fixtureId} = match.sheet;
  const vote = t.votes[run.used];
  const player = t.people.find(p => p.id === vote.reserveId);
  const game = regularMiniMissionGames(s).find(f => f.id === fixtureId && f.competitionId === competitionId);
  if (!player || !game?.result) return;
  const {homeScore,awayScore} = game.result;
  const score = game.homeId === s.clubId ? {us:homeScore,them:awayScore} : {us:awayScore,them:homeScore};
  return {runKey:t.runKey,season:s.season,week:game.slot!,competitionId,fixtureId,player,slot:vote.slot,opponent:fact.opponent,score,
    ...(match.involvement ? {involvement:match.involvement} : {})};
}

/** Settlement calls this once, on the change that closes the run. Supporters
 * land before the week's milestones are read. */
export function airProgramme(s: GameState, result: MiniMissionResult): GameState {
  if (result.phase !== 'complete' || result.terms.kind !== 'tvFeature') return s;
  const {gain,text} = programmeReward(s.reputation);
  const stamp = stampMovement(s,programmeReason());
  const paid = bookPlayerMovement(s,PROGRAMME_CASH,stamp.line,stamp);
  const reason = `The documentary went to air · ${text}`;
  return {...paid,reputation:s.reputation + gain,
    miniMissions:{...s.miniMissions,results:s.miniMissions.results.map(r => r === result ? {...r,reason} : r)}};
}

/** The payment this very slot made, for the ledger notice. */
export function programmePaid(before: GameState, after: GameState): number {
  const key = before.miniMissions?.active?.terms.runKey;
  const done = key && after.miniMissions.results.find(r => r.terms.runKey === key);
  return done && done.phase === 'complete' && done.terms.kind === 'tvFeature' ? PROGRAMME_CASH : 0;
}

export function runEpisodes(s: Pick<GameState,'miniMissions'>, runKey: string): MiniMissionEpisode[] {
  return s.miniMissions.episodes?.filter(e => e.runKey === runKey) ?? [];
}

const deeds: Record<FeaturedKind,string> = {
  tackle:'a tackle','big-hit':'a big hit','held-up':'held a man up over the line','run-down':'ran a man down',strip:'stripped the ball',
  intercept:'an intercept','charge-down':'a charge-down',dart:'a dart from dummy-half',step:'a sidestep',fend:'a fend',
  'break-tackle':'broke a tackle','line-break':'a line break',offload:'an offload',kick:'a kick','40-20':'a 40/20',
  regather:'regathered a kick',try:'a try',conversion:'a conversion','conversion-missed':'a missed conversion',
  'penalty-goal':'a penalty goal','penalty-goal-missed':'a missed penalty goal','field-goal':'a field goal',
  'field-goal-missed':'a missed field goal',error:'a knock-on','forward-pass':'a forward pass',drop:'a dropped ball',penalty:'gave away a penalty',
};

export function episodeText(e: MiniMissionEpisode) {
  const {us,them} = e.score;
  const play = e.involvement;
  const result = us > them ? 'Won' : us < them ? 'Lost' : 'Drew';
  return {
    title:`${e.player.name} · Started at ${slotName(e.slot)}`,
    game:`S${e.season} · Week ${e.week} v ${e.opponent} · ${result} ${us}–${them}`,
    // Not every start makes the cut. Say so, and let the sheet stand.
    play:play ? `First involvement · ${play.minute}:${String(play.second).padStart(2,'0')} · ${deeds[play.kind]}${play.receiver ? ` to ${play.receiver.name}` : ''}`
      : 'Nothing that stood was recorded. The team sheet and the score still count.',
  };
}
