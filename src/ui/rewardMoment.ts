// What you won or missed out on, and why: one card for cup ties, finals, missions and mini
// missions (docs/specs/reward-moments.md). A played cup tie shows it on the full-time card.
// Anything settled away from a match opens it once on the grounds, before the week's payout.
import { advanceInProgress } from '../core/advance';
import { bus } from '../core/events';
import { getActiveSlot } from '../core/save';
import { getState, stateInstallation, type GameState } from '../core/state';
import { careerNamespace } from '../core/storage/local';
import { settledMoments, type RewardArt, type RewardMoment, type RewardPrize } from '../systems/rewardMoments';
import { currencyIcon, gearIcon, pixelIcon } from './clubLoop';
import { activeScreen, button, closeModal, dialogOpen, el, openModal } from './dom';
import { honourIcon, honourStage } from './honoursArt';
import { isTutorialActive } from './tutorial';
import { MATCH_ACTIVE_CLASS } from './updatePrompt';
import './rewardMoment.css';

const FILL = { o: '#0b1220', y: '#ffd23f', g: '#c99a1e', s: '#e0a878', w: '#fff4dc', r: '#ff5a4f' };
const ICON = {
  // Two in the crowd, scarves up.
  supporters: ['r........r', 'rr.oooo.rr', '.rossssor.', '.rossssor.', '..oossoo..', '.oyyyyyyo.', 'oyyyyyyyyo', 'oygyyyygyo', 'oygyyyygyo', '.oooooooo.'],
  // A signed sheet.
  sponsor: ['.ooooooo..', '.owwwwwoo.', '.owgggwwo.', '.owwwwwwo.', '.owggggwo.', '.owwwwwwo.', '.owrwrrwo.', '.owwrwwwo.', '.oooooooo.', '..........'],
  player: ['...oooo...', '..osssso..', '..osssso..', '...osso...', '.oyyyyyyo.', 'oyywwwwyyo', 'osyyyyyyso', 'osowwwwoso', '..owoowo..', '..oo..oo..'],
  skill: ['....oo....', '...oyyo...', '..oyyyyo..', '.oyyyyyyo.', 'oyyyyyyyyo', 'ooogyygooo', '..ogyygo..', '..ogyygo..', '..ogyygo..', '..oooooo..'],
} as const;

function artOf(art: RewardArt): HTMLElement {
  switch (art.kind) {
    case 'cash': return currencyIcon('cash');
    case 'currency': return currencyIcon(art.currency);
    case 'gear': return gearIcon(art.id, { size: 48 });
    case 'trophy': return honourIcon('cup');
    default: return el('span', { class: 'nrl-loop-icon', html: pixelIcon(ICON[art.kind], FILL) });
  }
}

/** The prizes as tiles: gold and dropping in when won, grey and slipping away when missed. */
export function rewardPrizes(prizes: readonly RewardPrize[], outcome: RewardMoment['outcome']): HTMLElement {
  return el('div', { class: 'nrl-reward-prizes', attrs: { 'data-reward-prizes': outcome } },
    el('p', { class: 'nrl-reward-label', text: outcome === 'won' ? 'You won' : 'You missed out on' }),
    el('ul', {}, ...prizes.map((prize, i) => el('li', { attrs: { style: `--i:${i}` } },
      el('span', { class: 'nrl-reward-art', attrs: { 'aria-hidden': 'true' } }, artOf(prize.art)),
      el('span', { class: 'nrl-reward-text' }, el('strong', { text: prize.value }),
        ...(prize.label ? [' ', el('small', { text: prize.label })] : []))))));
}

export function rewardMomentEl(moment: RewardMoment): HTMLElement {
  return el('section', { class: 'nrl-reward', attrs: { 'data-reward-moment': moment.id, 'data-outcome': moment.outcome,
    ...(moment.trophy ? { 'data-trophy': '' } : {}) } },
  ...(moment.outcome === 'won' ? [el('div', { class: 'nrl-reward-burst', attrs: { 'aria-hidden': 'true' } },
    ...Array.from({ length: 14 }, (_, i) => el('i', { attrs: { style: `--i:${i};--d:${250 + (i * 5 % 7) * 70}ms` } })))] : []),
  ...(moment.trophy ? [honourStage('cup')] : []),
  el('div', { class: 'nrl-reward-say' },
    el('p', { class: 'nrl-reward-kicker', text: moment.kicker }),
    el('h2', { text: moment.title }),
    el('p', { class: 'nrl-reward-why', text: moment.why })),
  ...(moment.prizes.length ? [rewardPrizes(moment.prizes, moment.outcome)] : []),
  ...(moment.next ? [el('p', { class: 'nrl-reward-next', text: moment.next })] : []));
}

/** Play the card's entrance, once. The styles leave it still under reduced motion. */
export function revealReward(node: HTMLElement): void {
  node.setAttribute('data-revealed', '');
  if (node.hasAttribute('data-trophy')) node.classList.add('nrl-season-reveal');
}

const LOOK_AGAIN_MS = 400;
let waiting: RewardMoment[] = [];
let owner: string | undefined;
let timer: ReturnType<typeof setTimeout> | undefined;

/** Whose cards are waiting. Choosing next season's league and other saved choices install
 * a new state for the same career, so its cards must outlive the installation. */
function careerOf(s: GameState): string {
  const career = s.competitions?.leagueCareer;
  return JSON.stringify([careerNamespace(), getActiveSlot(), career ? [career.scheduleSeed, career.clubId] : stateInstallation()]);
}

/** A card is about to open: the week's payout lets it go first. */
export function rewardMomentsWaiting(): boolean {
  return waiting.length > 0 && owner === careerOf(getState());
}

function look(): void {
  timer = undefined;
  if (!rewardMomentsWaiting() || getState().sacked) { waiting = []; return; }
  // A test build's multi-week skip runs on; what settled off the field opens on one card at the end.
  if (advanceInProgress() || document.body.classList.contains(MATCH_ACTIVE_CLASS) || dialogOpen() || activeScreen() !== null || isTutorialActive()) {
    timer = setTimeout(look, LOOK_AGAIN_MS);
    return;
  }
  const moments = waiting;
  waiting = [];
  openRewardMoments(moments);
}

export function openRewardMoments(moments: readonly RewardMoment[]): HTMLElement {
  const cards = moments.map(rewardMomentEl);
  const back = button('Back to club', closeModal, { class: 'nrl-btn-primary' });
  back.setAttribute('data-reward-close', '');
  const go = moments.length === 1 ? moments[0]!.go : undefined;
  const more = go && button(go.label, () => { closeModal(); bus.emit('ui:openScreen', { id: go.screen }); }, { class: 'nrl-btn-outline' });
  const modal = openModal(el('div', { class: 'nrl-reward-card', attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': moments.map(m => m.title).join(', ') } },
    el('div', { class: 'nrl-reward-list' }, ...cards),
    el('div', { class: 'nrl-reward-actions' }, ...(more ? [more] : []), back)), { class: 'nrl-reward-modal', initialFocus: back, closeOnEscape: true });
  cards.forEach(revealReward);
  return modal;
}

/** A settled, saved week opens its card. Reloading or reopening a career never replays one. */
export function initRewardMoments(): () => void {
  if (typeof document === 'undefined') return () => {};
  const settled = (before: GameState): void => {
    const career = careerOf(getState());
    if (owner !== career) waiting = [];
    owner = career;
    waiting.push(...settledMoments(before, getState()));
    if (waiting.length) timer ??= setTimeout(look, 0);
  };
  const off = bus.on('league:fixtures-settled', ({ before }) => settled(before));
  return () => { off(); clearTimeout(timer); timer = undefined; waiting = []; };
}
