import './style.css';
import {
  back,
  call,
  choose,
  CLOSE,
  END,
  fixtureSeed,
  house,
  next,
  OPEN,
  read,
  restart,
  start,
  write,
  type Champion,
  type Errand,
  type Game,
  type Hue,
  type Plan,
} from './domain/game';
import { FairClock, playTo, resetRace } from './events/playback';
import { warmUp } from './view/art';
import { icon, type Prefs } from './view/controls';
import { confirmRestart, customise, guide, historyPanel, meet, storageAlert } from './view/dialogs';
import { houseView, type characters } from './view/house';
import { Rail } from './view/rail';
import { Music } from './view/sound';

const root = document.querySelector<HTMLElement>('#game')!;
const announcer = document.querySelector<HTMLElement>('#announcer')!;
const dialog = document.querySelector<HTMLDialogElement>('#dialog')!;
const clock = new FairClock(),
  music = new Music();
const prefs: Prefs = {
  sound: false,
  calm: matchMedia('(prefers-reduced-motion: reduce)').matches,
  slow: false,
  practice: false,
  transient: false,
  comparison: '',
};

function newSeed() {
  const params = new URLSearchParams(location.search);
  const value = params.get('seed');
  if (value && /^\d+$/.test(value) && Number(value) <= 0xffffffff) return Number(value);
  return params.has('demo') ? fixtureSeed() : crypto.getRandomValues(new Uint32Array(1))[0];
}

let saved: Game | null = null;
let game: Game = start(newSeed());
let home: Game | null = null; // frozen career when practising
let replay: Game | null = null; // frozen result while watching a replay
let rail: Rail | null = null;
let speed = 1,
  paused = false,
  frame = 0;
let pending: { retry: () => void; unsaved: () => void } | null = null;
let tint: Hue = game.color;

function say(line: string) {
  announcer.textContent = line;
}
function sync() {
  clock.sync(game.elapsed, performance.now(), speed, prefs.slow);
}
function show(html: string) {
  dialog.innerHTML = html;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
function problem(retry: () => void, unsaved: () => void, damaged = false) {
  pauseFrames();
  pending = { retry, unsaved };
  show(storageAlert(damaged));
}
function pauseFrames() {
  cancelAnimationFrame(frame);
  paused = true;
}
function launch() {
  try {
    saved = read(localStorage);
  } catch {
    render();
    problem(launch, () => render(), true);
    return;
  }
  if (saved) {
    game = saved;
    paused = game.stage === 'live';
    render();
  } else {
    render();
    persist(game, () => {});
  }
}

// Only acknowledge a consequential change once its checkpoint has succeeded.
// A failed write freezes time. A retry always carries the original checkpoint.
function persist(wanted: Game, apply: () => void) {
  if (!prefs.transient && !prefs.practice && !replay && saved !== wanted) {
    try {
      write(localStorage, saved, wanted);
      saved = wanted;
    } catch {
      problem(
        () =>
          persist(wanted, () => {
            apply();
            render();
          }),
        () => {
          apply();
          render();
        },
      );
      return false;
    }
  }
  apply();
  return true;
}
function beginAgain(seed: number) {
  if (prefs.transient) game = start(seed);
  else {
    try {
      saved = restart(localStorage, game, seed);
      game = saved;
    } catch {
      problem(
        () => beginAgain(seed),
        () => beginAgain(seed),
      );
      return;
    }
  }
  paused = false;
  render();
}
function render(focus?: string) {
  cancelAnimationFrame(frame);
  rail = null;
  root.dataset.color = game.color;
  root.dataset.stage = game.stage;
  root.classList.toggle('calm', prefs.calm);
  if (game.stage === 'live') {
    rail = new Rail(root, game, prefs, !!replay);
    sync();
    draw();
    if (!paused) frame = requestAnimationFrame(tick);
    return;
  }
  const top = focus ? root.querySelector('.spread')?.scrollTop : 0;
  root.innerHTML = houseView(game, prefs);
  if (focus) {
    const spread = root.querySelector('.spread');
    if (spread) spread.scrollTop = top ?? 0;
    root.querySelectorAll('.appear').forEach((el) => el.classList.remove('appear'));
    root.querySelector<HTMLElement>(`[data-do="${focus}"]`)?.focus({ preventScroll: true });
    const hint = root.querySelector('.assignment');
    if (hint) say((hint.textContent ?? '') + ' ' + (root.querySelector('.tip')?.textContent ?? ''));
  } else say(root.querySelector('h1')?.textContent ?? '');
}

function change(wanted: Game, focus?: string) {
  persist(wanted, () => {
    game = wanted;
    if (game.stage === 'live') {
      paused = false;
      speed = 1;
      music.chime([62, 69, 74]);
    } else if (game.stage === 'spring') music.chime([76, 74, 78, 81, 86]);
    render(focus);
  });
}
function draw() {
  const moving = rail?.update(game, prefs, paused, speed, say);
  if (!paused && moving !== undefined) music.ride(game.elapsed, moving);
}

function advanceRail(skip = false, force = false, requested?: 'shine' | 'save') {
  if (game.stage !== 'live' || pending) return false;
  const elapsed = skip ? END : paused ? game.elapsed : Math.max(game.elapsed, clock.read(performance.now()));
  const projected = playTo(game, elapsed, replay);
  // A tap can be the first event after a checkpoint boundary. Save exactly one
  // state, including the input, so a retry never drops or retimes the call.
  const accepted = requested && !replay && !projected.call && elapsed >= OPEN && elapsed < CLOSE;
  const wanted = accepted ? call(projected, requested) : projected;
  const before = game.wins.length;
  const checkpoint =
    force ||
    accepted ||
    before !== wanted.wins.length ||
    !saved ||
    elapsed - saved.elapsed >= 1000 ||
    (game.elapsed < OPEN && elapsed >= OPEN) ||
    (game.elapsed < CLOSE && elapsed >= CLOSE) ||
    wanted.stage === 'result';
  const apply = () => {
    game = wanted;
    if (game.stage === 'result') {
      if (replay) {
        game = replay;
        replay = null;
      }
      render();
      music.cheer(game.wins.filter(Boolean).length >= 2);
      return;
    }
    if (game.wins.length !== before) music.cheer(game.wins[before]);
    if (accepted) music.chime(requested === 'shine' ? [76, 83] : [83, 76]);
    draw();
  };
  if (checkpoint) return persist(wanted, apply) && wanted.stage === 'live';
  apply();
  return true;
}
function tick() {
  if (!paused && advanceRail()) frame = requestAnimationFrame(tick);
}
function freeze() {
  if (game.stage !== 'live' || paused) return;
  if (!advanceRail(false, true)) return;
  pauseFrames();
  draw();
  say('Joust paused.');
}
function resume() {
  if (!paused || pending || dialog.open || game.stage !== 'live') return;
  paused = false;
  sync();
  draw();
  frame = requestAnimationFrame(tick);
  say('Joust resumed.');
}
function coach(move: 'shine' | 'save') {
  if (!replay && !game.call) advanceRail(false, false, move);
}
function rehearsal(second: boolean) {
  dialog.close();
  home = game;
  const g = next(next(house(start(second ? 1531669 : fixtureSeed()), game.name, game.color)));
  game = choose(g, { hero: 'cael', errand: 'deliver', plan: 'even' });
  prefs.practice = true;
  prefs.comparison = '';
  render();
}
function rematch() {
  home ??= game;
  const ours = game.wins.filter(Boolean).length;
  const last = game.call === 'shine' ? 'Shine now' : game.call === 'save' ? 'Save magic' : 'No call';
  prefs.comparison = 'Previous ride · ' + last + ' · ' + ours + '–' + (3 - ours);
  prefs.practice = true;
  paused = false;
  game = resetRace(game);
  render();
}
function practice() {
  prefs.comparison = '';
  home ??= game;
  const draft = next(house(start(game.seed), game.name, game.color));
  game = choose(draft, {
    hero: game.hero,
    plan: game.plan,
    errand: game.errand === 'stay' ? 'deliver' : 'stay',
  });
  prefs.practice = true;
  paused = false;
  render();
}
function exitPractice() {
  if (!home) return;
  replay = null;
  game = home;
  home = null;
  prefs.practice = false;
  prefs.comparison = '';
  render();
}
function musicToggle() {
  music.toggle();
  prefs.sound = music.enabled;
  const el = root.querySelector<HTMLButtonElement>('[data-do=sound]')!;
  el.innerHTML = icon(prefs.sound ? 'music' : 'muted');
  el.setAttribute('aria-pressed', String(prefs.sound));
  el.title = prefs.sound ? 'Mute sound' : 'Enable sound';
  el.setAttribute('aria-label', el.title);
}
function switchSetting(action: 'slow' | 'calm') {
  prefs[action] = !prefs[action];
  const el = dialog.querySelector<HTMLButtonElement>(`[data-do=${action}]`)!;
  el.setAttribute('aria-pressed', String(prefs[action]));
  el.querySelector('b')!.textContent = prefs[action] ? 'On' : 'Off';
  root.classList.toggle('calm', prefs.calm);
  if (rail) draw();
}

function handle(action: string) {
  const [key, value] = action.split(':');
  if (pending) {
    if (key === 'reload') {
      location.reload();
      return;
    }
    if (key !== 'retry' && key !== 'transient') return;
    const deferred = pending;
    pending = null;
    dialog.close();
    if (key === 'transient') {
      prefs.transient = true;
      deferred.unsaved();
    } else deferred.retry();
    return;
  }
  if (key === 'sound') return musicToggle();
  music.wake();
  music.tap();
  switch (key) {
    case 'close':
      dialog.close();
      return;
    case 'help':
      freeze();
      if (!pending) show(guide(prefs, game.stage === 'gate'));
      return;
    case 'slow':
    case 'calm':
      switchSetting(key);
      return;
    case 'history':
      show(historyPanel(game));
      return;
    case 'bio':
      show(meet(value as keyof typeof characters));
      return;
    case 'house':
      tint = game.color;
      show(customise(game));
      return;
    case 'color':
      tint = value as Hue;
      dialog
        .querySelectorAll<HTMLButtonElement>('.swatch')
        .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.do === action)));
      return;
    case 'next':
      change(next(game));
      return;
    case 'back':
      change(back(game));
      return;
    case 'errand':
      change(choose(game, { ...game, errand: value as Errand }), action);
      return;
    case 'pick':
      change(choose(game, { ...game, hero: value as Champion }), action);
      return;
    case 'plan':
      change(choose(game, { ...game, plan: value as Plan }), action);
      return;
    case 'pause':
      paused ? resume() : freeze();
      return;
    case 'speed':
      if (advanceRail()) {
        speed = speed === 2 ? 1 : 2;
        sync();
        draw();
        say('Speed ' + speed + '×. The turn keeps its full duration.');
      }
      return;
    case 'skip':
      advanceRail(true);
      return;
    case 'shine':
    case 'save':
      coach(key);
      return;
    case 'replay':
      replay = game;
      game = resetRace(game);
      paused = false;
      speed = 1;
      render();
      return;
    case 'demo':
      rehearsal(value === 'second');
      return;
    case 'rematch':
      rematch();
      return;
    case 'branch':
      practice();
      return;
    case 'leave':
      exitPractice();
      return;
    case 'fresh':
      show(confirmRestart(game));
      return;
    case 'restart':
      dialog.close();
      beginAgain(newSeed());
      return;
  }
}

dialog.addEventListener('submit', (event) => {
  event.preventDefault();
  const field = dialog.querySelector<HTMLInputElement>('#house-name')!;
  const name = field.value.trim().replace(/ +/g, ' ');
  let wanted: Game;
  try {
    wanted = house(game, name, tint);
  } catch {
    const hint = dialog.querySelector<HTMLElement>('#validation')!;
    hint.textContent = 'Choose a name of 1 to 16 letters, numbers, spaces, hyphens or apostrophes.';
    hint.classList.add('invalid');
    field.focus();
    return;
  }
  dialog.close();
  change(wanted);
});
dialog.addEventListener('cancel', (e) => {
  if (pending) e.preventDefault();
});
document.addEventListener('click', (e) => {
  const target = (e.target as Element).closest<HTMLButtonElement>('button[data-do]');
  if (target && !target.disabled && document.contains(target)) handle(target.dataset.do!);
});
document.addEventListener('keydown', (e) => {
  if (e.repeat || dialog.open || pending || game.stage !== 'live' || e.altKey || e.ctrlKey || e.metaKey)
    return;
  if (e.key === '1' || e.key === '2') {
    e.preventDefault();
    handle(e.key === '1' ? 'shine' : 'save');
  } else if (e.key === 'Escape' || (e.code === 'Space' && !(e.target instanceof HTMLButtonElement))) {
    e.preventDefault();
    handle('pause');
  }
});
function away() {
  freeze();
  music.sleep();
}
window.addEventListener('blur', away);
window.addEventListener('pagehide', away);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) away();
});
warmUp();
launch();
