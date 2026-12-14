import { DEFAULT_PLAYER_COLORS } from '../../config';
import { kitFromColors } from '../../art/match/kit';
import { portraitDataUrl } from '../../art/portrait';
import type { GameState, Player } from '../../core/state';
import type { MiniMissionPerson, MiniMissionUnit } from '../../data/miniMissions';
import type { MiniMissionDate } from '../../systems/miniMissions/settle';
import { miniMissionDateLabel } from '../../systems/miniMissions/view';
import { button, el } from '../dom';

export function miniPerson(s: GameState, who: MiniMissionPerson, player: Player | undefined, line: string, inspect?: () => void) {
  const club = s.league.clubs.find(c => c.squad?.some(p => p.id === who.id)) ?? s.league.clubs.find(c => c.id === s.clubId);
  const kit = kitFromColors(club?.colors ?? DEFAULT_PLAYER_COLORS, club?.id ?? s.clubId);
  const face = player ? el('img', { attrs:{ src:portraitDataUrl(player, kit), alt:'', width:'36', height:'41' } }) : null;
  const card = inspect ? button('', inspect) : el('div');
  card.setAttribute('data-mini-person', who.id);
  card.classList.add('nrl-mini-person');
  card.append(...(face ? [face] : []), el('span', {}, el('strong', {text:who.name}), el('span', {text:line})));
  if (inspect) card.setAttribute('aria-label', `View ${who.name} · ${line}`);
  return card;
}

export function miniDates(s: GameState, dates: MiniMissionDate[], unit: MiniMissionUnit) {
  const label = unit === 'league' ? 'Remaining games' : unit === 'recovery' ? 'Remaining recovery weeks' : 'Remaining training weeks';
  return el('section', {class:'nrl-mini-panel'}, el('h3', {text:label}), ...dates.map(date =>
    el('p',{ text:miniMissionDateLabel(s, date), attrs:{'data-mini-date':String(date.week)} })));
}

export function miniHeader(title: string, backLabel: string, back: () => void, action?: HTMLElement) {
  const cancel = button(`‹ ${backLabel}`, back, {class:'nrl-btn-outline'});
  cancel.setAttribute('data-mini-back','');
  return el('div', {class:'nrl-mini-head'}, cancel, el('h2',{text:title}), ...(action ? [action] : []));
}
