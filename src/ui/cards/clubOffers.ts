import { PORTRAIT_QUERY, ROTATE_ON_CLASS } from '../orientation';

/** Layout for the Missions and Supporters catalogues. The sheet handles the dock and safe-area insets. */
export function ensureClubOfferStyles(): void {
  const id = 'nrl-club-offer-styles';
  if (typeof document === 'undefined' || document.getElementById(id)) return;
  const style = document.createElement('style');
  style.id = id;
  style.textContent = clubOfferStyles;
  document.head.appendChild(style);
}

const clubOfferStyles = `
.nrl-club-offers-grid {
  --nrl-club-offer-width: 148px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, var(--nrl-club-offer-width)), var(--nrl-club-offer-width)));
  align-items: start;
  gap: 16px 8px;
  padding: 16px 6px 8px;
}
.nrl-club-offers-grid .nrl-cardpart { --nrl-cardpart-size: var(--nrl-club-offer-width); }
.nrl-club-offers-grid .nrl-cardpart-title { display: block; overflow: visible; }
.nrl-club-offers .nrl-screen-titles { min-width: 0; flex-wrap: wrap; gap: 4px 10px; }
.nrl-club-offers .nrl-drills-bank { flex-wrap: wrap; overflow: visible; }
.nrl-club-offers .nrl-btn:not(.nrl-screen-x) { min-height: 44px; }
.nrl-club-offers-bar {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 4px 10px;
  margin-top: 4px;
  padding: 4px 6px;
  border-radius: 10px;
  background: var(--nrl-panel);
  box-shadow: inset 0 0 0 1px var(--nrl-line);
}
.nrl-club-offers-bar[hidden] { display: none; }
.nrl-club-offers-details { flex: 1 1 auto; min-width: 0; overflow-wrap: anywhere; }
.nrl-club-offers-details .nrl-drills-summary { gap: 2px 8px; }
.nrl-club-offers-details .nrl-drills-status { margin: 2px 0 0; }
.nrl-club-offers-details .nrl-drills-status:empty { margin: 0; }
.nrl-club-offers-bar > .nrl-btn { flex: 0 0 auto; }
.nrl-club-offers-bar > .nrl-btn-primary:disabled {
  background: var(--nrl-raised);
  color: var(--nrl-text-2);
  opacity: 1;
}
@media (orientation: landscape) and (max-height: 420px) {
  .nrl-club-offers-grid { --nrl-club-offer-width: 132px; padding-top: 12px; }
  .nrl-club-offers-grid .nrl-cardpart { --nrl-cardpart-height: 184px; }
  .nrl-club-offers-grid .nrl-cardpart-art { min-block-size: 46px; }
  .nrl-club-offers-grid .nrl-cardpart-icon { width: 32px; height: 32px; }
}
@media (max-width: 440px) {
  .nrl-club-offers-grid { justify-content: center; }
  .nrl-club-offers-bar > .nrl-btn { padding-inline: 8px; }
}
@media ${PORTRAIT_QUERY} {
  html.${ROTATE_ON_CLASS} body:has(.nrl-club-offers) .nrl-rotate { display: none; }
  html.${ROTATE_ON_CLASS} body:has(.nrl-club-offers) :is(.nrl-dock-wrap, .nrl-hub-chips) { visibility: hidden; }
  html.${ROTATE_ON_CLASS} body:has(.nrl-club-offers) .nrl-toast-lane[data-lane="dock"] { bottom: calc(8px + var(--nrl-safe-b)); }
  html.${ROTATE_ON_CLASS} .nrl-club-offers {
    inset: 0 0 var(--nrl-toast-lift, 0px);
    border-radius: 0;
    padding: calc(10px + var(--nrl-safe-t)) calc(12px + var(--nrl-safe-r))
      calc(10px + var(--nrl-safe-b)) calc(12px + var(--nrl-safe-l));
  }
}
`;
