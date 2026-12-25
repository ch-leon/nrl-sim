// src/ui/screens/spendPoints.ts — SQUAD ▸ Stat points: every player with banked points on one
// screen, his four stats beside him. A tap puts one point in, up to the stat's ceiling. Undo takes
// back the last spend made here, and Auto-spend rest leaves what's left to the training focus.
// Rows hold their place as they are spent, so the next tap never lands on a different player.
// DOM UI kit only; no Phaser.

import { armedTap, backButton, button, el, hintScroll, keepScroll, openScreen, screenHead } from '../dom';
import { bus } from '../../core/events';
import { getState, stateInstallation, type GameState, type Player, type PlayerStats } from '../../core/state';
import { DEFAULT_PLAYER_COLORS } from '../../config';
import { playerStars, shownStats } from '../../data/player';
import { kitFromColors } from '../../art/match/kit';
import { portraitDataUrl } from '../../art/portrait';
import { PLAYER_ID } from '../../systems/fixtures';
import { missionSpendWarning } from '../../systems/miniMissions/headroom';
import {
  focusLabel, playersWithSpendablePoints, spendByFocus, spendPoint, spendPointBlock, spendSquadByFocus, spendSquadPoint,
  undoSquadSpend, type PointSpend,
} from '../../systems/training';
import { activeMiniMission, markMiniMission } from '../miniMission';
import { ensurePartsStyles, starsEl } from '../parts';
import { ensurePlayerTableStyles, posShort } from '../playerTable';
import { surname } from '../../world/readability';
import { openPlayerPage } from './player';
import { STAT_HEAD, openSquadScreen, sortSquad } from './squad';

/** The screen ◂ goes back to. */
export interface SpendOrigin { label: string; open: () => void }

const plural = (n: number): string => `${n} point${n === 1 ? '' : 's'}`;
/** What `after` costs a mini mission's promised gains, or '' when it costs nothing. */
const costOf = (s: GameState, p: Player, after: Player): string =>
  shownStats(p.position).flatMap((k) => missionSpendWarning(s, p, k, after.stats[k]) ?? []).join(' ');

export function openSpendPointsScreen(from: SpendOrigin = { label: 'Squad', open: () => openSquadScreen() }): void {
  ensurePlayerTableStyles();
  ensurePartsStyles();
  ensureSpendStyles();
  const installation = stateInstallation();
  // Everyone listed since the screen opened: a player stays in his row once his points are gone.
  const listed = new Set<string>();
  const spends: PointSpend[][] = [];
  let ask: { text: string; yes: () => void; no: () => void } | null = null;
  // When the question last opened or closed. A tap straight after is the same stab at the screen
  // (#617), so it can't answer the question, or land on what the question was covering.
  let askedAt = -Infinity;
  const sameStab = (): boolean => !armedTap(performance.now() - askedAt);

  const list = el('div', { class: 'nrl-grid-body nrl-spend-list' });
  hintScroll(list);
  const summary = el('span', { class: 'nrl-screen-sub', attrs: { role: 'status', 'data-spend-summary': '' } });
  const warning = el('div', { class: 'nrl-spend-ask', attrs: { role: 'alert' } });

  /** Spend now, or ask first when it would cut a mini mission's bonus. */
  const spend = (cost: string, run: () => PointSpend[], to?: string): void => {
    const go = (): void => {
      const made = run();
      if (made.length) spends.push(made);
      render();
    };
    if (!cost) { go(); return; }
    /** Close the question, and go back to what asked it. */
    const answer = (then: () => void): void => {
      if (sameStab()) return;
      ask = null;
      askedAt = performance.now();
      then();
      const back = to ? list.querySelector<HTMLButtonElement>(`[data-spend-to="${to}"]`) : rest;
      (back && !back.disabled ? back : undo).focus({ preventScroll: true });
    };
    ask = { text: cost, yes: () => answer(go), no: () => answer(render) };
    askedAt = performance.now();
    render();
    warning.querySelector<HTMLButtonElement>('[data-mini-spend-cancel]')?.focus();
  };

  const undo = button('Undo', () => {
    if (ask || sameStab()) return;
    const last = spends.pop();
    // Something else has changed that player since: what came before can't be taken back either.
    if (last && !undoSquadSpend(last)) spends.length = 0;
    render();
  }, { class: 'nrl-btn-outline' });
  undo.setAttribute('data-spend-undo', '');
  undo.title = 'Take back your last spend on this screen';
  const rest = button('Auto-spend rest', () => {
    if (ask || sameStab()) return;
    const s = getState();
    const focus = s.training?.focus ?? 'balanced';
    const costs = playersWithSpendablePoints(s).map((p) => costOf(s, p, spendByFocus(p, focus)));
    spend(costs.filter(Boolean).join(' '), spendSquadByFocus);
  }, { class: 'nrl-btn-outline' });
  rest.setAttribute('data-spend-rest', '');

  const statButton = (p: Player, key: keyof PlayerStats, focus: string): HTMLElement => {
    const value = Math.round(p.stats[key]);
    const capped = p.stats[key] >= (p.ceilings[key] ?? p.stats[key]);
    const raised = spends.some((made) => made.some((m) => m.after.id === p.id && m.after.stats[key] > m.before.stats[key]));
    const btn = button('', () => {
      if (ask || sameStab()) return;
      const s = getState();
      const live = s.squad.find((q) => q.id === p.id);
      if (!live || spendPointBlock(live, key)) return;
      spend(costOf(s, live, spendPoint(live, key)), () => {
        const before = getState().squad.find((q) => q.id === p.id);
        if (!before || !spendSquadPoint(p.id, key)) return [];
        return [{ before, after: getState().squad.find((q) => q.id === p.id)! }];
      }, `${p.id}:${key}`);
    }, { class: `nrl-spend-stat nrl-btn-outline${raised ? ' nrl-spend-raised' : ''}${focus === key ? ' nrl-spend-focus' : ''}` });
    btn.append(
      el('span', { class: 'nrl-spend-key', text: STAT_HEAD[key] }),
      el('span', { class: 'nrl-num', text: String(value) }),
      el('span', { class: 'nrl-spend-mark', text: capped ? 'Max' : raised ? '▲' : (p.unspentPoints ?? 0) > 0 ? '+' : '' }));
    btn.setAttribute('data-spend-to', `${p.id}:${key}`);
    btn.setAttribute('aria-label', `${p.name}, ${STAT_LABEL[key]} ${value}${capped ? ', at ceiling' : '. Put a point in'}`);
    btn.disabled = spendPointBlock(p, key) !== null;
    return btn;
  };

  // Every redraw leaves the list on the row it was on, so the next player is still under the finger.
  const render = (): void => keepScroll(list, draw);
  const draw = (): void => {
    const s = getState();
    // Another career is in: nothing here belongs to it.
    if (stateInstallation() !== installation) { spends.length = 0; listed.clear(); ask = null; }
    const ready = new Set(playersWithSpendablePoints(s).map((p) => p.id));
    for (const id of ready) listed.add(id);
    const focused = (document.activeElement as HTMLElement | null)?.getAttribute?.('data-spend-to');
    const men = sortSquad(s.squad.filter((p) => listed.has(p.id)), 'position');
    const left = men.reduce((n, p) => n + (ready.has(p.id) ? p.unspentPoints ?? 0 : 0), 0);
    const focus = s.training?.focus ?? 'balanced';
    summary.textContent = left ? `${plural(left)} to spend` : men.length ? 'All points spent' : '';
    undo.disabled = spends.length === 0;
    rest.disabled = left === 0;
    rest.title = `Spends what's left by your training focus: ${focusLabel(focus)}`;

    warning.hidden = !ask;
    warning.replaceChildren();
    for (const under of [head, list]) {
      if (ask) under.setAttribute('inert', '');
      else under.removeAttribute('inert');
    }
    if (ask) {
      const cancel = button('Cancel', ask.no, { class: 'nrl-btn-outline' });
      cancel.setAttribute('data-mini-spend-cancel', '');
      const confirm = button('Spend', ask.yes, { class: 'nrl-btn-primary' });
      confirm.setAttribute('data-mini-spend-confirm', '');
      warning.append(el('span', { text: ask.text, attrs: { 'data-mini-spend-warning': '' } }), cancel, confirm);
    }

    if (!men.length) {
      list.replaceChildren(el('div', { class: 'nrl-screen-empty', text: 'No players have stat points to spend.' }));
      return;
    }
    const mission = activeMiniMission(s);
    const kit = kitFromColors(s.league.clubs.find((c) => c.id === PLAYER_ID)?.colors ?? DEFAULT_PLAYER_COLORS, PLAYER_ID);
    list.replaceChildren(...men.map((p) => {
      const points = ready.has(p.id) ? p.unspentPoints ?? 0 : 0;
      const who = el('button', {
        class: 'nrl-spend-who',
        attrs: { type: 'button', 'data-spend-player': p.id, 'aria-label': `${p.name}, ${plural(points)} to spend. Open player page` },
        onClick: () => {
          if (ask || sameStab()) return;
          openPlayerPage(p, { kind: 'squad' }, { spend: true, restoreSquad: () => openSpendPointsScreen(from) });
        },
      },
        el('img', { class: 'nrl-squad-face', attrs: { src: portraitDataUrl(p, kit), alt: '', width: '28', height: '32' } }),
        el('span', { class: 'nrl-spend-id' },
          el('b', {}, el('span', { class: 'nrl-spend-first', text: p.name.slice(0, -surname(p.name).length) }), surname(p.name)),
          el('span', { class: 'nrl-spend-meta' }, `${posShort(p.position)} · age ${p.age}`, starsEl(playerStars(p), { size: 11 }))));
      markMiniMission(who, p.id, mission);
      return el('div', { class: 'nrl-spend-row', attrs: { 'data-spend-row': p.id } },
        who,
        ...shownStats(p.position).map((key) => statButton(p, key, focus)),
        el('span', { class: 'nrl-spend-count', text: points ? `${points} left` : '✓' }));
    }));
    if (focused) {
      const same = list.querySelector<HTMLButtonElement>(`[data-spend-to="${focused}"]`);
      (same && !same.disabled ? same : list.querySelector<HTMLButtonElement>('[data-spend-to]:not([disabled])') ?? undo).focus({ preventScroll: true });
    }
  };

  const head = screenHead('Spend points', { lead: [backButton(from.label, from.open)], sub: summary, controls: [undo, rest] });
  let off = (): void => {};
  openScreen(el('div', { class: 'nrl-screen nrl-spend' }, el('div', { class: 'nrl-spend-top' }, head, warning), list), () => off(), 'squad');
  render();
  off = bus.on('state:changed', render);
}

const STAT_LABEL: Readonly<Record<keyof PlayerStats, string>> = {
  speed: 'Speed', strength: 'Strength', stamina: 'Stamina', handling: 'Handling', kicking: 'Kicking', footyIQ: 'Footy IQ',
};

const SPEND_STYLE_ID = 'nrl-spend-styles';
function ensureSpendStyles(): void {
  if (document.getElementById(SPEND_STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = SPEND_STYLE_ID;
  style.textContent = SPEND_CSS;
  document.head.appendChild(style);
}

export const SPEND_CSS = `
.nrl-spend .nrl-screen-head :is(.nrl-screen-title, .nrl-screen-sub) { white-space: nowrap; }
/* The question covers the header, so it never moves the rows under a finger. */
.nrl-spend-top { position: relative; flex: none; }
.nrl-spend-ask { position: absolute; inset: 0 0 auto; z-index: 2; min-height: 100%; box-sizing: border-box; display: flex; align-items: center; gap: 8px; background: var(--nrl-sheet); font-size: 0.8125rem; line-height: 1.25; }
.nrl-spend-ask[hidden] { display: none; }
.nrl-spend-ask > span { flex: 1 1 auto; min-width: 0; }
.nrl-spend-ask > .nrl-btn { flex: none; min-height: 44px; }
.nrl-spend-row { flex: none; display: grid; grid-template-columns: minmax(6.5rem, 1fr) repeat(4, minmax(0, 5.6rem)) 3rem; align-items: center; column-gap: 6px; padding: 3px 0; border-bottom: 1px solid var(--nrl-line); }
.nrl-spend-who { display: flex; align-items: center; gap: 8px; min-width: 0; min-height: 44px; padding: 0; border: 0; background: none; color: inherit; font: inherit; text-align: start; cursor: pointer; }
.nrl-spend-who > .nrl-squad-face { flex: none; width: 28px; height: 32px; border-radius: 6px; background: var(--nrl-raised); }
.nrl-spend-id { display: grid; min-width: 0; line-height: 1.25; }
.nrl-spend-id > b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.875rem; }
.nrl-spend-meta { display: flex; align-items: center; gap: 5px; font-size: 0.75rem; color: var(--nrl-text-2); white-space: nowrap; overflow: hidden; }
.nrl-btn.nrl-spend-stat { min-width: 0; min-height: 44px; padding: 0 7px; display: flex; align-items: center; justify-content: space-between; gap: 3px; font-size: 0.9375rem; touch-action: manipulation; }
.nrl-spend-key { font-size: 0.6875rem; color: var(--nrl-text-2); }
.nrl-spend-focus > .nrl-spend-key, .nrl-spend-mark { color: var(--nrl-accent); }
.nrl-spend-mark { min-width: 0.8em; text-align: end; font-size: 0.75rem; }
.nrl-spend-stat:enabled:not(.nrl-spend-raised) > .nrl-spend-mark { font-size: 1.125rem; }
.nrl-btn.nrl-spend-stat:disabled { opacity: 0.55; }
.nrl-btn.nrl-spend-raised, .nrl-btn.nrl-spend-raised:disabled { opacity: 1; border-color: var(--nrl-pos); color: var(--nrl-pos); }
.nrl-spend-raised > .nrl-spend-mark { color: inherit; }
.nrl-spend-count { text-align: end; font-size: 0.8125rem; font-weight: 700; white-space: nowrap; color: var(--nrl-accent); }
/* A narrow phone, or bigger text: the title and stars go, and the buttons and stats keep their room. */
/* By the sheet, not the screen: a rail and a notch leave an 844px phone about 540px, where surnames were cut. */
.nrl-spend { container: nrl-spend / inline-size; }
@container nrl-spend (max-width: 40rem) {
  .nrl-spend .nrl-screen-title { display: none; }
  .nrl-spend-row { grid-template-columns: minmax(5.5rem, 1fr) repeat(4, minmax(0, 4.75rem)) 2.5rem; column-gap: 4px; }
  .nrl-spend-meta > .nrl-stars { display: none; }
  .nrl-btn.nrl-spend-stat { padding: 0 5px; }
}
html[data-text-size] .nrl-spend-meta > .nrl-stars { display: none; }
@media (max-width: 900px) {
  html[data-text-size] .nrl-spend .nrl-screen-title { display: none; }
  html[data-text-size] .nrl-spend-row { grid-template-columns: minmax(6rem, 1fr) repeat(4, minmax(0, 4.75rem)) 2.75rem; column-gap: 4px; }
}
@container nrl-spend (max-width: 37rem) {
  html[data-text-size] .nrl-spend-row { grid-template-columns: minmax(4rem, 1fr) repeat(4, minmax(0, 4.25rem)) 2.25rem; }
  html[data-text-size] .nrl-spend-who > .nrl-squad-face, html[data-text-size] .nrl-spend-first { display: none; }
  html[data-text-size] .nrl-spend-who[data-mini-marker] { padding-inline-start: 22px; }
}
/* A 667px phone at Normal: the faces go too, or a long surname was cut. */
@container nrl-spend (max-width: 34rem) {
  .nrl-spend-who > .nrl-squad-face { display: none; }
}
/* 568px at Larger: a stat's name goes over its number, or MAX ran into the next one, and the rows keep the count. */
@container nrl-spend (max-width: 24rem) {
  html[data-text-size] .nrl-spend-row { grid-template-columns: minmax(4rem, 1fr) repeat(4, minmax(0, 3.5rem)) 2.25rem; }
  .nrl-btn.nrl-spend-stat { flex-wrap: wrap; align-content: center; gap: 0 3px; line-height: 1.1; }
  .nrl-spend-stat > .nrl-spend-key { flex: 1 0 100%; text-align: start; }
  .nrl-spend .nrl-screen-sub { display: none; }
  .nrl-spend-id > b { white-space: normal; overflow-wrap: anywhere; line-height: 1.1; }
}
`;
