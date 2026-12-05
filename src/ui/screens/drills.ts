// src/ui/screens/drills.ts — the Drills screen (#965, docs/specs/club-loop-stage-1.md).
// Opened from Squad's ⋯. The coach picks one drill and one to three players; each
// player shows his stat (or injury weeks) before and after to one decimal, and the
// bar under the header shows the session price and the balance left. RUN DRILL and
// CLEAR sit in the header, as other sheets' controls do: the bottom of a sheet is
// where the week's toasts land, and a toast there would take the tap. RUN DRILL asks to confirm
// with the preview captureDrillPreview took; Confirm hands it to confirmDrill,
// which applies it only if nothing moved, then the gains applied show. A locked
// drill names its building, an unaffordable one what it is short, and a player
// who can't be picked says why. Only in League careers with Card Week off.

import { bus } from '../../core/events';
import { getState, type Player } from '../../core/state';
import { DRILL_MAX_PLAYERS, DRILLS, drillDef, type DrillDef, type DrillId } from '../../data/drills';
import { FACILITY_CATALOG } from '../../data/facility';
import { clubLoopOn } from '../../systems/clubLoop';
import { captureDrillPreview, confirmDrill, drillHeldProblem } from '../../systems/drillCommit';
import {
  canAfford, CURRENCY_LABEL, drillBlockText, drillCandidates, drillClub, drillCost, drillPlayerPreview, drillPriceView, drillUnlocked,
  type DrillBlock, type DrillPlayerPreview, type DrillPreview,
} from '../../systems/drills';
import { focusLabel } from '../../systems/training';
import { balanceRow, currencyAmount, ensureLoopStyles, SHOWN_CURRENCIES } from '../clubLoop';
import { backButton, button, closeModal, el, openModal, openScreen, screenHead } from '../dom';
import { ensureScreenStyles, posShort } from './recruit';

/** One decimal, as the screen shows a stat. */
const one = (n: number): string => (Math.round(n * 10) / 10).toFixed(1);
/** A gain to the hundredth the rules work in, without trailing zeros past one decimal. */
const gainText = (n: number): string => `+${Number.isInteger(n * 10) ? n.toFixed(1) : n.toFixed(2)}`;

/** What the drill does to each player: "Speed +0.5" or "1 week off an injury". */
export function drillEffectText(drill: DrillDef): string {
  return drill.effect.kind === 'stat' ? `${focusLabel(drill.effect.stat)} ${gainText(drill.effect.gain)}` : `${drill.effect.weeks} week off an injury`;
}

/** Why a drill can't run now, or null: its building is missing, or the bank is short. */
export function drillLockText(state: Parameters<typeof drillClub>[0], drill: DrillDef): string | null {
  const club = drillClub(state);
  if (!drillUnlocked(club.facilities, drill)) return `Needs a ${FACILITY_CATALOG[drill.building].name}`;
  if (canAfford(club, drill)) return null;
  const cost = drillCost(drill, club);
  return `Need ${SHOWN_CURRENCIES.filter(c => club.balance[c] < cost[c]).map(c => `${cost[c] - club.balance[c]} more ${CURRENCY_LABEL[c]}`).join(' and ')}`;
}

/** "Speed 62.3 → 62.8" or "Out 3 wk → 2 wk". */
function changeText(p: DrillPlayerPreview): string {
  return p.stat ? `${one(p.before)} → ${one(p.after)}` : `Out ${p.before} wk → ${p.after ? `${p.after} wk` : 'fit'}`;
}

/** The price; where a sponsor's perk changed it (#1021), the usual figure struck through beside the new one. */
function priceRow(cost: Readonly<Record<string, number>>, was?: Readonly<Record<string, number>> | null): HTMLElement {
  return el('span', { class: 'nrl-loop-balance' }, ...SHOWN_CURRENCIES.filter(c => (cost[c] ?? 0) > 0)
    .map(c => currencyAmount(c, cost[c]!, { was: was && was[c] !== cost[c] ? was[c]! : null })));
}

let selectedDrill: DrillId | null = null;

/** Open the Drills screen. Returns null (opening nothing) outside the club loop. */
export function openDrillsScreen(back?: () => void, first?: DrillId, backLabel = 'Squad'): HTMLElement | null {
  if (!clubLoopOn(getState())) return null;
  ensureScreenStyles();
  ensureLoopStyles();
  ensureDrillStyles();

  let picked: string[] = [];
  let message = '';
  // A shortcut picks the drill in this visit only; remember explicit choices as before.
  let activeDrill = first ?? selectedDrill;
  if (activeDrill && !drillDef(activeDrill)) activeDrill = null;

  const sub = el('div', { class: 'nrl-screen-sub nrl-drills-bank' });
  const drillsCol = el('div', { class: 'nrl-drills-list', attrs: { role: 'radiogroup', 'aria-label': 'Drills' } });
  const playersCol = el('div', { class: 'nrl-drills-players', attrs: { 'aria-label': 'Players' } });
  const status = el('p', { class: 'nrl-drills-status', attrs: { role: 'status', 'data-drills-status': '' } });
  const summary = el('div', { class: 'nrl-drills-summary', attrs: { 'data-drills-summary': '' } });
  const run = button('Run drill', () => review(), { class: 'nrl-btn-primary nrl-drills-run' });
  run.setAttribute('data-drills-run', '');
  const clear = button('Clear', () => { picked = []; message = ''; render(); }, { class: 'nrl-btn-outline' });
  clear.setAttribute('data-drills-clear', '');
  const bar = el('div', { class: 'nrl-drills-bar' }, summary, status);

  function drillTile(drill: DrillDef): HTMLElement {
    const s = getState();
    const unlocked = drillUnlocked(s.facilities, drill);
    const why = drillLockText(s, drill);
    const on = drill.id === activeDrill;
    const price = drillPriceView(drill, drillClub(s));
    const tile = el('button', {
      class: `nrl-drills-drill${on ? ' nrl-drills-on' : ''}${unlocked ? '' : ' nrl-drills-locked'}`,
      attrs: { type: 'button', role: 'radio', 'aria-checked': String(on), 'data-drill': drill.id, ...(unlocked ? {} : { 'aria-disabled': 'true', 'data-drill-locked': '' }) },
    },
    el('span', { class: 'nrl-drills-name', text: drill.name }),
    el('span', { class: 'nrl-drills-effect', text: drillEffectText(drill) }),
    priceRow(price.cost, price.was),
    ...(why ? [el('span', { class: 'nrl-drills-why', text: why, attrs: { 'data-drill-why': '' } })] : []));
    tile.addEventListener('click', () => {
      if (!unlocked) { message = `${drill.name}: build a ${FACILITY_CATALOG[drill.building].name} to unlock it.`; render(); return; }
      if (activeDrill !== drill.id) { activeDrill = selectedDrill = drill.id; picked = []; }
      message = '';
      render();
    });
    return tile;
  }

  function playerRow(player: Player, block: DrillBlock | null, drill: DrillDef): HTMLElement {
    const on = picked.includes(player.id);
    const change = block ? null : drillPlayerPreview(drill, player);
    const row = el('button', {
      class: `nrl-drills-player${on ? ' nrl-drills-on' : ''}${block ? ' nrl-drills-blocked' : ''}`,
      attrs: { type: 'button', role: 'checkbox', 'aria-checked': String(on), 'data-drill-player': player.id,
        ...(block ? { 'aria-disabled': 'true', 'data-drill-block': block } : {}) },
    },
    el('span', { class: 'nrl-drills-tick', text: on ? '✓' : '', attrs: { 'aria-hidden': 'true' } }),
    el('span', { class: 'nrl-drills-who' }, el('span', { class: 'nrl-drills-pname', text: player.name }),
      el('span', { class: 'nrl-drills-pos', text: `${posShort(player.position)} · ${player.age}` })),
    block
      ? el('span', { class: 'nrl-drills-why', text: drillBlockText(block, drill) })
      : el('span', { class: 'nrl-drills-change nrl-num', attrs: { 'data-drill-change': '' } }, changeText(change!),
        ...(drill.effect.kind === 'stat' ? [el('span', { class: 'nrl-pos', text: ` ${gainText(change!.gain)}` })] : []),
        // The last of his room: this session takes him to his ceiling.
        ...(change!.stat && change!.after >= (player.ceilings[change!.stat] ?? Infinity)
          ? [el('span', { class: 'nrl-drills-cap', text: ' · ceiling', attrs: { 'data-drill-reaches-ceiling': '' } })] : [])));
    row.addEventListener('click', () => {
      if (block) { message = `${player.name}: ${drillBlockText(block, drill)}.`; render(); return; }
      // Read the picks as they are now, not as they were when this row was drawn.
      if (picked.includes(player.id)) picked = picked.filter(id => id !== player.id);
      else if (picked.length >= DRILL_MAX_PLAYERS) { message = `${DRILL_MAX_PLAYERS} is the most a session takes. Untick one first.`; render(); return; }
      else picked = [...picked, player.id];
      message = '';
      render();
    });
    return row;
  }

  function render(): void {
    const s = getState();
    if (!clubLoopOn(s)) return;
    sub.replaceChildren(el('span', { class: 'nrl-drills-bank-label', text: 'Bank ' }), balanceRow(s.clubLoop));
    drillsCol.replaceChildren(...DRILLS.map(drillTile));
    const drill = activeDrill ? drillDef(activeDrill) : undefined;
    const club = drillClub(s);
    if (!drill) {
      playersCol.replaceChildren(el('p', { class: 'nrl-screen-empty', text: 'Pick a drill to see who’s up for it.' }));
    } else {
      const candidates = drillCandidates(club, drill.id);
      // Gone from the squad, or now blocked (an injury, a camp): off the selection.
      picked = picked.filter(id => candidates.some(c => c.player.id === id && c.block === null));
      const free = candidates.filter(c => c.block === null);
      const head = el('div', { class: 'nrl-drills-phead' },
        el('span', { text: `${drill.name} · ${drillEffectText(drill)}` }),
        el('span', { class: 'nrl-num', text: `${picked.length}/${DRILL_MAX_PLAYERS} picked` }));
      playersCol.replaceChildren(head,
        ...(free.length ? [] : [el('p', { class: 'nrl-drills-none', text: 'Nobody can do this one right now.' })]),
        ...[...free, ...candidates.filter(c => c.block !== null)].map(c => playerRow(c.player, c.block, drill)));
    }
    // The bar: price and what is left, or what stops the session.
    const price = drill ? drillPriceView(drill, club) : null;
    const cost = price?.cost ?? null;
    const held = drillHeldProblem(s);
    const lock = drill ? drillLockText(s, drill) : null;
    summary.replaceChildren(...(drill && cost ? [
      el('span', { class: 'nrl-drills-sumline' }, el('span', { class: 'nrl-drills-sumlabel', text: 'Price ' }), priceRow(cost, price!.was)),
      el('span', { class: 'nrl-drills-sumline', attrs: { 'data-drills-left': '' } }, el('span', { class: 'nrl-drills-sumlabel', text: 'Left after ' }),
        balanceRow({ electrolytes: s.clubLoop.electrolytes - cost.electrolytes, smarts: s.clubLoop.smarts - cost.smarts, snags: s.clubLoop.snags })),
    ] : [el('span', { class: 'nrl-drills-sumlabel', text: 'One drill, one to three players, one price.' })]));
    const why = held?.message ?? lock ?? (drill && !picked.length ? 'Pick one to three players.' : null);
    run.disabled = !drill || !!why;
    clear.disabled = picked.length === 0;
    status.textContent = message || (drill ? why ?? '' : '');
    status.classList.toggle('nrl-drills-warn', !!message || (!!drill && !!why && why !== 'Pick one to three players.'));
  }

  /** The confirm step: the preview the rules took, with Confirm and Cancel. */
  function review(): void {
    if (!activeDrill) return;
    const captured = captureDrillPreview(activeDrill, picked);
    if (!captured.ok) { message = captured.message; render(); return; }
    openConfirm(captured.preview);
  }

  function openConfirm(preview: DrillPreview, notice = ''): void {
    const drill = drillDef(preview.drillId)!;
    const note = el('p', { class: `nrl-drills-status${notice ? ' nrl-drills-warn' : ''}`, text: notice, attrs: { role: 'status', 'data-drills-confirm-status': '' } });
    const confirm = button('Confirm', () => {
      const result = confirmDrill(preview);
      if (result.ok) {
        picked = [];
        message = '';
        closeModal();
        render();
        openApplied(result.preview);
        return;
      }
      // Something moved since the preview: nothing was spent; confirm the new one or cancel.
      if (result.reason === 'changed') { openConfirm(result.preview, result.message); return; }
      closeModal();
      message = result.message;
      render();
    }, { class: 'nrl-btn-primary' });
    confirm.setAttribute('data-drills-confirm', '');
    const cancel = button('Cancel', () => closeModal(), { class: 'nrl-btn-outline' });
    cancel.setAttribute('data-drills-cancel', '');
    const card = el('div', { class: 'nrl-drills-dialog', attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': `Run ${drill.name}`, 'data-drills-dialog': '' } },
      el('h2', { text: `Run ${drill.name}?` }),
      el('div', { class: 'nrl-drills-dlist' }, ...preview.players.map(p => el('div', { class: 'nrl-drills-dline', attrs: { 'data-drill-preview': p.playerId } },
        el('span', { class: 'nrl-drills-pname', text: p.name }),
        el('span', { class: 'nrl-num' }, `${p.stat ? `${focusLabel(p.stat)} ` : ''}${changeText(p)}`,
          el('span', { class: 'nrl-pos', text: p.stat ? ` ${gainText(p.gain)}` : '' }))))),
      el('div', { class: 'nrl-drills-summary' },
        el('span', { class: 'nrl-drills-sumline' }, el('span', { class: 'nrl-drills-sumlabel', text: 'Price ' }), priceRow(preview.cost, preview.usualCost)),
        el('span', { class: 'nrl-drills-sumline' }, el('span', { class: 'nrl-drills-sumlabel', text: 'Left after ' }), balanceRow(preview.balanceAfter))),
      note,
      el('div', { class: 'nrl-drills-actions' }, cancel, confirm));
    // On a short phone at a large text size the player lines scroll; the title and the buttons hold still.
    openModal(card, { region: true, class: 'nrl-drills-modal' });
    confirm.focus();
  }

  /** After a confirm: the gains that were applied. */
  function openApplied(preview: DrillPreview): void {
    const drill = drillDef(preview.drillId)!;
    const done = button('Done', () => closeModal(), { class: 'nrl-btn-primary' });
    done.setAttribute('data-drills-done', '');
    openModal(el('div', { class: 'nrl-drills-dialog', attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': `${drill.name} done`, 'data-drills-applied': '' } },
      el('h2', { text: `${drill.name} done` }),
      el('div', { class: 'nrl-drills-dlist' }, ...preview.players.map(p => el('div', { class: 'nrl-drills-dline', attrs: { 'data-drill-applied': p.playerId } },
        el('span', { class: 'nrl-drills-pname', text: p.name }),
        el('span', { class: 'nrl-num' }, `${p.stat ? `${focusLabel(p.stat)} ` : ''}${changeText(p)}`,
          el('span', { class: 'nrl-pos', text: p.stat ? ` ${gainText(p.gain)}` : ` −${p.gain} wk` }))))),
      el('div', { class: 'nrl-drills-foot' },
        el('span', { class: 'nrl-drills-sumline' }, el('span', { class: 'nrl-drills-sumlabel', text: 'Bank ' }), balanceRow(preview.balanceAfter)),
        el('div', { class: 'nrl-drills-actions' }, done))), { region: true, class: 'nrl-drills-modal' });
    done.focus();
  }

  const lead = back ? [backButton(backLabel, back)] : [];
  const screen = el('div', { class: 'nrl-screen nrl-drills', attrs: { 'data-drills-screen': '' } },
    screenHead('Drills', { lead, sub, controls: [clear, run] }),
    bar,
    el('div', { class: 'nrl-drills-body' }, drillsCol, playersCol));
  const off = bus.on('state:changed', () => { if (screen.isConnected) render(); });
  openScreen(screen, off, 'squad');
  render();
  return screen;
}

const DRILLS_STYLE_ID = 'nrl-drills-styles';
/** The Drills screen's stylesheet; the scouts' confirm on Recruit borrows its dialog (#994). */
export function ensureDrillStyles(): void {
  if (typeof document === 'undefined' || document.getElementById(DRILLS_STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = DRILLS_STYLE_ID;
  style.textContent = DRILLS_CSS;
  document.head.appendChild(style);
}

/** Two columns on a phone on its side: the drills, then who can take the one picked. Each scrolls; the header and the bar under it hold still. */
export const DRILLS_CSS = `
.nrl-drills-bank { display: flex; align-items: center; gap: 6px; -webkit-line-clamp: unset; min-width: 0; }
.nrl-drills-bank-label, .nrl-drills-sumlabel { font-family: var(--nrl-f-num); font-size: 0.625rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--nrl-muted); }
.nrl-drills-body { flex: 1 1 auto; min-height: 0; display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); gap: 8px; }
.nrl-drills-list, .nrl-drills-players { min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 4px; }
.nrl-drills-drill, .nrl-drills-player {
  pointer-events: auto; cursor: pointer; font: inherit; color: var(--nrl-text); text-align: left;
  border: 0; border-radius: 10px; background: var(--nrl-panel); box-shadow: inset 0 0 0 1px var(--nrl-line);
  min-height: 44px; padding: 6px 10px; box-sizing: border-box; flex: 0 0 auto;
}
.nrl-drills-drill { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 2px 8px; align-items: baseline; }
.nrl-drills-drill .nrl-drills-why, .nrl-drills-drill .nrl-loop-balance { grid-column: 1 / -1; }
.nrl-drills-name { font-family: var(--nrl-f-label); font-weight: 700; font-size: 0.9375rem; letter-spacing: 0.03em; text-transform: uppercase; line-height: 1.15; }
.nrl-drills-effect { font-size: 0.75rem; color: var(--nrl-text-2); text-align: right; }
.nrl-drills-drill .nrl-loop-balance { font-size: 0.75rem; }
.nrl-drills-on { box-shadow: inset 0 0 0 2px var(--nrl-accent); }
.nrl-drills-locked .nrl-drills-name, .nrl-drills-locked .nrl-drills-effect, .nrl-drills-locked .nrl-loop-balance { opacity: 0.55; }
.nrl-drills-why { font-size: 0.75rem; color: var(--nrl-neg); }
.nrl-drills-phead { display: flex; justify-content: space-between; gap: 8px; font-family: var(--nrl-f-num); font-size: 0.6875rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--nrl-muted); padding: 2px 4px; position: sticky; top: 0; background: var(--nrl-sheet); z-index: 1; }
.nrl-drills-player { display: grid; grid-template-columns: 1.4em minmax(0, 1fr) auto; gap: 8px; align-items: center; }
.nrl-drills-tick { width: 1.2em; height: 1.2em; border-radius: 4px; box-shadow: inset 0 0 0 1px var(--nrl-outline, var(--nrl-line)); display: inline-flex; align-items: center; justify-content: center; color: var(--nrl-accent); font-weight: 700; }
.nrl-drills-blocked .nrl-drills-tick, .nrl-drills-blocked .nrl-drills-who { opacity: 0.5; }
.nrl-drills-who { display: flex; flex-direction: column; min-width: 0; }
.nrl-drills-pname { font-weight: 600; overflow-wrap: anywhere; }
.nrl-drills-pos { font-size: 0.6875rem; color: var(--nrl-muted); }
.nrl-drills-change { font-size: 0.875rem; white-space: nowrap; }
.nrl-drills-player .nrl-drills-why { text-align: right; }
.nrl-drills-cap { font-size: 0.6875rem; color: var(--nrl-muted); }
.nrl-drills-none { color: var(--nrl-text-2); margin: 4px; }
.nrl-drills-status { margin: 4px 0 0; font-size: 0.75rem; color: var(--nrl-text-2); flex: 0 0 auto; }
/* Empty, it takes no room (it stays in place for a screen reader). */
.nrl-drills-status:empty { margin: 0; }
.nrl-drills-status.nrl-drills-warn { color: var(--nrl-neg); }
.nrl-drills-bar { display: flex; align-items: center; flex-wrap: wrap; gap: 2px 14px; margin-bottom: 6px; flex: 0 0 auto; }
.nrl-drills-bar .nrl-drills-status { margin: 0; }
.nrl-drills-foot { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 4px 12px; padding-top: 6px; flex: 0 0 auto; }
.nrl-drills-summary { display: flex; flex-wrap: wrap; gap: 2px 14px; align-items: center; min-width: 0; }
.nrl-drills-sumline { display: inline-flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.nrl-drills-actions { display: flex; gap: 8px; margin-left: auto; }
/* The confirm and the gains: the list scrolls if it must; the head and the buttons hold still. */
.nrl-drills-modal .nrl-drills-dialog { display: flex; flex-direction: column; gap: 6px; max-height: 100%; min-height: 0; }
.nrl-modal.nrl-drills-modal { display: flex; flex-direction: column; overflow: hidden; }
.nrl-modal.nrl-drills-modal > .nrl-drills-dialog { flex: 1 1 auto; }
.nrl-drills-dialog h2 { margin: 0; font-family: var(--nrl-f-label); font-size: 1.125rem; letter-spacing: 0.03em; text-transform: uppercase; flex: 0 0 auto; }
.nrl-drills-dlist { display: flex; flex-direction: column; gap: 4px; min-height: 0; overflow-y: auto; overscroll-behavior: contain; }
.nrl-drills-dline { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 4px 10px; min-height: 32px; box-sizing: border-box; border-radius: 10px; background: var(--nrl-panel); flex: 0 0 auto; }
.nrl-drills-dialog .nrl-drills-summary, .nrl-drills-dialog .nrl-drills-actions, .nrl-drills-dialog .nrl-drills-foot, .nrl-drills-dialog .nrl-drills-status { flex: 0 0 auto; }
@media (max-height: 340px) {
  .nrl-drills-drill, .nrl-drills-player { padding: 4px 8px; }
  .nrl-drills .nrl-screen-head { margin-bottom: 4px; }
}
`;
