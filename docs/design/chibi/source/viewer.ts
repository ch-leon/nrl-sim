// Standalone player review. No game boot, storage, requests, or edits to a save.
import { guides } from './guides';
import { Replay } from './replay';
import { squad, strips } from './identity';
import { PixelBuffer, palette, flipped } from './ink';
import { portrait, shirt, icon, iconNames } from './cards';
import { frame, labels, lengths, type Action } from './actions';
import { drawPlayer } from './athlete';
import { scene, SW, SH } from './stage';
import { current, currentPortrait, trial } from './scales';
import { densityFor } from '../../src/world/viewport';
import { ZOOM_DEFAULT, zoomForBeat } from '../../src/world/readability';

const get = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const all = <T extends HTMLElement = HTMLElement>(query: string) => Array.from(document.querySelectorAll<T>(query));
const press = (el: HTMLElement, on: boolean) => el.setAttribute('aria-pressed', String(on));
const on = (id: string, f: () => void) => {
  get(id).onclick = f;
};
const pad = (x: number) => String(x).padStart(2, '0');
const surface = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};
function paint(c: HTMLCanvasElement, b: PixelBuffer) {
  if (c.width !== b.w) c.width = b.w;
  if (c.height !== b.h) c.height = b.h;
  const ctx = c.getContext('2d')!;
  const data = ctx.createImageData(b.w, b.h);
  data.data.set(b.data);
  ctx.putImageData(data, 0, 0);
}
const tile = (where: string, title: string, select: () => void, caption = true) => {
  const el = document.createElement('button');
  const c = surface(1, 1);
  el.className = 'tile';
  el.append(c);
  el.title = title;
  el.setAttribute('aria-label', title);
  if (caption) {
    const label = document.createElement('span');
    label.textContent = title;
    el.append(label);
  }
  el.onclick = select;
  get(where).append(el);
  return { el, c };
};

type View = 'motion' | 'match' | 'assets' | 'replay';
let view: View = 'motion',
  who = 0,
  kit = 0,
  clip: Action = 'carry',
  matchBall = true,
  phone = true;
let rate = 1,
  paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
let index = 0,
  clock = 0,
  last = performance.now();
let field = false,
  flip = false,
  joints = false;
const selected = () => squad[who],
  strip = () => strips[kit];
const which = (): Action => (view === 'match' ? (matchBall ? 'carry' : 'run') : clip);
const actionList = Object.keys(lengths) as Action[];
const replay = new Replay(i => stepTo(i));
const frameCount = () => (view === 'replay' ? replay.count : lengths[which()]);
const timeline = get<HTMLInputElement>('timeline');
const main = get<HTMLCanvasElement>('frame');
const samples = all<HTMLCanvasElement>('.comparison canvas');
const grass = all<HTMLCanvasElement>('#grass canvas');
const faceComparison = all<HTMLCanvasElement>('#portrait-compare canvas');
const roster = squad.map((p, i) => tile('roster', p.label, () => choose(i, kit)));
const kits = strips.map((s, j) => {
  const t = tile('kits', s.name, () => choose(who, j), false);
  paint(t.c, shirt(s, squad[0]));
  return t;
});
const cards = squad.map((p, i) =>
  tile('cards', p.label, () => {
    choose(i, kit);
    navigate('motion');
  }),
);
const range = strips.map((s, j) => {
  const t = tile('all-kits', s.name, () => choose(who, j));
  paint(t.c, shirt(s, squad[0]));
  return t;
});
const icons = iconNames.map(n => {
  const fig = document.createElement('figure'),
    c = surface(48, 48),
    name = document.createElement('figcaption');
  name.textContent = n;
  fig.append(c, name);
  get('icons').append(fig);
  return c;
});

const posters: Record<Action, number> = {
  carry: 0,
  run: 5,
  idle: 0,
  pass: 15,
  catch: 10,
  kick: 17,
  wrap: 20,
  step: 10,
  score: 17,
  cheer: 10,
};
const clips = actionList.map(a =>
  tile('clips', labels[a], () => {
    clip = a;
    resetClock();
    if (paused) clock = index = posters[a];
    render();
    updateChrome();
  }),
);

// Keep static thumbnails out of the frame loop. Only the selected clip cycles.
function choose(i: number, j: number) {
  who = i;
  kit = j;
  const p = selected(),
    s = strip();
  get('who').innerHTML = '<b>' + p.label + '</b> · ' + p.look.build;
  get('colour').innerHTML = '<b>' + s.name + '</b> · ' + (s.kit.pattern === 'v' ? 'Chevron' : s.kit.pattern);
  get('current-kit').textContent = s.name + ' kit';
  paint(faceComparison[0], currentPortrait(p, s));
  paint(faceComparison[1], portrait(p, s));
  for (let r = 0; r < roster.length; r++) {
    const face = portrait(squad[r], s);
    paint(roster[r].c, face);
    paint(cards[r].c, face);
    press(roster[r].el, who === r);
  }
  for (let k = 0; k < strips.length; k++) {
    press(kits[k].el, kit === k);
    press(range[k].el, kit === k);
  }
  for (let n = 0; n < icons.length; n++) paint(icons[n], icon(iconNames[n], palette(p.look, s)));
  for (let n = 0; n < actionList.length; n++) {
    const a = actionList[n];
    if (a === 'wrap' || a === 'kick' || a === 'pass') {
      const b = scene(p, s, a, posters[a], 'clear', 216, SH);
      const crop = new PixelBuffer(200, 184);
      crop.blit(b, -8, 0);
      paint(clips[n].c, crop);
    } else {
      const pose = frame(p, a, posters[a]).pose;
      const b = drawPlayer(p, s, pose);
      const crop = new PixelBuffer(184, 168);
      crop.blit(b, a === 'idle' || a === 'cheer' ? 11 : 6, 4);
      paint(clips[n].c, crop);
    }
  }
  flush();
  render();
  updateChrome();
}

function setScale(onPhone: boolean) {
  phone = onPhone;
  const viewport = phone ? { width: 844, height: 390 } : { width: 1280, height: 800 };
  const d = densityFor(phone ? 3 : 1);
  const zoom = zoomForBeat(ZOOM_DEFAULT, viewport, d);
  const width = (44 * zoom) / d,
    h = (42 * zoom) / d;
  for (const c of grass) {
    c.style.width = width + 'px';
    c.style.height = h + 'px';
    c.style.left = (3 * zoom) / d + 'px';
  }
  press(get('phone'), phone);
  press(get('desktop'), !phone);
  get('scale-detail').textContent = viewport.width + ' × ' + viewport.height + ' · ' + Math.round(h) + ' CSS px frame';
}
function resetClock() {
  clock = 0;
  index = 0;
  last = performance.now();
  flush();
}
function navigate(next: View) {
  if (view === next) return;
  view = next;
  for (const id of ['motion', 'replay', 'match', 'assets'] as View[]) press(get(id), view === id);
  get('work').classList.toggle('replaying', view === 'replay');
  get('film').hidden = view !== 'replay';
  get('receivers').hidden = view !== 'replay';
  get('work').hidden = view === 'assets';
  get('sequence').hidden = view !== 'motion';
  get('sheet').hidden = view !== 'assets';
  get('note').hidden = view !== 'match';
  get('theatre').hidden = view !== 'motion';
  get('scale').hidden = view !== 'match';
  get('export').querySelector('span')!.textContent =
    view === 'replay'
      ? 'Save still'
      : view === 'assets'
        ? 'Save assets'
        : view === 'match'
          ? 'Save comparison'
          : 'Save frames';
  resetClock();
  render();
  updateChrome();
}
function updateChrome() {
  const play = get('play');
  main.setAttribute(
    'aria-label',
    selected().label +
      ' in ' +
      strip().name +
      ' kit, ' +
      labels[clip].toLowerCase() +
      (flip ? ' facing left' : ' facing right'),
  );
  play.setAttribute('aria-label', paused ? 'Play' : 'Pause');
  play.innerHTML = paused
    ? '<svg viewBox="0 0 24 24"><path d="M6 4l13 8-13 8z"/></svg>'
    : '<svg viewBox="0 0 24 24"><path d="M6 5h3v14H6zM15 5h3v14h-3z"/></svg>';
  press(get('joints'), joints);
  get('guide-key').hidden = !joints;
  press(get('backdrop'), field);
  press(get('mirror'), flip);
  main.classList.toggle('mirror', flip);
  get('backdrop').setAttribute('aria-label', field ? 'Return to studio' : 'Show stadium');
  press(get('carry'), matchBall);
  get('carry').textContent = matchBall ? 'With ball' : 'Without ball';
  clips.forEach(({ el }, i) => press(el, actionList[i] === clip));
  all('#speeds button').forEach((el, i) => press(el, rate === [0.25, 0.5, 1][i]));
  get('message').textContent = '';
}
const cache = new Map<string, PixelBuffer[]>();
function flush() {
  cache.clear();
}
function buffers(f: number) {
  const key = [view, who, kit, which(), field, f].join('/');
  const saved = cache.get(key);
  if (saved) return saved;
  const p = selected(),
    s = strip();
  const list =
    view === 'match'
      ? [current(p, s, f, matchBall), trial(p, s, f, 4, matchBall), trial(p, s, f, 2, matchBall)]
      : [scene(p, s, clip, f, field ? 'stadium' : 'studio')];
  if (cache.size >= 48) cache.delete(cache.keys().next().value!);
  cache.set(key, list);
  return list;
}
function render() {
  if (view === 'assets') return;
  const imgs = view === 'replay' ? [] : buffers(index);
  if (view === 'replay') replay.paint(index);
  else if (view === 'match') {
    for (let i = 0; i < 3; i++) {
      paint(samples[i], imgs[i]);
      paint(grass[i], imgs[i]);
    }
  } else {
    const sample = frame(selected(), clip, index);
    paint(main, joints ? guides(imgs[0], clip, sample) : imgs[0]);
    get('beat').textContent = sample.beat;
  }
  timeline.max = String(frameCount() - 1);
  timeline.value = String(index);
  get('count').textContent =
    view === 'replay'
      ? String(index + 1).padStart(3, '0') + ' / ' + replay.count
      : pad(index + 1) + ' / ' + pad(frameCount());
}
function stepTo(k: number) {
  paused = true;
  clock = (k + frameCount()) % frameCount();
  index = clock;
  updateChrome();
  render();
}
function playPause() {
  paused = !paused;
  last = performance.now();
  updateChrome();
}
function tick(now: number) {
  const elapsed = Math.min(140, Math.max(0, now - last));
  last = now;
  if (!paused && view !== 'assets' && (view !== 'replay' || replay.loaded) && !document.hidden) {
    clock = (clock + (elapsed * rate) / 50) % frameCount();
    const k = Math.floor(clock);
    if (k !== index) {
      index = k;
      render();
    }
  }
  requestAnimationFrame(tick);
}

function save(canvas: HTMLCanvasElement, name: string) {
  const a = document.createElement('a');
  a.download = 'nrl-sim-' + name.toLowerCase().replace(/ /g, '-') + '.png';
  a.href = canvas.toDataURL('image/png');
  document.body.append(a);
  a.click();
  a.remove();
}
function exportSheet() {
  const message = get('message'),
    p = selected(),
    s = strip();
  const put = (ctx: CanvasRenderingContext2D, b: PixelBuffer, x: number, y: number) => {
    const c = surface(b.w, b.h);
    paint(c, b);
    ctx.drawImage(c, x, y);
  };
  if (view === 'replay') {
    if (!replay.loaded) return;
    save(replay.canvas, replay.file);
    message.textContent = 'Saved the recorded pitch at tick ' + (replay.meta.first + index) + '.';
    return;
  }
  if (view === 'assets') {
    const page = surface(384, 336);
    const ctx = page.getContext('2d')!;
    cards.forEach(({ c }, i) => ctx.drawImage(c, 8 + i * 96, 4));
    range.forEach(({ c }, i) => ctx.drawImage(c, 16 + (i % 4) * 96, 96 + Math.floor(i / 4) * 56));
    icons.forEach((c, i) => ctx.drawImage(c, 8 + (i % 6) * 64, 216 + Math.floor(i / 6) * 56));
    save(page, s.name + '-assets');
    message.textContent = 'Four 80 × 80 portraits, eight 64 × 56 kits and twelve 48 × 48 icons. Transparent PNG.';
    return;
  }
  if (view === 'match') {
    const canvas = surface(6 * 88, 6 * 84),
      ctx = canvas.getContext('2d')!;
    ctx.imageSmoothingEnabled = false;
    for (let k = 0; k < 12; k++)
      buffers(k).forEach((b, i) => {
        const small = surface(b.w, b.h);
        paint(small, b);
        ctx.drawImage(small, (k % 6) * 88, (i * 2 + Math.floor(k / 6)) * 84, 88, 84);
      });
    save(canvas, p.label + '-' + s.name + '-' + which() + '-comparison');
    message.textContent =
      'Each comparison takes two rows of six 88 × 84 cells. The two 44 × 42 sources are displayed at double size.';
    return;
  }
  const columns = 6,
    n = frameCount();
  const canvas = surface(columns * SW, Math.ceil(n / columns) * SH),
    ctx = canvas.getContext('2d')!;
  for (let k = 0; k < n; k++) {
    const sample = scene(p, s, clip, k, 'clear');
    put(ctx, flip ? flipped(sample) : sample, (k % columns) * SW, Math.floor(k / columns) * SH);
  }
  save(canvas, p.label + '-' + s.name + '-' + clip + (flip ? '-left' : ''));
  message.textContent =
    n +
    ' samples at 20 fps. Six columns of 320 × 192 transparent cells, read left to right. The last row may have empty cells.';
}

for (const id of ['motion', 'replay', 'match', 'assets'] as View[]) on(id, () => navigate(id));
on('back', () => stepTo(index - 1));
on('next', () => stepTo(index + 1));
on('play', playPause);
on('backdrop', () => {
  field = !field;
  flush();
  render();
  updateChrome();
});
on('joints', () => {
  joints = !joints;
  render();
  updateChrome();
});
on('mirror', () => {
  flip = !flip;
  updateChrome();
});
let feedbackTimer = 0;
on('export', () => {
  exportSheet();
  clearTimeout(feedbackTimer);
  feedbackTimer = window.setTimeout(() => {
    get('message').textContent = '';
  }, 7000);
});
on('phone', () => setScale(true));
on('desktop', () => setScale(false));
on('carry', () => {
  matchBall = !matchBall;
  flush();
  render();
  updateChrome();
});
timeline.oninput = () => stepTo(Number(timeline.value));
all('#speeds button').forEach((btn, i) => {
  btn.onclick = () => {
    rate = [0.25, 0.5, 1][i];
    updateChrome();
  };
});
document.addEventListener('keydown', ev => {
  if (view === 'assets' || ev.altKey || ev.ctrlKey || ev.metaKey) return;
  if (ev.key === ' ' && document.activeElement?.tagName !== 'BUTTON') {
    ev.preventDefault();
    playPause();
  }
  if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') {
    ev.preventDefault();
    stepTo(index + (ev.key === 'ArrowRight' ? 1 : -1));
  }
});
paint(get<HTMLCanvasElement>('mark'), icon('Ball', palette(selected().look, strip())));
choose(0, 0);
setScale(true);
requestAnimationFrame(tick);
