import type { Game, Hue } from '../domain/game';
import { ledger, roster } from '../domain/game';
import { characters, passMarks } from './house';
import { button, crest, esc, glyph, names, type Prefs } from './controls';
import { portrait } from './art';
import jersey from '../type/OFL-Jersey-10.txt?raw';
import plex from '../type/OFL-Plex.txt?raw';

export const colours: Record<Hue, string> = { teal: 'Teal', ruby: 'Ruby', azure: 'Azure' };
const closeBox = glyph('close', 'Close');
const finish = button('close', 'Back to the fair');
export function pane(title: string, body: string, canClose = true) {
  return `<div class="popup"><header><h2 id="dialog-title">${title}</h2>${canClose ? closeBox : ''}</header>${body}</div>`;
}

export function customise(g: Game) {
  const palette = (Object.keys(colours) as Hue[])
    .map((h) =>
      button(
        'color:' + h,
        crest() + colours[h],
        'swatch ' + h,
        `type="button" aria-pressed="${h === g.color}"`,
      ),
    )
    .join('');
  return pane(
    'Your house',
    `<form id="edit">
    <label for="house-name">House name</label>
    <input id="house-name" maxlength="16" autocomplete="off" value="${esc(g.name)}" required>
    <p id="validation" role="status">Up to 16 letters or numbers. Spaces, hyphens and apostrophes are welcome.</p>
    <div class="swatches" role="group" aria-label="Crest colour">${palette}</div>
    <button type="submit" class="primary">Save house</button>
  </form>`,
  );
}

export function meet(id: keyof typeof characters) {
  const profile = characters[id];
  return pane(
    profile.title,
    `<div class="introduction">${portrait(id)}
   <div><strong>${profile.role} · ${profile.trait}</strong><p>${profile.description}</p></div>
    </div>${id === 'torra' ? '<p>Her mare, Bramble, knows this fair so well she can find the apple stall in the dark.</p>' : ''}
    ${finish}`,
  );
}
export function guide(p: Prefs, atGate: boolean) {
  return pane(
    'How to play',
    `<article>
   <p><strong>Run a knightly house.</strong> Open the royal letter. Choose who rides and who takes the other job. The house with two stars takes the cup.</p>
   <p><strong>Watch the joust.</strong> Each pass awards one star. Your champion follows your plan on all three. At the first turn, you can make one call.</p>
   <p><b>Shine now</b> gives the second ride more magic at the expense of the last. <b>Save magic</b> does the reverse. Sim rest keeps any call you made.</p>
   <p>Entry and stabling cost eight gold. Earn three per star and three more for winning the cup. Check the winter ledger and open next spring’s invitation.</p>
   ${p.practice ? '<p>Practice leaves your saved house alone. Exit practice to go back.</p>' : p.transient ? '<p>This visit is unsaved. Keep this tab open.</p>' : '<p>Your house saves on this device. Reopen this copy in the same browser to continue.</p>'}
   </article>
   ${
     atGate && !p.practice
       ? `<section class="sandbox"><h3>Practise with Cael</h3>
     <p>Two close finals. Try each with and without a call. Practice leaves your house untouched.</p>
     <div class="actions">${button('demo:first', 'Cael’s return', 'secondary')}${button('demo:second', 'Iri’s reply', 'secondary')}</div></section>`
       : ''
   }
   <div class="settings">${setting('slow', 'Longer coaching turn', p.slow)}${setting('calm', 'Reduced motion', p.calm)}</div>
   <details><summary>Keyboard controls</summary><p>Tab moves between buttons and Enter selects. Escape pauses or resumes the joust. On the turn, press 1 for Shine now or 2 for Save magic.</p></details>
   <details><summary>Credits &amp; font licences</summary>
    <p>Knights’ Tourney · Brackenford Fair<br>Original festival music and sound effects</p>
    <details><summary>Jersey 10</summary><pre>${esc(jersey)}</pre></details>
    <details><summary>IBM Plex Sans</summary><pre>${esc(plex)}</pre></details>
   </details>
   ${finish}`,
  );
}
function setting(key: string, label: string, value: boolean) {
  return button(
    key,
    `<span>${label}</span><b>${value ? 'On' : 'Off'}</b>`,
    'switch',
    `aria-pressed="${value}"`,
  );
}
export function historyPanel(g: Game) {
  const l = ledger(g),
    r = roster(g);
  return pane(
    'Year one',
    `<p><b>House ${esc(g.name)}</b> · Brackenford Fair</p>
    <div class="summary-score">${names[g.hero]} &nbsp;${l.stars} – ${3 - l.stars}&nbsp; Iri ${passMarks(g)}</div>
    <p>${names[g.hero]} rode ${r.mount}. ${g.call === 'save' ? 'You saved magic for the last ride.' : g.call === 'shine' ? 'You called for a brighter second ride.' : 'Your champion followed the plan.'}</p>
    <p>${names[r.spare]} ${r.lesson ? 'taught Pip ' + r.lesson : 'delivered spring on Bramble'}. Next year brings the ${r.invitation}.</p>
    <p>12 gold − 8 fees + ${l.delivery} delivery + ${l.prize} for stars + ${l.bonus} bonus</p>
    <strong>Closing purse · ${l.balance} gold</strong>${finish}`,
  );
}
export function confirmRestart(g: Game) {
  return pane(
    'Start over?',
    `<p>Starting a new house replaces House ${esc(g.name)} and its letter in this browser. You can use practice to try another path and keep this house.</p>
    <div class="actions">${button('close', 'Keep house', 'secondary')}${button('restart', 'Replace house')}</div>`,
  );
}
export function storageAlert(unreadable: boolean) {
  return pane(
    unreadable ? 'Check your saved house' : 'Saving paused',
    `<p>${unreadable ? 'The saved house is unavailable or belongs to a different version. Your original data is untouched.' : 'The browser could not save this step. Storage may be full, or another tab may have changed the house. Your last good save is safe.'}</p>
    <p>${unreadable ? 'Retry to load the house.' : 'Retry to save.'} Unsaved progress lasts until you close or refresh this tab.</p>
    <div class="actions">${button('retry', 'Retry')}${button('transient', 'Play without saving', 'secondary')}</div>
    ${unreadable ? '' : button('reload', 'Reload the saved house', 'plain')}`,
    false,
  );
}
