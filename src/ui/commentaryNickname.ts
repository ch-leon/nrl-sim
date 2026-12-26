import { commentaryNicknames, isCommentaryName, spokenName, type CommentaryName } from '../data/commentaryNames';
import { cleanName } from '../data/names';
import { initAudio } from '../fx/audio';
import { hasCallerClip } from '../fx/callerCAssets';
import { CallerCCache } from '../fx/callerCCache';
import { callerCEnabled, commentaryMode } from '../labs/flags';
import { button, el } from './dom';

type Choice = CommentaryName | 'auto';

/** The body of a player-only editor. Preview never needs a player ID or a career write. */
export function addCommentaryNickname(field: HTMLElement, draft: Choice, onDraft: (choice: Choice) => void): () => void {
  const input = field.querySelector<HTMLInputElement>('[data-player-rename]')!;
  const select = el('select', { class: 'nrl-rename-input', attrs: {
    'aria-label': 'Commentary nickname', 'data-commentary-name': '',
  } });
  const option = (value: string, text: string) => select.append(el('option', { text, attrs: { value } }));
  option('auto', 'Automatic');
  option('none', 'No spoken name');
  for (const [key, label] of Object.entries(commentaryNicknames)) {
    option(key, hasCallerClip(key) ? label : `${label} (text only)`);
  }
  select.value = draft;
  const status = el('span', { attrs: { role: 'status' } });
  let stop: (() => void) | undefined;
  function updatePreview(): void {
    const textOnly = draft !== 'auto' && draft !== 'none' && !hasCallerClip(draft);
    preview.disabled = textOnly;
    preview.textContent = textOnly ? 'Text only' : '▶ Hear sample';
  }
  function reset(): void {
    stop?.();
    status.textContent = '';
  }
  input.addEventListener('input', reset);
  select.addEventListener('change', () => {
    reset();
    if (select.value === 'auto' || isCommentaryName(select.value)) {
      draft = select.value;
      updatePreview();
      onDraft(draft);
    }
  });

  const preview = button('▶ Hear sample', () => {
    reset();
    if (!preview.isConnected || !callerCEnabled() || commentaryMode() !== 'caller-c' || document.hidden) return;
    const audio = initAudio();
    if (!audio.commentaryVolume) { status.textContent = 'Sound is off'; return; }
    const written = cleanName(input.value);
    const name = spokenName(written.ok ? written.name : '', draft === 'auto' ? undefined : draft);
    const cache = new CallerCCache(audio, []);
    let cancel: (() => void) | null = null;
    const finish = (): void => {
      if (stop !== finish) return;
      stop = undefined;
      clearTimeout(timer);
      offStalled();
      window.removeEventListener('pagehide', reset);
      document.removeEventListener('visibilitychange', reset);
      cancel?.();
      cache.destroy();
    };
    const unavailable = (): void => {
      if (stop !== finish) return;
      status.textContent = 'Sample unavailable';
      finish();
    };
    stop = finish;
    const offStalled = audio.onStalled(reset);
    window.addEventListener('pagehide', reset);
    document.addEventListener('visibilitychange', reset);
    let timer = setTimeout(unavailable, 8000);
    status.textContent = 'Loading…';
    // Resume in the gesture, before waiting for either recording.
    void audio.resume().then(async () => {
      if (stop !== finish) return;
      if (!audio.running || !audio.commentaryVolume) return unavailable();
      const clip = await cache.preview(name);
      if (stop !== finish) return;
      if (!clip || !preview.isConnected || document.hidden || !audio.commentaryVolume || commentaryMode() !== 'caller-c') return unavailable();
      cancel = audio.playCommentaryClip(clip.phrase, finish, clip.name, clip.gap);
      if (!cancel) return unavailable();
      clearTimeout(timer);
      timer = setTimeout(finish, (clip.seconds + .2) * 1000);
      status.textContent = name && !clip.name ? 'Phrase only' : '';
    }).catch(unavailable);
  });
  updatePreview();
  preview.setAttribute('data-commentary-preview', '');
  const row = el('div', { class: 'nrl-commentary-nickname' },
    el('div', { class: 'nrl-rename-row' }, el('span', { text: 'Commentary nickname' }), status),
    el('div', { class: 'nrl-rename-row' }, select, preview));
  field.insertBefore(row, field.querySelector('.nrl-rename-row'));
  return reset;
}
