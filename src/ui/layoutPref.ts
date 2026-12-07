// src/ui/layoutPref.ts — how a screen remembers its layout (Cards / List, and Squad's
// Pitch) on this device, and the Cards / List switch that sets it. One module for every
// screen: a `layoutPref` per screen (its storage key, the layouts it knows, the default)
// and, for a plain Cards / List screen, `cardsListSwitch`. Don't read or write a view key
// with localStorage in a screen: tests/layoutPrefGuard.test.ts fails the build on it.
// The keys themselves stay in core/storageKeys.ts, so a saved pick survives the move.

import { segmented, type Segmented } from './dom';

/** The layouts Build and Recruit switch between. */
export type CardsList = 'cards' | 'list';

/** A screen's saved layout: read it when the screen opens, write it when the coach picks. */
export interface LayoutPref<L extends string> {
  /** The saved layout, or the default when nothing (or something unknown) is saved or storage is unavailable. */
  read(): L;
  /** Save a pick. The switch still works while device storage is unavailable. */
  write(layout: L): void;
}

/** The preference stored under `key`: one of `layouts`, else `fallback` (so a default can change without touching a saved pick). */
export function layoutPref<L extends string>(key: string, layouts: readonly L[], fallback: L): LayoutPref<L> {
  return {
    read() {
      try {
        const saved = localStorage.getItem(key);
        const known = layouts.find((l) => l === saved);
        if (known !== undefined) return known;
      } catch { /* The screen still opens when device storage is unavailable. */ }
      return fallback;
    },
    write(layout) {
      try { localStorage.setItem(key, layout); }
      catch { /* The switch still works while device storage is unavailable. */ }
    },
  };
}

export interface CardsListSwitchOptions {
  pref: LayoutPref<CardsList>;
  /** The layout showing now (the pref's `read()` when the screen opened). */
  current: CardsList;
  /** The control's aria-label ("Build view"). */
  label: string;
  /** The attribute each button carries for tests and the e2e walks ("data-build-layout"). */
  dataAttr: string;
  /** An extra class on the control. */
  class?: string;
  /** The screen's part: take the new layout, clear its selection, swap its DOM, re-render, scroll to the top. */
  onPick(layout: CardsList): void;
}

/** The Cards / List switch: saves the pick, marks the pressed button, runs `onPick`, and keeps focus on the pressed button. */
export function cardsListSwitch(opts: CardsListSwitchOptions): Segmented<CardsList> {
  const sw: Segmented<CardsList> = segmented<CardsList>([{ id: 'cards', label: 'Cards' }, { id: 'list', label: 'List' }], opts.current, (id) => {
    opts.pref.write(id);
    sw.set(id);
    opts.onPick(id);
    sw.buttons.get(id)?.focus({ preventScroll: true });
  }, { label: opts.label, ...(opts.class ? { class: opts.class } : {}) });
  for (const [id, b] of sw.buttons) { b.setAttribute(opts.dataAttr, id); b.removeAttribute('data-seg'); }
  return sw;
}
