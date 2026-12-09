import { ATTACK_CALLS, CHALLENGE_CALL_NAMES as names, CHALLENGE_RATINGS, DEFENCE_CALLS,
  DUEL_CALL_NAMES, DUEL_READS, REGULAR_CHALLENGE_CLASHES,
  type ChallengeActor, type ChallengeClash, type ChallengeEdition, type ChallengeProgress } from '../../data/individualChallengeRules';
import type { IndividualChallengeRecord } from '../../data/individualChallenges';
import { TRAITS } from '../../data/traits';
import { challengeTraitBonus } from '../../systems/individualChallengeEngine';
import { fmtMoney } from '../../utils/money';
import { el } from '../dom';

export const outcomeName = ['Stopped short', 'Held on the marker', 'Clean breakthrough'] as const;
export const paragraph = (text: string) => el('p', { text });

function duelReadTable(): HTMLElement {
  const th = (text: string, scope: 'col' | 'row') => el('th', { text, attrs: { scope } });
  return el('table', { class: 'duel-reads' },
    el('caption', { text: 'What beats what' }),
    el('thead', {}, el('tr', {}, th('Carry', 'col'), ...DEFENCE_CALLS.map(call => th(DUEL_CALL_NAMES[call], 'col')))),
    el('tbody', {}, ...ATTACK_CALLS.map(attack => el('tr', {}, th(DUEL_CALL_NAMES[attack], 'row'),
      ...DEFENCE_CALLS.map(defence => {
        const edge = DUEL_READS[attack][defence];
        return el('td', { text: edge === 'carry' ? 'Break' : edge === 'defend' ? 'Stop' : 'Even', attrs: { 'data-read': edge } });
      })))));
}

export function playGuide(duel: boolean): HTMLElement[] {
  return [
    paragraph('Outscore Mick’s crew in six clashes. You take turns carrying and tackling.'),
    paragraph(duel ? 'Tap a move to reveal both picks. Even picks come down to the players.' : 'Tap a move to reveal both picks and play the clash.'),
    paragraph('A break scores 2, a hold scores 1, and a stop scores 0 for the runner’s side.'),
    ...(duel ? [duelReadTable()] : []),
    paragraph('Tied after six? Break through against Big Mick on the bonus carry to win.'),
  ];
}

export function duelVerdict(clash: ChallengeClash): string | null {
  const read = clash.reasons.find(reason => reason.kind === 'read');
  if (!read) return null;
  if (read.edge === 'even') return 'Even picks · Players decide';
  const [winner, countered] = read.edge === 'carry' ? [clash.attack, clash.defence] : [clash.defence, clash.attack];
  return `${DUEL_CALL_NAMES[winner]} beats ${DUEL_CALL_NAMES[countered]}`;
}

export function abilities(actor: ChallengeActor, duel = false): HTMLElement {
  const labels = duel ? DUEL_CALL_NAMES : names;
  const label = { strength:'Strength',speed:'Speed',stamina:'Stamina',footyIQ:'Footy IQ' };
  const traits = (['power','angle','shoot'] as const).flatMap(call => {
    const bonus = challengeTraitBonus(actor,call);
    return bonus ? [paragraph(`${TRAITS[bonus.id].name} · +${bonus.bonus} to ${labels[call]}${duel ? ' when the calls are even' : ''}`)] : [];
  });
  return el('div',{class:'duel-abilities'},el('dl',{},...CHALLENGE_RATINGS.map(key =>
    el('div',{},el('dt',{text:label[key]}),el('dd',{text:String(actor.ratings[key])})))),...traits);
}
function lastClash(clash: ChallengeClash): string {
  const verdict = duelVerdict(clash);
  const labels = verdict ? DUEL_CALL_NAMES : names;
  const score = clash.bonus ? (clash.score === 2 ? 'bonus carry wins' : 'Mick retains the title')
    : `${clash.role === 'defend' ? 'crew' : 'your player'} +${clash.score}`;
  return `${labels[clash.attack]} against ${labels[clash.defence]}. ${outcomeName[clash.score]} · ${score}.`;
}
export function decided(progress: ChallengeProgress): string | null {
  if (progress.result || progress.clashIndex >= REGULAR_CHALLENGE_CLASHES) return null;
  const left = REGULAR_CHALLENGE_CLASHES - progress.clashIndex;
  const crewMax = progress.crewScore + 2 * Math.ceil(left / 2);
  const playerMax = progress.playerScore + 2 * Math.floor(left / 2);
  if (progress.playerScore > crewMax) return 'Title secured';
  if (progress.crewScore > playerMax) return 'Crew clinched the title';
  return null;
}
export function report(record: IndividualChallengeRecord, edition: ChallengeEdition, qualified: boolean, personal = false): HTMLElement {
  const panel = el('section',{class:'duel-receipt', attrs:{'data-challenge-podium':record.status}});
  if (record.status === 'cancelled' || record.status === 'interrupted') {
    panel.append(el('h3',{text:record.status === 'interrupted' ? 'Contest interrupted' : 'Entry cancelled'}),paragraph(`${record.participantName} · Season ${record.season}. ${record.reason ?? ''} No event award.`));
    return panel;
  }
  const contest = record.contest!;
  const won = contest.progress.result === 'won';
  const margin = contest.progress.playerScore - contest.progress.crewScore;
  panel.append(el('h3',{text:won ? edition.honour : 'The crew takes the title'}),
    paragraph(`${record.participantName} · Season ${record.season} · ${contest.progress.playerScore}–${contest.progress.crewScore}. Scoring margin ${margin > 0 ? '+' : ''}${margin}.`));
  if (contest.clashes.length === 7) panel.append(paragraph(`Bonus carry · ${outcomeName[contest.clashes[6]!.score]}.`));
  if (record.award) panel.append(el('strong',{text:'Settled on return'}),paragraph(`+${Math.round(record.award.xp.effectiveXp * 100) / 100} XP · ${fmtMoney(record.award.cash)} club purse · ${record.award.xp.newPoints} new level points.`));
  else panel.append(el('strong',{text:'Earned · payable on return'}),paragraph(`${edition.completionXp + (won ? edition.winnerXp : 0)} base XP · ${fmtMoney(won ? edition.winnerCash : 0)} club purse. Play the club interval to bring ${record.participantName} back before Week ${edition.returnWeek}.`));
  if (!personal && won && edition.id === 'showground') panel.append(paragraph(qualified ? "The club has earned permanent entry to Mick’s Invitational." : "Returning with the title will unlock Mick’s Invitational for your club."));
  panel.append(el('details',{},el('summary',{text:'Clash by clash'}),...contest.clashes.map((clash,i)=>paragraph(`${i+1}. ${lastClash(clash)}`))));
  return panel;
}
