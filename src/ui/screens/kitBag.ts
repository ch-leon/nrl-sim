import { bus } from '../../core/events';
import { getState } from '../../core/state';
import { GEAR, gearDef, type GearId } from '../../data/gear';
import { clubLoopOn } from '../../systems/clubLoop';
import { previewGear, wornGear, type GearPreview } from '../../systems/gear';
import { captureGearPreview, confirmGear } from '../../systems/gearCommit';
import { gearIcon } from '../clubLoop';
import { backButton, button, closeModal, el, openModal, openScreen, screenHead } from '../dom';
import { gearReviewCopy, gearSourceText } from '../gearCopy';
import { ensureScreenStyles, posShort } from './recruit';

interface KitBagOptions {
  back: () => void;
  backLabel?: string;
  gearId?: GearId;
  playerId?: string;
}

export function openKitBagScreen({ back, backLabel = 'Squad', gearId, playerId }: KitBagOptions): HTMLElement | null {
  const initial = getState();
  if (!clubLoopOn(initial)) return null;
  ensureScreenStyles();
  ensureKitBagStyles();

  let selected: GearId | null = gearId ?? (playerId ? wornGear(initial, playerId)?.item.id ?? null : null);
  const count = el('span', { class: 'nrl-num nrl-kit-count' });
  const catalogue = el('div', { class: 'nrl-kit-list', attrs: { 'aria-label': 'Gear catalogue' } });
  const players = el('div', { class: 'nrl-kit-list', attrs: { 'aria-label': 'Players' } });
  const status = el('p', { class: 'nrl-kit-status', attrs: { role: 'status' } });
  const screen = el('div', { class: 'nrl-screen nrl-kit', attrs: { 'data-kit-bag': '' } },
    screenHead('Kit bag', { lead: [backButton(backLabel, back)], controls: [count] }),
    status, el('div', { class: 'nrl-kit-columns' }, catalogue, players));

  function render(): void {
    const state = getState();
    const bag = state.clubLoop.gear;
    const ownedIds = new Set(bag.owned.map(item => item.gearId));
    if (selected && !ownedIds.has(selected)) selected = null;
    count.textContent = `${ownedIds.size} of ${GEAR.length}`;
    catalogue.replaceChildren(...GEAR.map(item => {
      const owned = ownedIds.has(item.id);
      const wearer = state.squad.find(p => p.id === bag.worn[item.id]?.playerId);
      const worn = wearer ? wornGear(state, wearer.id) : null;
      const tile = el(owned ? 'button' : 'div', {
        class: `nrl-kit-tile${owned ? '' : ' nrl-kit-locked'}`,
        attrs: { 'data-kit-item': item.id, ...(owned ? { type: 'button', 'aria-pressed': String(selected === item.id) } : {}) },
      }, gearIcon(item.id, { locked: !owned }),
      el('span', { class: 'nrl-kit-details' },
        el('strong', { text: item.name }),
        el('span', { text: item.effect, attrs: { 'data-kit-effect': '' } }),
        el('span', { class: 'nrl-kit-meta', text: gearSourceText(item), attrs: { 'data-kit-source': '' } }),
        ...(owned ? [el('span', { class: 'nrl-kit-wearer', text: wearer
          ? `${wearer.name}${worn?.wornIn ? '' : ' · Still wearing in'}` : 'In the kit bag', attrs: { 'data-kit-wearer': '' } })] : [])));
      if (owned) tile.addEventListener('click', () => {
        selected = item.id;
        status.textContent = '';
        players.scrollTop = 0;
        render();
        catalogue.querySelector<HTMLElement>(`[data-kit-item="${item.id}"]`)?.focus({ preventScroll: true });
      });
      return tile;
    }));

    if (!selected) {
      players.replaceChildren(el('p', { class: 'nrl-kit-meta', text: ownedIds.size ? 'Pick a piece of gear.' : 'Nothing on the pegs yet.' }));
      return;
    }

    const item = gearDef(selected);
    const wearerId = bag.worn[item.id]?.playerId;
    const removal = previewGear(state, item.id, null);
    const heading = el('h3', { text: item.name });
    if (!removal.ok) {
      players.replaceChildren(heading, el('p', { text: removal.message }));
      return;
    }

    const squad = state.squad.filter(p => !p.junior && !p.departed)
      .sort((a, b) => Number(b.id === playerId) - Number(a.id === playerId));
    const takeOff = button('Take off', () => review(item.id, null, takeOff), { class: 'nrl-btn-outline' });
    players.replaceChildren(heading,
      ...(wearerId ? [takeOff] : []),
      ...squad.map(p => {
        const current = wornGear(state, p.id);
        const result = previewGear(state, item.id, p.id);
        const detail = !result.ok ? result.message : current?.item.name ?? 'No gear';
        const row = el('button', {
          class: 'nrl-kit-player', attrs: { type: 'button', 'data-kit-player': p.id },
        }, el('strong', { text: `${p.name} · ${posShort(p.position)}` }), el('span', { class: 'nrl-kit-meta', text: detail }));
        row.disabled = !result.ok || p.id === wearerId;
        row.addEventListener('click', () => review(item.id, p.id, row));
        return row;
      }));
  }

  function review(id: GearId, target: string | null, trigger: HTMLElement): void {
    const result = captureGearPreview(id, target);
    if (!result.ok) { status.textContent = result.message; return; }
    showConfirm(result.preview, trigger);
  }

  function showConfirm(preview: GearPreview, trigger: HTMLElement, message = ''): void {
    const copy = gearReviewCopy(preview);
    const note = el('p', { class: 'nrl-kit-status', text: message, attrs: { role: 'status' } });
    const cancel = button('Cancel', () => closeModal(), { class: 'nrl-btn-outline' });
    const confirm = button('Confirm', () => {
      const result = confirmGear(preview);
      if (result.ok) {
        status.textContent = result.preview.moves.some(move => move.worksAfter) ? 'Gear changed. Works from next week.' : 'Back in the kit bag.';
        closeModal();
      } else if (result.reason === 'changed' && result.preview.ok && result.preview.preview.moves.length) {
        showConfirm(result.preview.preview, trigger, result.message);
      } else {
        note.textContent = result.message;
        if (result.reason === 'changed' || result.reason === 'no-change') confirm.disabled = true;
      }
    }, { class: 'nrl-btn-primary' });
    const title = preview.player ? `Give ${preview.player.name} ${preview.item.name}?` : `Take off ${preview.item.name}?`;
    openModal(el('div', { class: 'nrl-kit-dialog', attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': title } },
      el('h2', { text: title }),
      ...(copy.current ? [el('p', { text: copy.current })] : []),
      el('ul', {}, ...copy.moves.map(text => el('li', { text }))),
      note,
      el('div', { class: 'nrl-kit-actions' }, cancel, confirm)),
    { region: true, onRemove: () => {
      const focus = trigger.isConnected ? trigger : catalogue.querySelector<HTMLElement>('[aria-pressed="true"]');
      focus?.focus({ preventScroll: true });
    } });
    cancel.focus();
  }

  const off = bus.on('state:changed', render);
  openScreen(screen, off, 'squad');
  render();
  catalogue.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: 'nearest' });
  return screen;
}

export function ensureKitBagStyles(): void {
  if (document.getElementById('nrl-kit-styles')) return;
  document.head.append(el('style', { attrs: { id: 'nrl-kit-styles' }, text: `
.nrl-kit-count { align-self: center; color: var(--nrl-text-2); }
.nrl-kit-columns { flex: 1 1 auto; min-height: 0; display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); gap: 8px; }
.nrl-kit-list { min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 4px; }
.nrl-kit-list > * { flex: 0 0 auto; }
.nrl-kit-list h3, .nrl-kit-list p { margin: 4px 0; }
.nrl-kit-tile, .nrl-kit-player {
  min-height: 44px; width: 100%; padding: 8px; border: 1px solid var(--nrl-line); border-radius: 8px;
  background: var(--nrl-panel); font: inherit; font-size: 0.8125rem; text-align: left; color: var(--nrl-text);
  overflow-wrap: anywhere;
}
button.nrl-kit-tile, .nrl-kit-player { pointer-events: auto; cursor: pointer; }
.nrl-kit-tile { display: flex; align-items: flex-start; gap: 8px; }
.nrl-kit-tile > .nrl-gear-icon { width: 1.75rem; height: 2rem; }
.nrl-kit-locked { background: transparent; color: var(--nrl-text-2); }
.nrl-kit-tile[aria-pressed="true"] { border-color: var(--nrl-accent); }
.nrl-kit-details, .nrl-kit-player { display: flex; flex-direction: column; gap: 2px; }
.nrl-kit-meta { color: var(--nrl-text-2); }
.nrl-kit-wearer { color: var(--nrl-accent); }
.nrl-kit-player:disabled { cursor: default; color: var(--nrl-text-2); }
.nrl-kit-status { margin: 0; color: var(--nrl-accent); font-size: 0.8125rem; }
.nrl-kit-status:empty { display: none; }
.nrl-kit-dialog { display: grid; gap: 8px; overflow-wrap: anywhere; }
.nrl-kit-dialog h2, .nrl-kit-dialog p, .nrl-kit-dialog ul { margin: 0; }
.nrl-kit-dialog h2 { font-family: var(--nrl-f-label); font-size: 1.25rem; }
.nrl-kit-dialog ul { padding-inline-start: 1.25em; }
.nrl-kit-dialog li + li { margin-top: 4px; }
.nrl-kit-actions { display: flex; justify-content: flex-end; gap: 8px; }
.nrl-player-gear { display: flex; align-items: center; gap: 8px; padding: 8px; border: 1px solid var(--nrl-line); border-radius: 8px; }
.nrl-player-gear > .nrl-kit-details { flex: 1; min-width: 0; overflow-wrap: anywhere; font-size: 0.8125rem; }
` }));
}
