// The scrolling catalogue and fixed action bar used by the Staff and Playbook sheets.
import { ensureCardPartStyles } from './styles';

export function markShopCard(card: HTMLElement | null, selected: boolean): void {
  card?.setAttribute('aria-pressed', String(selected));
  card?.toggleAttribute('data-selected', selected);
}

export function ensureCardShopStyles(): void {
  ensureCardPartStyles();
  if (document.getElementById('nrl-card-shop-styles')) return;
  const style = document.createElement('style');
  style.id = 'nrl-card-shop-styles';
  style.textContent = `
.nrl-shop-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
  overscroll-behavior: contain;
}
.nrl-shop-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 148px), 148px));
  gap: 16px 12px;
  margin: 0;
  padding: 18px 8px 8px;
  list-style: none;
}
.nrl-shop-grid > li { display: flex; min-width: 0; }
.nrl-shop-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 12px;
  flex: 0 0 auto;
  padding: 6px 8px 0;
  border-top: 1px solid var(--nrl-line);
  background: var(--nrl-sheet);
}
.nrl-shop-bar:empty { display: none; }
.nrl-shop-summary { flex: 1 1 240px; min-width: 0; overflow-wrap: anywhere; }
.nrl-shop-summary b { display: block; font-size: .875rem; }
.nrl-shop-detail, .nrl-shop-reason { margin: 2px 0 0; color: var(--nrl-text-2); font-size: .75rem; line-height: 1.3; }
.nrl-shop-reason { color: var(--nrl-accent); }
.nrl-shop-bar .nrl-btn { min-width: 44px; min-height: 44px; white-space: normal; }
.nrl-shop-bar .nrl-btn[aria-disabled="true"] { opacity: .65; }
.nrl-card-shop .nrl-screen-x { width: 44px; min-height: 44px; }
@media (max-width: 520px) {
  .nrl-card-shop .nrl-screen-head { gap: 6px; flex-wrap: wrap; }
  .nrl-card-shop .nrl-screen-head > .nrl-screen-tools { order: 1; flex-basis: 100%; }
  .nrl-card-shop .nrl-screen-tools:empty { display: none; }
  .nrl-card-shop .nrl-screen-head > .nrl-screen-titles { flex: 1 1 0; flex-wrap: wrap; gap: 3px 8px; min-width: 0; }
  .nrl-card-shop .nrl-screen-title { white-space: normal; }
  .nrl-card-shop .nrl-screen-sub { display: block; overflow: visible; }
  .nrl-shop-bar .nrl-btn { margin-inline-start: auto; }
}
/* Keep these sheets available when the coach holds a phone upright, as with Cards. */
@media (orientation: portrait) and (pointer: coarse) {
  html.nrl-rotate-on body:has(.nrl-card-shop) .nrl-rotate { display: none; }
  html.nrl-rotate-on body:has(.nrl-card-shop) .nrl-dock { visibility: hidden; }
  html.nrl-rotate-on body:has(.nrl-card-shop) .nrl-toast-lane[data-lane="dock"] { bottom: calc(20px + var(--nrl-safe-b)); }
  html.nrl-rotate-on .nrl-card-shop {
    inset: 0;
    border-radius: 0;
    padding: calc(10px + var(--nrl-safe-t)) calc(12px + var(--nrl-safe-r))
      calc(10px + var(--nrl-safe-b) + var(--nrl-toast-lift, 0px)) calc(12px + var(--nrl-safe-l));
  }
}
`;
  document.head.append(style);
}
