import { FACILITY_PLOTS, STADIUM_SITE, sameGroundCell } from '../data/grounds';
import { stampMovement } from '../systems/economy';
import { emptyFinance, type GameState, type PlacedFacility } from './state';

/** Retain the most developed copy and return any recorded investment in extras. */
export function placeSavedGrounds(state: GameState): { state: GameState; refund: number } {
  const keep = new Map<PlacedFacility['defId'], PlacedFacility>();
  for (const f of state.facilities) {
    const old = keep.get(f.defId);
    if (!old || f.level > old.level
      || (f.level === old.level && (f.constructionSpend ?? 0) > (old.constructionSpend ?? 0))) {
      keep.set(f.defId, f);
    }
  }
  const retained = state.facilities.filter(f => keep.get(f.defId) === f);
  const refund = state.facilities.reduce((total, f) =>
    total + (keep.get(f.defId) === f ? 0 : (f.constructionSpend ?? 0)), 0);
  const open = FACILITY_PLOTS.filter(p => !retained.some(f => f.defId !== 'grandstand' && sameGroundCell(p, f.x, f.y)));
  const facilities = retained.map(f => {
    if (f.defId === 'grandstand') {
      return sameGroundCell(STADIUM_SITE, f.x, f.y) ? f : { ...f, ...STADIUM_SITE };
    }
    if (FACILITY_PLOTS.some(p => sameGroundCell(p, f.x, f.y))) return f;
    // Keep existing fixed locations first. Map the rest to the nearest unused lot.
    const nearest = open.reduce((best, p) => {
      const d = (p.x - f.x) ** 2 + (p.y - f.y) ** 2;
      return d < best.distance ? { distance: d, site: p } : best;
    }, { distance: Infinity, site: open[0]! }).site;
    open.splice(open.indexOf(nearest), 1);
    return { ...f, ...nearest };
  });
  if (facilities.length === state.facilities.length && facilities.every((f, i) => f === state.facilities[i])) {
    return { state, refund: 0 };
  }
  if (refund === 0) return { state: { ...state, facilities }, refund };
  const { season } = stampMovement(state, 'demolish:grounds-layout');
  const books = state.finance.some(row => row.season === season)
    ? state.finance
    : [...state.finance, emptyFinance(season)].sort((a, b) => a.season - b.season);
  const finance = books.map(row => row.season === season ? { ...row, facilities: row.facilities + refund } : row);
  return { state: { ...state, facilities, money: state.money + refund, finance }, refund };
}
