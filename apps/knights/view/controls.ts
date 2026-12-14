import type { Game } from '../domain/game';
import { ledger } from '../domain/game';

const icons = {
  music:
    '<path d="M9 17V5l11-2v12M9 9l11-2"/><ellipse cx="6" cy="17" rx="3" ry="2.5"/><ellipse cx="17" cy="15" rx="3" ry="2.5"/>',
  muted: '<path d="M4 9h4l5-5v16l-5-5H4zM17 10l5 5m0-5-5 5"/>',
  back: '<path d="M11 5l-7 7 7 7m-7-7h16"/>',
  go: '<path d="M13 5l7 7-7 7M4 12h16"/>',
  edit: '<path d="M3 21l5-1L21 7l-4-4L4 16zM14 6l4 4"/>',
  close: '<path d="M5 5l14 14m0-14L5 19"/>',
  question: '<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 116 0c0 2-3 2-3 5m0 3v.1"/>',
  check: '<path d="M4 13l5 5L20 6"/>',
  pause: '<path d="M8 5v14M16 5v14" stroke-width="4"/>',
  play: '<path d="M6 4v16l13-8z" fill="currentColor"/>',
  skip: '<path d="M4 5v14l10-7zM19 5v14"/>',
  again: '<path d="M4 5v6h6M4 11a8 8 0 118 9"/>',
  mail: '<path d="M2 5h20v14H2zM3 6l9 7 9-7"/>',
  book: '<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
  cup: '<path d="M6 4h12c0 6-1 11-6 11S6 10 6 4zM6 6H2q0 6 6 6M18 6h4q0 6-6 6M12 15v5m-5 0h10"/>',
};
export const icon = (key: keyof typeof icons) =>
  `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="square" stroke-linejoin="round">${icons[key]}</svg>`;
export const sign = (n: number) => (n > 0 ? '+' + n : String(n));
export const names = { torra: 'Torra', cael: 'Cael', pip: 'Pip', iri: 'Iri' };
export const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const crest = (other = false) =>
  `<span class="crest${other ? ' silver' : ''}" aria-hidden="true"></span>`;
export const coin = '<span class="coin" aria-hidden="true"></span>';

export function button(action: string, content: string, style = 'primary', attrs = '') {
  return `<button class="${style}" data-do="${action}" ${attrs}>${content}</button>`;
}
export function glyph(key: keyof typeof icons, title: string, action: string = key, attrs = '') {
  return button(action, icon(key), 'glyph', `aria-label="${title}" title="${title}" ${attrs}`);
}

export interface Prefs {
  sound: boolean;
  calm: boolean;
  slow: boolean;
  practice: boolean;
  transient: boolean;
  comparison: string;
}
export function utilities(pref: Prefs) {
  return `<nav aria-label="Options">${glyph(pref.sound ? 'music' : 'muted', pref.sound ? 'Mute sound' : 'Enable sound', 'sound', `aria-pressed="${pref.sound}"`)}${glyph('question', 'Guide and settings', 'help')}</nav>`;
}
export function header(g: Game, pref: Prefs, title: string, back = false) {
  const canEdit = g.stage === 'gate';
  const account = ledger(g).balance;
  return `<header class="bar">
   ${back ? glyph('back', 'Go back') : ''}
   ${canEdit ? button('house', crest() + '<span>House ' + esc(g.name) + '</span>' + icon('edit'), 'identity', 'aria-label="Edit house name and colours"') : `<div class="identity">${crest()}<span>${title}</span></div>`}
   <div class="offset"></div>
   ${pref.practice ? button('leave', 'Exit practice', 'practice') : pref.transient ? '<span class="tag">Unsaved</span>' : ''}
   ${g.stage === 'result' ? '' : `<div class="balance" role="img" aria-label="${account} gold">${coin}${account}</div>`}${utilities(pref)}</header>`;
}
