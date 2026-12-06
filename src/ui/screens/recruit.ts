import { careerActionClock } from '../../core/season';
import { discoveredFreeAgents, missionFinds } from '../../systems/playerCareer';
// src/ui/screens/recruit.ts — free-agency browser screen (BAK-179, WU-9; SuperCOOKED 34).
// Renders the available free agents as a table, filtered by position group, each with
// his face, age, traits or what he grows to, stars, fee and cap, and SIGN inline.
// Built on the DOM UI kit (src/ui/dom.ts). No Phaser imports. Also exports the
// pieces the squad screens share: their stylesheet, the trait chips, the fitness
// bar and the ▾ menu button.

import { el, button, closeModal, ensureStyles, guardDoubleTap, hintScroll, openModal, openScreen, screenHead, segmented } from '../dom';
import { getState, type GameState, type Player, type TraitInstance } from '../../core/state';
import { TRAITS, headlineTrait, traitLabel } from '../../data/traits';
import { bus } from '../../core/events';
import { RECRUIT_VIEW_KEY } from '../../core/storageKeys';
import { POSITION_GROUPS, overallRating, playerStars, type PositionGroup } from '../../data/player';
import { potentialStars } from '../../systems/potential';
import { kitFromColors } from '../../art/match/kit';
import { portraitDataUrl } from '../../art/portrait';
import { ensurePartsStyles, starsEl, starsLabel } from '../parts';
import {
  scoutFeeDiscount, signingFee, signingFeeBasis, weeksToPoolRefresh,
} from '../../systems/freeagency';
import { capRoomFor, commitment, publishedCap, salaryDemand } from '../../systems/cap';
import { signWithUndo } from '../../systems/undo';
import { SQUAD_CAP } from '../../config';
import { POSITION_SHORT } from '../../systems/lineup';
import { openPlayerPage, positionLabel } from './player';
import { squadTabs } from './squad';
import { recruitShortlist } from '../recruitShortlist';
import { isFacilityOpen, unlockReason } from '../../systems/unlocks';
import { weeklyIncome } from '../../systems/economy';
import { fmtMoney, fmtMoneyShort } from '../../utils/money';
import { clubLoopOn } from '../../systems/clubLoop';
import { REFRESH_PRICE_STEP, refreshesUsed, refreshNewFaces, refreshPrice, scoutOfficeLevel, type RefreshPreview } from '../../systems/recruitRefresh';
import { captureRefreshPreview, confirmRefresh, refreshHeldProblem } from '../../systems/recruitRefreshCommit';
import { currencyAmount, ensureLoopStyles } from '../clubLoop';
import { ensureDrillStyles } from './drills';
import { cardFace, ensureCardPartStyles, priceBadge, type CardPrice } from '../cards';

// ── Shared screen styling ───────────────────────────────────────────────────
// Injected once alongside the base kit CSS (which holds the sheet, the
// buttons, the segmented control). The squad and recruit tables, their chips,
// the fitness bar and the ▾ menus (3d, 3g).

const SCREEN_STYLE_ID = 'nrl-wu9-styles';

export function ensureScreenStyles(): void {
  ensureStyles();
  if (document.getElementById(SCREEN_STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = SCREEN_STYLE_ID;
  style.textContent = SCREEN_CSS;
  document.head.appendChild(style);
}

const SCREEN_CSS = `
/* The header row (3d, 3e, 3g): Squad's segments, a summary line, the tools on the right. */
.nrl-sq .nrl-screen-head { gap: 10px; margin-bottom: 6px; }
/* The summary gives way (ellipsis, or two lines on a narrow phone); the segments and the tools never do. */
.nrl-sq .nrl-screen-titles { align-items: center; flex: 1 1 auto; }
.nrl-sq .nrl-screen-tools { flex: 0 0 auto; max-width: 60%; }
@media (max-width: 760px) {
  .nrl-sq .nrl-screen-sub { white-space: normal; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; font-size: 0.75rem; line-height: 1.3; }
  .nrl-sq-tabs > .nrl-btn { padding: 0 10px; font-size: 0.9375rem; }
  .nrl-sq .nrl-screen-tools > .nrl-btn { padding: 0 10px; font-size: 0.875rem; }
}
.nrl-sq-tabs > .nrl-btn { padding: 0 14px; }
.nrl-sq .nrl-screen-tools > .nrl-btn { min-height: 38px; padding: 0 12px; border-radius: 8px; font-size: 0.9375rem; }
@media (pointer: coarse) { .nrl-sq .nrl-screen-tools > .nrl-btn { min-height: 44px; } }
/* A table in a sheet: a column-head row that holds still, and rows that scroll. */
.nrl-grid-head {
  flex: 0 0 auto;
  display: grid;
  align-items: center;
  height: 22px;
  font-family: var(--nrl-f-label);
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--nrl-muted);
  white-space: nowrap;
}
.nrl-grid-head > *, .nrl-row > * { min-width: 0; }
.nrl-grid-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 0; padding-bottom: 0; }
.nrl-row {
  pointer-events: auto;
  display: grid;
  align-items: center;
  min-height: 30px;
  border-top: 1px solid var(--nrl-button);
  font-size: 0.8125rem;
  color: var(--nrl-text);
  white-space: nowrap;
}
/* 956×330: the segments' track hugs its 44px buttons, the gaps close up and the column heads are 20, so four rows show (dom.ts). */
@media (max-height: 340px) {
  .nrl-sq .nrl-screen-head { margin-bottom: 4px; }
  .nrl-seg.nrl-sq-tabs { padding: 0; }
  .nrl-grid-head { height: 20px; }
}
.nrl-row.nrl-card-open { cursor: pointer; }
@media (hover: hover) and (pointer: fine) { .nrl-row.nrl-card-open:hover { background: rgba(255, 255, 255, 0.04); } }
.nrl-row.nrl-card-open:active { background: rgba(255, 255, 255, 0.04); }
.nrl-card-open:focus-visible { outline: 2px solid var(--nrl-accent); outline-offset: -2px; }
/* Tappable rows are a finger tall on a touch screen. */
@media (pointer: coarse) { .nrl-row.nrl-card-open { min-height: 44px; } }
/* The name, then a knock or a ban in red, then the traits as chips. The name keeps its width (#614: the
   list is where players are told apart); the chips give way, folding into "+n" (traitChips, fitChips). */
.nrl-row-who { display: flex; align-items: center; gap: 6px; overflow: hidden; padding-right: 6px; }
.nrl-row-name { flex: 0 0 auto; max-width: 100%; font-weight: 500; overflow: hidden; text-overflow: ellipsis; }
/* A name too long for its dot, its note and the "+n" beside it gives them the room. */
.nrl-row-who[data-tight] > .nrl-row-name { flex-shrink: 1; min-width: 3em; }
.nrl-row-note { flex: 0 0 auto; font-size: 0.6875rem; color: var(--nrl-neg); }
.nrl-row-dot { flex: 0 0 auto; width: 8px; height: 8px; border-radius: 4px; background: var(--nrl-alert); }
.nrl-chip {
  flex: 0 0 auto;
  font-family: var(--nrl-f-label);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  line-height: 16px;
  padding: 0 5px;
  border-radius: 4px;
  background: var(--nrl-button);
  color: var(--nrl-text-2);
  cursor: help;
}
.nrl-chip-bad { color: var(--nrl-neg); }
.nrl-chip-academy { color: var(--nrl-accent); }
.nrl-row-pos { font-family: var(--nrl-f-label); font-size: 0.9375rem; font-weight: 600; }
.nrl-row .nrl-num { font-weight: 500; }
.nrl-row .nrl-row-ovr { font-weight: 600; }
/* #600: the rating ("4½★ 76") ends on one line down its column, a clear gap before the next; so does its head. */
.nrl-grid-head > .nrl-col-ovr, .nrl-row > .nrl-row-ovr { text-align: right; padding-right: 0.625rem; }
.nrl-row-dim { color: var(--nrl-text-2); font-size: 0.75rem; }
.nrl-row-attn { color: var(--nrl-accent); }
.nrl-row-bad { color: var(--nrl-neg); }
/* Fitness: a 72×5 bar and the %, green 85+, amber 65+, else red. */
.nrl-fit { display: flex; align-items: center; gap: 8px; }
.nrl-fit-bar { flex: 0 0 auto; width: 72px; height: 5px; border-radius: 3px; background: var(--nrl-button); overflow: hidden; }
.nrl-fit-bar > span { display: block; height: 100%; }
.nrl-fit-pct { font-family: var(--nrl-f-num); font-size: 0.75rem; }
/* 3d Squad: # · PLAYER · POS · OVR · FITNESS · TO, then wage and morale where the sheet has room.
   OVR is rem, not px (#600): "4½★ 76" is 47px at Normal and grows with Settings › Text size. The track is
   3.25rem for the text (room for a wider ★ from a fallback font) and the gap after it; the name gives up the room. */
.nrl-squad .nrl-grid-head, .nrl-squad .nrl-row { grid-template-columns: 32px minmax(0, 1fr) 52px 3.875rem 130px 64px 84px 84px; }
@media (max-width: 760px) {
  .nrl-squad .nrl-grid-head, .nrl-squad .nrl-row { grid-template-columns: 32px minmax(0, 1fr) 44px 3.875rem 118px 56px; }
  .nrl-squad .nrl-sq-wide { display: none; }
}
.nrl-squad-no { color: var(--nrl-muted); }
/* SuperCOOKED 34 Recruit: face · PLAYER (name, then age and traits) · POS · RATING · FEE · CAP / SEASON · action. */
.nrl-recruit { --nrl-recruit-cols: 36px minmax(0, 1fr) 2.75rem 5.25rem 4.75rem 5.25rem 6.5rem; }
.nrl-recruit .nrl-grid-head, .nrl-recruit .nrl-row { grid-template-columns: var(--nrl-recruit-cols); column-gap: 8px; }
@media (max-width: 760px) { .nrl-recruit { --nrl-recruit-cols: 30px minmax(0, 1fr) 2.25rem 4.6rem 4.25rem 4.5rem 6rem; } .nrl-recruit .nrl-grid-head, .nrl-recruit .nrl-row { column-gap: 5px; } }
html[data-text-size] .nrl-recruit { --nrl-recruit-cols: 30px minmax(0, 1fr) 2.6rem 4.4rem 4.5rem 4.5rem 6.5rem; }
.nrl-recruit .nrl-grid-head { font-size: 0.6875rem; height: 16px; }
.nrl-recruit .nrl-row { min-height: 44px; box-sizing: border-box; }
/* The filter gives way first (it scrolls sideways, #611); Squad / Recruit and Sort never do. */
.nrl-recruit .nrl-screen-titles { min-width: 0; }
.nrl-recruit .nrl-sq-tabs { flex-shrink: 0; }
.nrl-recruit .nrl-screen-head { margin-bottom: 2px; }
.nrl-sq .nrl-recruit-sub { flex: 0 0 auto; margin: 0 0 2px; font-size: 0.75rem; line-height: 1.25; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.nrl-recruit-face { width: 28px; height: 32px; border-radius: 6px; background: var(--nrl-raised); image-rendering: pixelated; }
.nrl-recruit-who { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.nrl-recruit-name { display: flex; align-items: center; gap: 6px; min-width: 0; }
.nrl-recruit-name > .nrl-row-name { flex: 0 1 auto; min-width: 3em; overflow: hidden; text-overflow: ellipsis; font-size: 0.875rem; font-weight: 600; }
.nrl-recruit-line { font-size: 0.6875rem; color: var(--nrl-muted); padding-right: 0; }
.nrl-recruit-grows { color: var(--nrl-pos); flex: 0 0 auto; }
.nrl-recruit-reach { font-size: 0.6875rem; color: var(--nrl-alert); white-space: normal; }
.nrl-recruit .nrl-row .nrl-num { font-size: 0.75rem; }
.nrl-recruit .nrl-recruit-fee { font-weight: 700; }
/* The position filter: All, then each group with its count (SuperCOOKED 34). */
.nrl-recruit-groups { flex: 0 1 auto; min-width: 0; }
.nrl-recruit-groups > .nrl-btn { padding: 0 11px; font-size: 0.875rem; white-space: nowrap; }
@media (max-width: 760px) { .nrl-recruit-groups > .nrl-btn { padding: 0 8px; font-size: 0.8125rem; } }
.nrl-recruit-pool-switch { display: inline-flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; flex: 0 0 auto; padding: 0 8px; }
.nrl-btn.nrl-recruit-pool-switch:disabled { opacity: 1; box-shadow: none; }
.nrl-recruit-view, .nrl-recruit-scouts-help { font: 600 0.6875rem/1.1 var(--nrl-f-body); color: var(--nrl-text-2); letter-spacing: 0; text-transform: none; }
.nrl-recruit-pool-action { font-size: 0.8125rem; }
.nrl-recruit-scouts-help[hidden], .nrl-recruit-pool-action[hidden] { display: none; }
/* SEND THE SCOUTS (#994), beside Sort: its label, then the price, or why it can't go (.nrl-btn-why). */
.nrl-sq .nrl-screen-tools > .nrl-btn.nrl-recruit-scouts { display: inline-flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; padding: 2px 10px; line-height: 1.1; }
.nrl-recruit-scouts-price { display: inline-flex; font-family: var(--nrl-f-body); font-size: 0.6875rem; font-weight: 600; letter-spacing: 0; text-transform: none; }
.nrl-recruit-scouts-price[hidden] { display: none; }
/* A face the scouts just brought: marked until the screen closes. */
.nrl-chip-new { color: var(--nrl-pos); }
/* A Bush Bus recruit (#998): who found him, by surname so the name keeps its room. The name gives way
   first (to its 3em); then the chip cuts with an ellipsis rather than leave the name cell. */
.nrl-recruit-name > .nrl-chip-found { color: var(--nrl-accent); white-space: nowrap; flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
/* So large the chip's share is under a layout unit until the name is at its floor (a share would cut it). */
.nrl-recruit-name-found > .nrl-row-name { flex-shrink: 100000; }
.nrl-scouts-line { margin: 0; font-size: 0.875rem; line-height: 1.35; color: var(--nrl-text-2); flex: 0 0 auto; }
/* 956×330: the column heads (decorative; each cell says what it is) give their line to a fourth row. */
@media (max-height: 340px) {
  .nrl-recruit .nrl-grid-head { display: none; }
  .nrl-recruit .nrl-screen-head { margin-bottom: 0; }
}
/* Written in caps already, so a sum keeps its small k ("NEED $18k"). */
.nrl-row .nrl-row-action { min-height: 36px; min-width: 0; width: 100%; padding: 0 6px; border-radius: 8px; font-size: 0.875rem; text-transform: none; }
/* #389: a finger's height on a touch screen; the row is 44 tall already. */
@media (pointer: coarse) { .nrl-row .nrl-row-action { min-height: 44px; } }
/* Can't sign: the label says why (NEED $18k, SQUAD FULL), raised and amber, not faded (SuperCOOKED 34). */
.nrl-row .nrl-row-action:disabled { background: var(--nrl-raised); color: var(--nrl-neg); border-color: transparent; opacity: 1; }
/* The ▾ menus (sort, training): a tray under their button, over the table. */
.nrl-pop {
  position: absolute;
  z-index: 5;
  display: grid;
  gap: 4px;
  padding: 6px;
  background: var(--nrl-raised);
  border-radius: 12px;
  box-shadow: var(--nrl-shadow-tray);
  max-width: calc(100% - 28px);
  box-sizing: border-box;
}
.nrl-pop > .nrl-btn { min-height: 40px; border-radius: 8px; font-size: 0.9375rem; padding: 0 12px; text-align: left; }
@media (pointer: coarse) { .nrl-pop > .nrl-btn { min-height: 44px; } }
.nrl-pop-note { grid-column: 1 / -1; font-size: 0.75rem; line-height: 1.35; color: var(--nrl-text-2); padding: 2px 4px 0; white-space: normal; }

.nrl-recruit .nrl-recruit-layout { flex: 0 0 auto; }
.nrl-recruit .nrl-recruit-layout > .nrl-btn { min-width: 44px; min-height: 44px; padding: 0 8px; }
.nrl-recruit-cards .nrl-screen-head { flex-wrap: wrap; gap: 4px 8px; }
.nrl-recruit-cards .nrl-screen-head > .nrl-screen-titles { display: contents; }
.nrl-recruit-cards .nrl-sq-tabs { order: -3; }
.nrl-recruit-cards .nrl-recruit-layout { order: -2; margin-right: auto; }
.nrl-recruit-cards .nrl-recruit-groups { order: -1; flex: 0 1 auto; flex-wrap: wrap; overflow: visible; }
.nrl-recruit-cards .nrl-screen-head > .nrl-screen-tools {
  flex: 0 1 auto; max-width: 100%; flex-wrap: wrap; overflow: visible; gap: 4px 8px;
}
.nrl-recruit-cards .nrl-screen-tools > :first-child { margin-left: 0; }
.nrl-recruit-cards .nrl-screen-head .nrl-btn, .nrl-recruit-signbar .nrl-btn { min-height: 44px; min-width: 44px; }
.nrl-recruit-cards .nrl-screen-head .nrl-recruit-scouts { max-width: 100%; white-space: normal; }
.nrl-recruit-cards .nrl-recruit-sub { white-space: normal; display: block; }
.nrl-recruit-browser { flex: 1 1 auto; min-height: 0; overflow: hidden auto; overscroll-behavior: contain; }
.nrl-recruit-card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 148px), 1fr));
  justify-items: center; align-items: start; gap: 16px 8px; padding: 16px 6px 10px;
  overflow: visible; -webkit-mask-image: none; mask-image: none;
}
.nrl-recruit-card-grid .nrl-screen-empty { grid-column: 1 / -1; }
.nrl-recruit-card-grid .nrl-recruit-art-label { padding: 0; background: none; color: inherit; font: inherit; }
.nrl-recruit-card-badges .nrl-chip { max-width: 100%; white-space: normal; }
.nrl-recruit-signbar { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; padding-top: 4px; border-top: 1px solid var(--nrl-line); }
.nrl-recruit-signbar[hidden] { display: none; }
.nrl-recruit-signbar-name { font-weight: 700; }
.nrl-recruit-signbar-deal { flex: 1 1 13rem; overflow-wrap: anywhere; }
.nrl-recruit-signbar-fee { color: var(--nrl-text-2); font-size: 0.75rem; }
.nrl-recruit-signbar-actions { display: flex; flex-wrap: wrap; gap: 4px 8px; }
.nrl-recruit-signbar-actions .nrl-btn { display: inline-flex; align-items: center; gap: 4px; padding: 0 10px; }
.nrl-recruit-signbar-actions .nrl-btn:disabled { background: var(--nrl-raised); color: var(--nrl-neg); opacity: 1; text-transform: none; }
/* The Recruit tutorial normally docks at the foot. Keep it clear of the selected player's actions. */
#ui-root:has(> .nrl-recruit-cards .nrl-recruit-signbar:not([hidden])) .nrl-tutorial-bubble[data-step="recruit"] {
  top: calc(var(--nrl-hud-h, 0px) + var(--nrl-safe-t) + 4px); bottom: auto;
}
@media (min-width: 540px) and (max-height: 480px) {
  .nrl-recruit-cards .nrl-recruit-groups { order: 1; }
}
/* The List header keeps its controls on the sheet when the full pool adds Sort. */
@media (max-width: 900px) {
  .nrl-recruit-list-wrap .nrl-screen-head { flex-wrap: wrap; gap: 4px 8px; }
  .nrl-recruit-list-wrap .nrl-screen-head > .nrl-screen-titles { display: contents; }
  .nrl-recruit-list-wrap .nrl-recruit-groups { order: 1; flex-wrap: wrap; overflow: visible; }
  .nrl-recruit-list-wrap .nrl-screen-tools { flex: 0 1 auto; max-width: 100%; flex-wrap: wrap; overflow: visible; }
  .nrl-recruit-list-wrap .nrl-screen-tools > :first-child { margin-left: 0; }
}
@media (max-width: 539px) {
  .nrl-recruit .nrl-screen-head { flex-wrap: wrap; gap: 4px 8px; }
  .nrl-recruit .nrl-screen-head > .nrl-screen-titles { flex-wrap: wrap; flex-basis: 100%; gap: 4px 8px; }
  .nrl-recruit .nrl-screen-head > .nrl-screen-tools { max-width: 100%; }
  .nrl-recruit-cards .nrl-recruit-groups { flex-basis: 100%; }
}
`;

// ── Formatting helpers ──────────────────────────────────────────────────────

/** Badge label + tooltip for a levelled trait (BAK-208 §3): its full name (#349 S3). Traits with a downside render in a warning tint. */
export function traitBadge(t: TraitInstance): { label: string; tip: string; bad: boolean } {
  const def = TRAITS[t.id];
  return { label: traitLabel(t), tip: `${traitLabel(t)}: ${def.blurb}`, bad: def.bad ?? false };
}

/** The most trait chips a row shows (#614); the rest fold into a "+n" chip. */
export const CHIPS_SHOWN = 2;

/** A row's traits in two: the first `room` to show as chips, and the rest for the "+n" chip (#614). Pure. */
export function foldTraits<T>(traits: readonly T[], room: number = CHIPS_SHOWN): { shown: T[]; folded: T[] } {
  const n = Math.max(0, Math.min(room, traits.length));
  return { shown: traits.slice(0, n), folded: traits.slice(n) };
}

/**
 * The "+n" chip (#614): "+2", and the folded traits by name for its tip, its toast and a screen
 * reader ("2 more traits: …"; with no chip showing beside it, "4 traits: …"). Pure.
 */
export function moreTraits(folded: readonly string[], shown: number): { label: string; tip: string } {
  const n = folded.length;
  return { label: `+${n}`, tip: `${n} ${shown > 0 ? 'more ' : ''}trait${n === 1 ? '' : 's'}: ${folded.join(', ')}` };
}

/** Show the first `room` of a row's trait chips and fold the rest into `more`, red when one folded has a downside. */
function foldChips(chips: readonly HTMLElement[], more: HTMLElement, room: number): void {
  const { shown, folded } = foldTraits(chips, room);
  for (const c of shown) c.hidden = false;
  for (const c of folded) c.hidden = true;
  const { label, tip } = moreTraits(folded.map((c) => c.textContent ?? ''), shown.length);
  more.hidden = folded.length === 0;
  more.textContent = label;
  more.setAttribute('title', tip);
  more.setAttribute('aria-label', tip);
  more.classList.toggle('nrl-chip-bad', folded.some((c) => c.classList.contains('nrl-chip-bad')));
}

/**
 * A player's traits as chips; a tap on one says what it does (see {@link tableRow}).
 * {@link CHIPS_SHOWN} show; the rest are folded into the "+n" chip after them (#614),
 * so four traits do not squeeze the name out of its cell.
 */
export function traitChips(p: Player): HTMLElement[] {
  const chips = p.traits.filter((t) => t.id in TRAITS).map((t) => {
    const b = traitBadge(t);
    // Not a button: Chrome on Android snaps a tap near a button onto it, so a tap on
    // the name would read out the trait. The row's click handler tells them apart.
    return el('span', { class: `nrl-chip${b.bad ? ' nrl-chip-bad' : ''}`, text: b.label, attrs: { title: b.tip, 'data-trait': t.id } });
  });
  if (chips.length === 0) return chips;
  const more = el('span', { class: 'nrl-chip', attrs: { 'data-trait-more': '' } });
  foldChips(chips, more, CHIPS_SHOWN);
  return [...chips, more];
}

/**
 * Fold the chips a row has no room for (#614). The name keeps its width, so beside a long name
 * or at a larger text size fewer than {@link CHIPS_SHOWN} fit: the last one showing joins the
 * "+n" rather than be cut off at the cell's edge (Squad) or wrap onto the next row (Recruit,
 * whose cell wraps). Every row is read, then the tight ones are written, so a pass costs one
 * layout; a row needs a pass for each chip it gives up. Call it once the rows are on the page.
 */
export function fitChips(list: HTMLElement): void {
  const cells = Array.from(list.querySelectorAll<HTMLElement>('.nrl-row-who'));
  if (cells.length === 0 || typeof getComputedStyle !== 'function') return; // no layout (the tests' DOM)
  const pad = parseFloat(getComputedStyle(cells[0]!).paddingRight) || 0;
  // Tight: what it shows runs past the cell's edge, or out of the foot of its row.
  const tight = (who: HTMLElement): boolean => {
    const right = who.getBoundingClientRect().right - pad + 0.5;
    const foot = who.parentElement!.getBoundingClientRect().bottom + 0.5;
    return Array.from(who.children).some((c) => {
      const r = c.getBoundingClientRect();
      return r.width > 0 && (r.right > right || r.bottom > foot);
    });
  };
  for (let pass = 0; pass <= CHIPS_SHOWN; pass++) {
    const over = cells.filter(tight);
    if (over.length === 0) return;
    for (const who of over) {
      const chips = Array.from(who.querySelectorAll<HTMLElement>('[data-trait]'));
      const more = who.querySelector<HTMLElement>('[data-trait-more]');
      const showing = chips.filter((c) => !c.hidden).length;
      if (more && showing > 0) foldChips(chips, more, showing - 1);
      // Nothing left to fold: the name gives its dot, its note and the "+n" the room (the stylesheet).
      else who.setAttribute('data-tight', '');
    }
  }
}

/** Fitness colour (Broadcast Quiet): 85+ green, 65+ amber, else red. */
export function fitColour(pct: number): string {
  return pct >= 85 ? 'var(--nrl-fit-good)' : pct >= 65 ? 'var(--nrl-fit-ok)' : 'var(--nrl-fit-bad)';
}

/** The 72×5 fitness bar and its %, or OUT for a man who is hurt. */
export function fitnessCell(pct: number, injured: boolean, title: string): HTMLElement {
  const fill = el('span');
  fill.style.width = `${pct}%`;
  fill.style.background = fitColour(pct);
  return el('span', { class: 'nrl-fit', attrs: { title } },
    el('span', { class: 'nrl-fit-bar' }, fill),
    el('span', { class: `nrl-fit-pct${injured ? ' nrl-row-bad' : ''}`, text: injured ? 'OUT' : `${pct}%` }));
}

/** The short position code a table shows: "FB", "SR". */
export function posShort(pos: string): string {
  return POSITION_SHORT[pos as keyof typeof POSITION_SHORT] ?? positionLabel(pos);
}

// ── Table rows ──────────────────────────────────────────────────────────────

/** A table's column heads (the grid columns come from the screen's CSS). */
export function gridHead(cols: readonly (string | [string, string])[]): HTMLElement {
  return el('div', { class: 'nrl-grid-head', attrs: { 'aria-hidden': 'true' } },
    ...cols.map((c) => (typeof c === 'string' ? el('span', { text: c }) : el('span', { class: c[1], text: c[0] }))));
}

/**
 * One player in a table row: the cells the screen passes in. Tapping the row
 * opens his page (N7, #185); a tap on a trait chip says what the trait does
 * (the "+n" chip: which traits it stands for), in the toast lane, instead. The
 * name cell carries .nrl-row-name.
 */
export function tableRow(p: Player, cells: Node[], onOpen: () => void): HTMLElement {
  const row = el('div', {
    class: 'nrl-row nrl-card-open',
    attrs: { 'data-row-player': p.id, 'data-player-open': p.id, role: 'button', tabindex: '0', 'aria-label': `${p.name}: player page` },
  }, ...cells);
  row.addEventListener('click', (e) => {
    const trait = e.target instanceof Element ? e.target.closest('[data-trait], [data-trait-more]') : null;
    if (trait) bus.emit('ui:notify', { text: trait.getAttribute('title') ?? '', kind: 'info' });
    else onOpen();
  });
  row.addEventListener('keydown', (e) => {
    if (e.target === row && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onOpen(); }
  });
  return row;
}

/**
 * The name cell: name, an optional alert dot (#369: a contract ending, the
 * dock's dot leads here; `alert` is what it reads out), an optional note in red
 * (a knock, a ban), then chips.
 */
export function whoCell(name: string, note: string | null, chips: HTMLElement[], alert?: string): HTMLElement {
  return el('span', { class: 'nrl-row-who' },
    el('span', { class: 'nrl-row-name', text: name }),
    ...(alert ? [el('span', { class: 'nrl-row-dot', attrs: { title: alert, 'aria-label': alert, role: 'img', 'data-row-alert': '' } })] : []),
    ...(note ? [el('span', { class: 'nrl-row-note', text: note })] : []),
    ...chips);
}

// ── The ▾ menu ──────────────────────────────────────────────────────────────

export interface PopItem<T extends string> { id: T; label: string; title?: string }

/**
 * A header button ("SORT: OVR ▾") that opens a small tray of choices under it,
 * over the sheet; the picked one is yellow. A tap outside or a pick closes it.
 * `cols` lays the choices out in a grid; `note` is a line under them. The
 * tray holds `trayClass` and each choice `itemAttr`=id, for hooks.
 */
export function popMenu<T extends string>(opts: {
  label: () => string;
  items: readonly PopItem<T>[];
  current: () => T;
  onPick: (id: T) => void;
  cols?: number;
  note?: () => string;
  trayClass?: string;
  itemAttr?: string;
  title?: string;
}): { button: HTMLButtonElement; refresh: () => void } {
  let tray: HTMLElement | null = null;
  const btn = button('', () => (tray ? close() : open()));
  btn.setAttribute('aria-haspopup', 'true');
  btn.setAttribute('aria-expanded', 'false');
  if (opts.title) btn.title = opts.title;
  const refresh = (): void => { btn.textContent = `${opts.label()} ▾`; };
  const outside = (e: Event): void => {
    if (tray && e.target instanceof Node && !tray.contains(e.target) && !btn.contains(e.target)) close();
  };
  const onKey = (e: KeyboardEvent): void => { if (e.key === 'Escape') close(); };
  function close(): void {
    tray?.remove();
    tray = null;
    btn.setAttribute('aria-expanded', 'false');
    document.removeEventListener('pointerdown', outside, true);
    document.removeEventListener('keydown', onKey);
  }
  function open(): void {
    const host = btn.closest('.nrl-screen') as HTMLElement | null;
    if (!host) return;
    const cur = opts.current();
    const t = el('div', { class: `nrl-pop${opts.trayClass ? ` ${opts.trayClass}` : ''}`, attrs: { role: 'menu' } });
    t.style.gridTemplateColumns = `repeat(${opts.cols ?? 1}, minmax(0, auto))`;
    for (const it of opts.items) {
      const b = button(it.label, () => { close(); opts.onPick(it.id); refresh(); });
      b.setAttribute('role', 'menuitemradio');
      b.setAttribute('aria-checked', String(it.id === cur));
      if (opts.itemAttr) b.setAttribute(opts.itemAttr, it.id);
      if (it.title) b.title = it.title;
      b.classList.toggle('nrl-sort-active', it.id === cur);
      t.append(b);
    }
    if (opts.note) t.append(el('div', { class: 'nrl-pop-note', text: opts.note() }));
    const hr = host.getBoundingClientRect();
    const br = btn.getBoundingClientRect();
    t.style.top = `${Math.round(br.bottom - hr.top + 4)}px`;
    t.style.right = `${Math.max(14, Math.round(hr.right - br.right))}px`;
    host.append(t);
    tray = t;
    btn.setAttribute('aria-expanded', 'true');
    document.addEventListener('pointerdown', outside, true);
    document.addEventListener('keydown', onKey);
  }
  refresh();
  return { button: btn, refresh };
}

// ── Recruit screen ──────────────────────────────────────────────────────────

type RecruitSort = 'rating' | 'fee' | 'age';
type RecruitLayout = 'cards' | 'list';
const RECRUIT_SORTS: readonly PopItem<RecruitSort>[] = [
  { id: 'rating', label: 'OVR', title: 'Best first' }, { id: 'fee', label: 'Fee', title: 'Cheapest first' }, { id: 'age', label: 'Age', title: 'Youngest first' },
];

let unsub: (() => void) | null = null;
let recruitSort: RecruitSort = 'rating';

type RecruitGroup = 'all' | PositionGroup;
/** The position filter (SuperCOOKED 34): the squad list's groups, with the outside backs as "Backs". */
const RECRUIT_GROUPS: readonly { id: RecruitGroup; label: string }[] = [
  { id: 'all', label: 'All' }, { id: 'halves', label: 'Halves' }, { id: 'hooker', label: 'Hooker' },
  { id: 'forwards', label: 'Forwards' }, { id: 'outside-backs', label: 'Backs' },
];
/** A free agent's shirt on his face: no club's colours yet. */
const FREE_AGENT_COLORS: [string, string] = ['#3a4566', '#8f98ab'];

function savedRecruitLayout(): RecruitLayout {
  try { return localStorage.getItem(RECRUIT_VIEW_KEY) === 'cards' ? 'cards' : 'list'; }
  catch { return 'list'; }
}

function signRecruit(id: string): void {
  const res = signWithUndo(id); // "Signed …" with a 5-second Undo (#370)
  if (!res.ok) bus.emit('ui:notify', { text: signFailureText(res.reason, res.message), kind: 'info' });
}

/**
 * What a young man's line says he grows to (SuperCOOKED 34): "Grows to ★★★★½" when his
 * ceilings are at least a star above where he is now and he is 23 or under; else null. Pure.
 */
export function growsToText(p: Player): string | null {
  if (p.age > 23 || !p.ceilings) return null;
  const to = potentialStars(p);
  if (to < playerStars(p) + 1) return null;
  return `Grows to ${'★'.repeat(Math.floor(to))}${Number.isInteger(to) ? '' : '½'}`;
}

// ── Send the scouts (#994) ──────────────────────────────────────────────────

/** "Six" for a count of new faces; the figure past ten. */
const COUNT_WORD = ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
const countWord = (n: number): string => COUNT_WORD[n] ?? String(n);

/**
 * SEND THE SCOUTS in the Recruit header (#994, docs/specs/club-loop-stage-3a.md, Send the
 * scouts): the next refresh's price and how many new faces it brings, or why it can't go
 * now ("Needs a Scout Office", "Need 12 more Smarts", a week still settling), with the
 * longer reason for its title. Null outside the club loop: no button.
 */
export function scoutsButtonState(state: GameState): { price: number; why: string | null; title: string; officeHelp: string | null } | null {
  if (!clubLoopOn(state)) return null;
  const price = refreshPrice(state);
  const faces = refreshNewFaces(scoutOfficeLevel(state));
  const short = price - state.clubLoop.smarts;
  const held = refreshHeldProblem(state);
  const officeHelp = faces > 0 ? null : isFacilityOpen(state, 'scoutOffice')
    ? 'Find it in Build.'
    : `${unlockReason('scoutOffice', state)} in Build.`;
  const [why, title] = officeHelp ? ['Needs a Scout Office', `Needs a Scout Office. ${officeHelp}`]
    : short > 0 ? [`Need ${short} more Smarts`, `Sending the scouts costs ${price} Smarts.`]
    : held ? [held.reason === 'held' ? 'Finish the week first' : 'Last week not saved', held.message]
    : [null, `${price} Smarts for ${faces} new faces on the Recruit list.`];
  return { price, why, title, officeHelp };
}

/** The end of the line under the header: "scouts sent 2" this season (the tooltip says it in full). */
export function scoutsCountText(used: number): string {
  return `scouts sent ${used}`;
}

/** The toast when they're back: "Six new names, coach. One of them can apparently catch." */
export function scoutsBackText(faces: number): string {
  return `${countWord(faces)} new names, coach. One of them can apparently catch.`;
}

/** Teardown run by the shared screen slot whenever this screen closes. */
function onRecruitClosed(): void {
  if (unsub) { unsub(); unsub = null; }
}

/**
 * Open the recruit / free-agency screen (3g): Squad's segments, when the pool
 * changes and what the club can spend, then the free agents as a table, each
 * with SIGN inline that calls signPlayer. A man the club cannot have says why
 * on the button: NEED $18k (the fee is more than the bank) or SQUAD FULL (at
 * SQUAD_CAP); on a failed sign the reason is a 'ui:notify' toast. Sorted by
 * rating, fee or age; a row opens the player page. Re-renders on every
 * 'state:changed' so signings drop out of the list live. Idempotent —
 * reopening replaces the existing instance. In the club loop SEND THE SCOUTS sits
 * beside Sort (#994): a confirm with the price, the Smarts left and how many new
 * faces, then the whole list with the new faces first, marked New until it closes.
 * A Bush Bus recruit (#998) is pinned at the top, marked "Found by" the player who
 * went, while this season's receipt names him and he is unsigned.
 */
export function openRecruitScreen(): void {
  ensureScreenStyles();

  ensurePartsStyles();
  let showAll = false;
  let group: RecruitGroup = 'all';
  let layout = savedRecruitLayout();
  let selectedId: string | null = null;
  let selectedCard: HTMLElement | null = null;
  const list = el('div', { class: 'nrl-grid-body nrl-screen-body' });
  const catalog = el('div', { class: 'nrl-recruit-browser' });
  const signBar = el('div', { class: 'nrl-recruit-signbar', attrs: { role: 'group', 'aria-label': 'Selected free agent' } });
  signBar.hidden = true;
  const layoutSwitch = segmented<RecruitLayout>([{ id: 'cards', label: 'Cards' }, { id: 'list', label: 'List' }], layout, (id) => {
    layout = id;
    selectedId = null;
    try { localStorage.setItem(RECRUIT_VIEW_KEY, layout); }
    catch { /* The switch still works while device storage is unavailable. */ }
    layoutSwitch.set(layout);
    setLayout();
    render();
    catalog.scrollTop = 0;
    list.scrollTop = 0;
    layoutSwitch.buttons.get(id)?.focus({ preventScroll: true });
  }, { class: 'nrl-recruit-layout', label: 'Recruit view' });
  for (const [id, b] of layoutSwitch.buttons) { b.setAttribute('data-recruit-layout', id); b.removeAttribute('data-seg'); }
  // A signing redraws the rows: the next man's SIGN is then under the finger (#598).
  guardDoubleTap(list);
  hintScroll(list); // the pool runs past the sheet's foot (#610)
  const view = el('strong', { class: 'nrl-recruit-view', attrs: { 'data-recruit-view': '' } });
  const poolAction = el('span', { class: 'nrl-recruit-pool-action', attrs: { 'data-recruit-pool-action': '' } });
  const switchPool = button('', () => { showAll = !showAll; render(); }, { class: 'nrl-btn-outline nrl-recruit-pool-switch' });
  switchPool.setAttribute('data-recruit-pool-switch', '');
  switchPool.append(view, poolAction);
  const groups = segmented<RecruitGroup>(RECRUIT_GROUPS.map((g) => ({ id: g.id, label: g.label })), group, (id) => {
    group = id;
    render();
  }, { class: 'nrl-recruit-groups', label: 'Position' });
  for (const [id, b] of groups.buttons) { b.setAttribute('data-recruit-group', id); b.removeAttribute('data-seg'); }
  // Under the header's one row (SuperCOOKED 34 puts the filter beside Squad / Recruit): the pool and the money.
  const sub = el('div', { class: 'nrl-screen-sub nrl-recruit-sub' });
  const sort = popMenu<RecruitSort>({
    label: () => `Sort: ${RECRUIT_SORTS.find((s) => s.id === recruitSort)!.label}`,
    items: RECRUIT_SORTS,
    current: () => recruitSort,
    onPick: (k) => { recruitSort = k; render(); },
    itemAttr: 'data-sort',
    title: 'Sort the free agents',
  });
  sort.button.setAttribute('data-sort-menu', '');
  // SEND THE SCOUTS (#994): the price under the label, or why it can't go. Club loop only.
  ensureLoopStyles();
  ensureDrillStyles(); // its confirm is the Drills dialog
  let fresh = new Set<string>(); // the faces a refresh on this screen brought: marked New until it closes
  const scoutsPrice = el('span', { class: 'nrl-recruit-scouts-price', attrs: { 'data-scouts-price': '' } });
  const scoutsWhy = el('span', { class: 'nrl-btn-why', attrs: { 'data-scouts-why': '' } });
  const scouts = button('', () => sendScouts(), { class: 'nrl-btn-primary nrl-recruit-scouts' });
  const scoutsHelp = el('span', { class: 'nrl-recruit-scouts-help', attrs: { id: 'nrl-recruit-scouts-help' } });
  scouts.append(el('span', { text: 'Send the scouts' }), scoutsPrice, scoutsWhy, scoutsHelp);
  scouts.setAttribute('data-recruit-scouts', '');

  /** Preview the refresh, then ask (as RUN DRILL does). */
  const sendScouts = (): void => {
    const captured = captureRefreshPreview();
    if (!captured.ok) { bus.emit('ui:notify', { text: captured.message, kind: 'info' }); render(); return; }
    openScoutsConfirm(captured.preview);
  };

  /** The confirm: the price, the Smarts left and how many new faces. Never who: he's not paid for yet. */
  const openScoutsConfirm = (preview: RefreshPreview, notice = ''): void => {
    const faces = preview.players.length;
    const note = el('p', { class: `nrl-drills-status${notice ? ' nrl-drills-warn' : ''}`, text: notice, attrs: { role: 'status', 'data-scouts-confirm-status': '' } });
    const go = button('Send them', () => {
      const result = confirmRefresh(preview);
      if (result.ok) {
        fresh = new Set(result.preview.players.map((p) => p.id));
        // The whole list, the new faces first, whichever position was picked.
        showAll = true;
        group = 'all';
        closeModal();
        render();
        bus.emit('ui:notify', { text: scoutsBackText(fresh.size), kind: 'success' });
        return;
      }
      // Something moved since the preview: nothing was spent; confirm the new one or cancel.
      if (result.reason === 'changed') { openScoutsConfirm(result.preview, result.message); return; }
      closeModal();
      render();
      bus.emit('ui:notify', { text: result.message, kind: 'info' });
    }, { class: 'nrl-btn-primary' });
    go.setAttribute('data-scouts-confirm', '');
    const cancel = button('Cancel', () => closeModal(), { class: 'nrl-btn-outline' });
    cancel.setAttribute('data-scouts-cancel', '');
    const line = (label: string, attr: string, value: HTMLElement): HTMLElement =>
      el('span', { class: 'nrl-drills-sumline', attrs: { [attr]: '' } }, el('span', { class: 'nrl-drills-sumlabel', text: `${label} ` }), value);
    openModal(el('div', { class: 'nrl-drills-dialog', attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Send the scouts', 'data-scouts-dialog': '' } },
      el('h2', { text: 'Send the scouts?' }),
      el('p', { class: 'nrl-scouts-line', text: `${countWord(faces)} new faces for the Recruit list. You meet them when they’re back.` }),
      el('div', { class: 'nrl-drills-summary' },
        line('Price', 'data-scouts-cost', currencyAmount('smarts', preview.price)),
        line('Left after', 'data-scouts-left', currencyAmount('smarts', preview.smartsAfter)),
        line('New faces', 'data-scouts-faces', el('span', { class: 'nrl-num', text: String(faces) }))),
      note,
      el('div', { class: 'nrl-drills-actions' }, cancel, go)), { region: true, class: 'nrl-drills-modal' });
    go.focus();
  };

  const render = (): void => {
    list.replaceChildren();
    selectedCard = null;
    signBar.hidden = true;
    signBar.replaceChildren();
    const s = getState();
    const scouting = scoutsButtonState(s);
    scouts.style.display = scouting ? '' : 'none';
    scoutsHelp.hidden = !scouting?.officeHelp;
    scoutsHelp.textContent = scouting?.officeHelp ?? '';
    if (scouting) {
      scoutsPrice.replaceChildren(currencyAmount('smarts', scouting.price));
      scoutsPrice.hidden = !!scouting.why;
      scoutsWhy.textContent = scouting.why ?? '';
      scoutsWhy.hidden = !scouting.why;
      scouts.disabled = !!scouting.why;
      scouts.title = scouting.title;
    }
    const pool = discoveredFreeAgents(s);
    const shortlist = recruitShortlist(s);
    const fullView = showAll || pool.length < 5;
    screen.classList.toggle('nrl-recruit-list-wrap', layout === 'list' && fullView);
    const finds = missionFinds(s);
    const shortlistIds = new Set(shortlist.ids);
    const activePool = fullView ? pool : pool.filter((p) => finds.has(p.id) || shortlistIds.has(p.id));
    for (const g of RECRUIT_GROUPS) {
      const n = g.id === 'all' ? activePool.length : activePool.filter((p) => POSITION_GROUPS[p.position] === g.id).length;
      const b = groups.buttons.get(g.id)!;
      b.textContent = `${g.label} ${n}`;
      b.title = `${n} ${g.id === 'all' ? 'free agents' : g.label.toLowerCase()} ${fullView ? 'in the pool' : 'on the shortlist'}`;
    }
    groups.set(group);
    const matchesGroup = (p: Player): boolean => group === 'all' || POSITION_GROUPS[p.position] === group;
    const listed = activePool.filter(matchesGroup);
    sort.button.style.display = fullView ? '' : 'none';
    view.textContent = fullView ? 'All free agents' : 'Shortlist';
    switchPool.disabled = pool.length < 5;
    poolAction.hidden = switchPool.disabled;
    poolAction.textContent = fullView ? 'Show shortlist' : `Show all ${pool.filter(matchesGroup).length}`;
    const { season, structural } = careerActionClock(s);
    let discoverySummary = 'new at league choice';
    let discoveryDetail = 'New players arrive when you choose next season’s league.';
    if (!structural) {
      const n = weeksToPoolRefresh(s.week);
      const when = n === 1 ? 'after this week' : `in ${n} weeks`;
      discoverySummary = `next discovery ${when}`;
      discoveryDetail = `Discovery refreshes ${when}.`;
    }
    // The bank as the dock writes it (#600): in debt it is "-$84,448", the sign before the dollar.
    const bank = fmtMoney(s.money);
    const room = fmtMoney(Math.max(0, publishedCap(s.capAccount) - commitment(s.squad, season)));
    // The club loop (#994): how often the scouts have gone this season, last, so the cap room and the bank keep their place.
    const used = scouting ? refreshesUsed(s) : 0;
    const scoutsCount = scouting ? ` · ${scoutsCountText(used)}` : '';
    sub.textContent = `${structural ? `Season ${season} · ` : ''}${pool.length} in pool · ${discoverySummary} · squad ${s.squad.length}/${SQUAD_CAP} · cap room ${room} · bank ${bank}${scoutsCount}`;
    const discoveryTip = structural ? `. ${discoveryDetail}` : `; ${discoveryDetail.toLowerCase()}`;
    const scoutsTip = scouting ? ` The scouts have gone out ${used === 1 ? 'once' : `${used} times`} this season; the price starts at ${REFRESH_PRICE_STEP} Smarts again next season.` : '';
    sub.title = `${pool.length} free agents${discoveryTip}${scoutsTip} Squad ${s.squad.length} of ${SQUAD_CAP}. Cap room ${room} this season. Bank ${bank}.`;
    if (pool.length === 0) {
      selectedId = null;
      list.appendChild(el('div', { class: 'nrl-screen-empty', text: `No free agents available. ${discoveryDetail}` }));
      return;
    }
    const full = s.squad.length >= SQUAD_CAP;
    const agents = listed.map((p) => ({ p, fee: signingFee(s, p), ovr: overallRating(p) }));
    // A Bush Bus recruit first (#998), then the scouts' new faces (#994), then the sort picked.
    agents.sort((a, b) => Number(finds.has(b.p.id)) - Number(finds.has(a.p.id)) || Number(fresh.has(b.p.id)) - Number(fresh.has(a.p.id))
      || (recruitSort === 'fee' ? a.fee - b.fee : recruitSort === 'age' ? a.p.age - b.p.age : b.ovr - a.ovr) || b.ovr - a.ovr);
    // He is pinned on the shortlist too, above it, whatever it picked.
    const visible = fullView ? agents : [
      ...agents.filter(({ p }) => finds.has(p.id)),
      ...shortlist.ids.flatMap((id) => agents.filter(({ p }) => p.id === id && !finds.has(id))),
    ];
    if (visible.length === 0) list.append(el('div', { class: 'nrl-screen-empty', text: group !== 'all'
      ? `No ${RECRUIT_GROUPS.find((g) => g.id === group)!.label.toLowerCase()} ${fullView ? 'in the pool' : 'on the shortlist'}.`
      : full
        ? 'Squad full: release or sell a player first, or show all free agents.'
        : 'No affordable shortlist today. Show all free agents to browse the pool.' }));
    const kit = kitFromColors(FREE_AGENT_COLORS, 'free-agent');
    for (const { p: agent, fee, ovr } of visible) {
      const reach = !fullView && agent.id === shortlist.reachId;
      const salary = salaryDemand(agent);
      const overCap = !capRoomFor(s.squad, s.capAccount, season, salary);
      const short = fee - s.money;
      const refusal = full ? 'SQUAD FULL' : overCap ? 'OVER CAP' : short > 0 ? `NEED ${fmtMoneyShort(short, { roundUp: true })}` : null;
      const basis = signingFeeBasis(s, agent);
      const actionTitle = full
        ? `Squad full (${SQUAD_CAP}): release a player first`
        : overCap
          ? `Not enough cap room. He costs ${fmtMoney(salary)} a season.`
          : short > 0
            ? `The ${fmtMoney(fee)} fee is ${fmtMoney(short)} more than the bank`
            : `Signing fee ${fmtMoney(fee)} (${basis}), then ${fmtMoney(salary)} a season on the cap`;
      const openAgent = (): void => { openPlayerPage(agent, { kind: 'freeAgent' }); };
      // The badges ride on his name's line, where they never fold away.
      const badges: HTMLElement[] = [];
      const finder = finds.get(agent.id);
      if (finder) badges.push(el('span', { class: 'nrl-chip nrl-chip-found', text: `Found by ${finder.split(' ').pop()}`,
        attrs: { 'data-recruit-found': finder, title: `Found on the Bush Bus by ${finder}. On the list until next season's.` } }));
      if (fresh.has(agent.id)) badges.push(el('span', { class: 'nrl-chip nrl-chip-new', text: 'New', attrs: { 'data-recruit-new': '', title: 'Just in from the scouts' } }));
      if (agent.id === shortlist.pickId) badges.push(el('span', {
        class: 'nrl-chip', text: "Coach's pick",
        attrs: { 'data-coach-pick': '', title: 'The biggest affordable improvement at his position in the starting side.' },
      }));
      if (agent.junior) badges.push(el('span', { class: 'nrl-chip nrl-chip-academy', text: 'Academy', attrs: { title: "Academy prospect: a quarter of one year's wage" } }));
      const grows = growsToText(agent);
      let reachLine: HTMLElement | null = null;
      if (reach) {
        const income = structural ? 0 : weeklyIncome(s);
        const reason = overCap
          ? `Cap: he costs ${fmtMoney(salary)} a season`
          : structural ? `Fee ${fmtMoney(fee)} · ${fmtMoney(short)} more needed`
          : income > 0 && short > 0 ? `Fee ${fmtMoney(fee)}: about ${Math.ceil(short / income)} weeks away`
          : `Fee ${fmtMoney(fee)}: more cash needed`;
        const title = structural
          ? 'The signing fee comes out of the bank. The salary counts towards the cap.'
          : 'The signing fee against weekly income. Gates and spending can change it. The salary sits on the cap, not the bank.';
        reachLine = el('span', { class: 'nrl-recruit-reach', text: reason, attrs: { title } });
      }
      const portrait = portraitDataUrl(agent.id, kit);
      if (layout === 'cards') {
        const usualFee = signingFee({ facilities: [] }, agent);
        const discount = fee < usualFee ? ` (Scout Office −${Math.round(scoutFeeDiscount(s) * 100)}%)` : '';
        const price: CardPrice = { kind: 'cash', amount: fee, ...(discount ? { was: usualFee } : {}) };
        const headline = headlineTrait(agent.position, agent.traits);
        const effect = grows ?? (headline ? traitLabel(headline) : undefined);
        const showDeal = (): void => {
          selectedCard?.removeAttribute('data-selected');
          selectedCard?.setAttribute('aria-pressed', 'false');
          selectedCard = card;
          selectedId = agent.id;
          card.setAttribute('data-selected', '');
          card.setAttribute('aria-pressed', 'true');
          const sign = button(refusal ?? 'Sign ·', () => signRecruit(agent.id), { class: 'nrl-btn-primary' });
          sign.disabled = refusal !== null;
          sign.title = actionTitle;
          if (!refusal) sign.append(priceBadge({ kind: 'cash', amount: fee }, 'long'));
          signBar.replaceChildren(
            el('div', { class: 'nrl-recruit-signbar-deal', attrs: { 'aria-live': 'polite' } },
              el('div', { class: 'nrl-recruit-signbar-name', text: `${agent.name} · ${positionLabel(agent.position)}` }),
              el('div', { class: 'nrl-recruit-signbar-fee', text: `Fee ${fmtMoney(fee)}${discount} · ${fmtMoney(salary)} a season on the cap` })),
            el('div', { class: 'nrl-recruit-signbar-actions' }, button('Player page', openAgent, { class: 'nrl-btn-outline' }), sign),
          );
          signBar.hidden = false;
        };
        const [chip, ...moreBadges] = badges;
        const card = cardFace({
          family: 'Squad', type: 'Player', title: agent.name,
          player: { overall: ovr, position: posShort(agent.position), age: agent.age, portraitSrc: portrait },
          ...(chip ? { chip: { text: chip.textContent ?? '', tone: 'new' } } : {}),
          facts: [[`${fmtMoneyShort(salary, { places: 1 })} a season`]],
          ...(effect ? { effect } : {}), promise: 'Sign', price,
          ...(refusal ? { availability: { kind: 'refused', reason: refusal } } : {}),
          description: [positionLabel(agent.position), ...badges.map((badge) => badge.textContent), effect,
            `${fmtMoney(salary)} a season on the cap`, reachLine?.textContent].filter(Boolean).join('. '),
        }, { onSelect: showDeal });
        card.setAttribute('data-recruit-card', agent.id);
        // Keep the shared art chip, with any other badges beside the player's facts.
        const artChip = card.querySelector('.nrl-cardpart-chip');
        if (artChip && chip) {
          artChip.replaceChildren(chip);
          chip.classList.add('nrl-recruit-art-label');
        }
        const body = card.querySelector('.nrl-cardpart-body');
        if (moreBadges.length) body?.append(el('span', { class: 'nrl-cardpart-facts nrl-recruit-card-badges' }, ...moreBadges));
        if (reachLine) body?.append(reachLine);
        list.append(card);
        if (agent.id === selectedId) showDeal();
        continue;
      }
      const action = button(refusal ?? 'SIGN', () => signRecruit(agent.id), { class: `nrl-row-action${refusal ? '' : ' nrl-btn-outline'}` });
      action.addEventListener('click', (e) => e.stopPropagation());
      action.disabled = refusal !== null;
      action.title = actionTitle;
      const chips = traitChips(agent);
      // SuperCOOKED 34: the name, then a line of his age, what a young man grows to, and the chips
      // (which fold into "+n" for the room the line has, fitChips); the reach reason under it.
      const line = el('span', { class: 'nrl-row-who nrl-recruit-line' },
        el('span', { text: grows || chips.length ? `Age ${agent.age} ·` : `Age ${agent.age}`, attrs: { 'data-age': '' } }),
        ...(grows ? [el('span', { class: 'nrl-recruit-grows', text: grows, attrs: { title: `Potential: ${starsLabel(potentialStars(agent))}` } })] : []),
        ...chips);
      const who = el('span', { class: 'nrl-recruit-who' },
        el('span', { class: finder ? 'nrl-recruit-name nrl-recruit-name-found' : 'nrl-recruit-name' }, el('span', { class: 'nrl-row-name', text: agent.name }), ...badges), line);
      if (reachLine) who.append(reachLine);
      const feeCell = el('span', { class: 'nrl-num nrl-recruit-fee', text: fmtMoneyShort(fee), attrs: { title: `Signing fee ${fmtMoney(fee)} (${basis})` } });
      if (reach) feeCell.style.color = 'var(--nrl-alert)';
      list.appendChild(tableRow(agent, [
        el('img', { class: 'nrl-recruit-face', attrs: { src: portrait, alt: '', width: '28', height: '32' } }),
        who,
        el('span', { class: 'nrl-row-pos', text: posShort(agent.position), attrs: { title: positionLabel(agent.position) } }),
        starsEl(playerStars(agent), { size: 12, class: 'nrl-row-ovr' }),
        feeCell,
        el('span', { class: 'nrl-num nrl-row-dim', text: fmtMoneyShort(salary), attrs: { title: `${fmtMoney(salary)} a season on the cap` } }),
        action,
      ], openAgent));
    }
    if (layout === 'cards' && !selectedCard) selectedId = null;
    if (layout === 'list') fitChips(list);
    fitted = list.clientWidth;
  };
  // The phone turned or the window moved: the chips fold again for the room the cells have now (#617; as Squad, #614).
  // The width is read after fitChips, so a redraw that settles at a new width does not wake it again.
  let fitted = 0;
  const turned = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => { if (layout === 'list' && list.clientWidth !== fitted) render(); }) : null;

  sort.button.classList.add('nrl-btn-outline');
  const tabs = squadTabs('recruit');
  const head = screenHead('', { lead: [tabs, layoutSwitch.el, switchPool, groups.el], controls: [scouts, sort.button] });
  const columns = gridHead(['', 'Player', 'Pos', 'Rating', 'Fee', 'Cap / season', '']);
  const screen = el('div', { class: 'nrl-screen nrl-sq nrl-recruit' });
  function setLayout(): void {
    const cards = layout === 'cards';
    tabs.classList.toggle('nrl-seg-main', !cards);
    scouts.classList.toggle('nrl-btn-primary', !cards);
    scouts.classList.toggle('nrl-btn-outline', cards);
    screen.classList.toggle('nrl-recruit-cards', cards);
    list.classList.toggle('nrl-recruit-card-grid', cards);
    if (cards) {
      ensureCardPartStyles();
      // On a short phone the header can scroll away to give the whole face room.
      catalog.replaceChildren(head, sub, list);
      screen.replaceChildren(catalog, signBar);
    } else {
      screen.replaceChildren(head, sub, columns, list);
    }
  }
  setLayout();
  // openScreen closes any other open screen (running its teardown) first.
  openScreen(screen, onRecruitClosed, 'recruit');
  render();
  const off = bus.on('state:changed', render);
  turned?.observe(list);
  unsub = () => { off(); turned?.disconnect(); };
}

/** Map a signPlayer failure reason to player-facing copy. */
function signFailureText(reason?: string, message?: string): string {
  if (message) return message;
  switch (reason) {
    case 'squad-full': return 'Squad is full — release a player first.';
    case 'insufficient-funds': return 'Not enough cash for the signing fee.';
    case 'over-cap': return 'Not enough salary-cap room.';
    case 'not-found': return 'That free agent is no longer available.';
    default: return 'Could not sign player.';
  }
}
