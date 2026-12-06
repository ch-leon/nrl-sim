// The same speaker in the existing channels; presentation only, never saved.
import { coachFaceDataUrl } from '../art/coachFace';
import { el } from './dom';
import type { WeekSummary } from './weekSummary';

export const COACH_NAME = 'Mick Dorney';
export const COACH_ROLE = 'Football manager';

export const SUMMARY_REMARKS = {
  loss: 'The books copped a hiding. Check the costs before you spend again.',
  injury: "We've got injuries. Check the lineup before the boys run out again.",
  worried: "The board wants to see progress. Start with the goal that's furthest off the mark.",
  watching: "The board's got an eye on us. Keep those season goals handy.",
  good: "We're ahead on the books. Don't shout the bar with it. Lean weeks are coming.",
  quiet: 'Quiet week. Keep the paddock honest and the bills paid.',
} as const;

/** A heavy loss costs at least as much as all the week's income (minimum $5k). */
export function summaryRemark(v: WeekSummary): string {
  if (v.net <= -Math.max(5_000, v.moneyIn)) return SUMMARY_REMARKS.loss;
  if (v.injuries.length) return SUMMARY_REMARKS.injury;
  if (v.board.mood === 'worried') return SUMMARY_REMARKS.worried;
  if (v.board.mood === 'watching') return SUMMARY_REMARKS.watching;
  if (v.net > 0) return SUMMARY_REMARKS.good;
  return SUMMARY_REMARKS.quiet;
}

export const EVENT_COMMENTS: Readonly<Record<string, string>> = {
  billboardSponsor: 'Five grand for a billboard on the hill. Easy money. Just don\'t be surprised when the fans have opinions.',
  starPayRise: 'He\'ll get over the meeting. That extra 15% is on the books every week.',
  tvFeature: 'First carry\'s still got to be a good one. Cameras won\'t help with that.',
  fanDay: 'The regulars turn up in the rain for us. Check we\'ve got enough in the tin to put a feed on.',
  charityGala: 'Send him if we can spare him. A few words from a footy player can make a kid\'s week.',
  homesick: 'You can tell a kid to toughen up. He\'ll still go home to an empty flat.',
  veteranMentor: 'The young blokes listen when an old head shows them how. He remembers being last in line.',
  preseasonCamp: 'Ten grand\'s a fair bit. Make sure the boots get packed before the thongs.',
  radioGaffe: 'Breakfast radio\'s forgotten it already. The refs have to see us next week.',
  merchDeal: 'If we can wait for the cash, count the weeks before you sign.',
  stormDamage: 'A patch will get us through today. The boys still have to train on it tomorrow.',
  councilClinics: 'Three grand for a bit of coaching. Remember it\'s their one day off.',
  specialistCoach: 'Eight grand on a young fella. Make sure he\'s the sort who\'ll do the extras after the coach goes home.',
  shortsSponsor: 'We get paid when we win. Either way, we\'ve still got pizza on our backsides.',
  unhappyTalk: 'Hear him out before the whole shed starts guessing what\'s wrong.',
  foodTruck: 'It\'s regular rent. Have a word with the canteen crew before you give away their spot.',
  rivalUnsettled: 'Know where he fits in our side before you pay to get him out of theirs.',
  nightOut: 'It\'s the night before footy. If he goes, tell him when you expect him back.',
  nightClip: 'I\'d leave the singing alone. I\'d be asking who thought it needed to go online.',
  pressSpray: 'He\'s bought himself a bit of airtime. We don\'t have to give him any of ours.',
  sponsorJitters: 'Pick up the phone. Leaving them on read keeps the whole shed guessing.',
  matchDayStorm: 'The diehards will get here in anything. Have a look at what you\'re asking them to walk through.',
  captainFuming: 'He can be filthy in here. Once he\'s in front of a camera, it\'s our problem too.',
  jetSki: 'It\'s his day off. It\'s our cap in the photo.',
  missedCurfew: 'Find out how he missed curfew. Then make sure he knows why we have one.',
  dodgyTattoo: 'He\'ll be wearing it a fair bit longer than the boys will be laughing.',
  baliTrip: 'The boys have earned a break. Do a headcount before they come home.',
  baliHangover: 'The sponsor\'s already seen the footage. Give them a reason to pick up next time.',
};

/** Compact enough for a tutorial bar, with the role available to assistive tools. */
export function coachLine(text: string, opts: { class?: string } = {}): HTMLElement {
  ensureCoachStyles();
  return el('div', { class: `nrl-coach-line${opts.class ? ` ${opts.class}` : ''}`, attrs: { 'data-coach-line': '' } },
    el('img', { class: 'nrl-coach-face', attrs: { src: coachFaceDataUrl(), alt: '', width: '32', height: '32' } }),
    el('div', { class: 'nrl-coach-copy' },
      el('b', { class: 'nrl-coach-name', text: COACH_NAME, attrs: { title: COACH_ROLE } }),
      el('span', { class: 'nrl-coach-text', text })));
}

function ensureCoachStyles(): void {
  if (document.getElementById('nrl-coach-styles')) return;
  const style = document.createElement('style');
  style.id = 'nrl-coach-styles';
  style.textContent = `
.nrl-coach-line { display: flex; align-items: center; gap: 8px; min-width: 0; font-size: 0.8125rem; line-height: 1.3; }
.nrl-coach-face { width: 32px; height: 32px; flex: 0 0 32px; image-rendering: pixelated; }
.nrl-coach-copy { min-width: 0; overflow-wrap: anywhere; }
.nrl-coach-name { color: var(--nrl-accent, #ff6b1a); margin-right: 0.5em; }
.nrl-coach-text { color: var(--nrl-text-2, #c8cdd8); }
.nrl-event-story > .nrl-coach-line { margin: 6px 0; }
/* The existing summary body scrolls; its two actions stay outside that scroll. */
.nrl-summary-modal .nrl-modal-scroll:has(.nrl-summary) { display: flex; flex-direction: column; overflow: hidden; }
.nrl-summary { display: flex; flex-direction: column; min-height: 0; overflow: hidden; }
.nrl-summary > h2, .nrl-summary > .nrl-coach-line, .nrl-summary > .nrl-decisions-actions { flex-shrink: 0; }
.nrl-summary > .nrl-coach-line { margin-bottom: 4px; }
.nrl-summary-cols { min-height: 0; overflow-y: auto; }
/* 956×330 (#610): the title and his line share a row, clear of the ✕. The 36px that frees is what an
   ordinary week's lists were short by: "INJURIES & BANS" and "BOARD: HAPPY" showed with their lines hidden.
   Not on a narrow phone (568px), where his line beside the title wraps to more than it saves. */
@media (max-height: 340px) and (min-width: 640px) {
  .nrl-summary { display: grid; grid-template-columns: auto minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr) auto; column-gap: 12px; }
  .nrl-modal-has-x > .nrl-modal-scroll > .nrl-summary > h2:first-child { padding-right: 0; }
  .nrl-summary > .nrl-coach-line { padding-right: 44px; }
  .nrl-summary > .nrl-summary-cols, .nrl-summary > .nrl-decisions-actions { grid-column: 1 / -1; }
}
`;
  document.head.appendChild(style);
}
