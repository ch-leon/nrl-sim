import { attack, blocking, chargeTime, createFight, fighters, step } from './fight.mjs';
import { COLOR_TOKENS } from 'game/ui/tokens';
import { pitch, portrait } from './pitch.mjs';

for (const [token, value] of Object.entries(COLOR_TOKENS)) {
  document.documentElement.style.setProperty('--nrl-' + token, value);
}

const get = id => document.getElementById(id);
const draw = pitch(get('ground'));
const meters = ['player', 'rival'].map(id => ({
  name: get(id).querySelector('b'),
  balance: get(id).querySelector('.balance i'),
  legs: get(id).querySelector('.legs i'),
}));
let home = 0, away = 1;
let fight = createFight(home, away);
let mode = 'menu', paused = false;
let elapsed = 0, ending = 0, freeze = 0;
let message = '', messageTime = 0;
let chargingSince = null;
let queuedFollowUp = null;
let audio, sound = true;

function enableAudio() {
  if (!sound || !window.AudioContext) return;
  audio ??= new AudioContext();
  if (audio.state === 'suspended') audio.resume().catch(() => {});
}

function tone(start, end, length, volume = .09, delay = 0, type = 'sine') {
  if (!audio || !sound) return;
  const t = audio.currentTime + delay;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(start, t);
  osc.frequency.exponentialRampToValueAtTime(end, t + length);
  gain.gain.setValueAtTime(volume, t);
  gain.gain.exponentialRampToValueAtTime(.0001, t + length);
  osc.connect(gain).connect(audio.destination);
  osc.start(t);
  osc.stop(t + length);
}

function setMode(value) {
  mode = value;
  document.body.dataset.mode = value;
}

function select() {
  setMode('menu');
  fight = createFight(home, away);
  ending = 0;
  for (const [id, index] of [['home', home], ['away', away]]) {
    const profile = fighters[index];
    portrait(get(id).querySelector('canvas'), profile, id === 'home' ? 0 : 1);
    get(id).querySelector('strong').textContent = profile.name;
    get(id).querySelector('.profile').textContent = profile.role + ' · ' + profile.style;
  }
}

for (const id of ['home', 'away']) {
  get(id).querySelectorAll('button').forEach((button, index) => {
    button.onclick = () => {
      const change = n => (n + (index ? 1 : -1) + fighters.length) % fighters.length;
      if (id === 'home') home = change(home);
      else away = change(away);
      if (home === away) {
        if (id === 'home') away = change(away);
        else home = change(home);
      }
      select();
    };
  });
}

function notice(text, seconds = .36) {
  message = text;
  messageTime = seconds;
}

function start() {
  enableAudio();
  resetInput();
  fight = createFight(home, away);
  ending = 0;
  elapsed = 0;
  freeze = 0;
  messageTime = 0;
  setMode('ready');
  meters[0].name.textContent = fighters[home].name;
  meters[1].name.textContent = fighters[away].name;
  tone(260, 190, .25);
  renderHUD();
}

function finish() {
  resetInput();
  const { result, you, cpu } = fight;
  const winner = result === 'win' ? you : cpu;
  get('verdict').textContent = { win: 'You win!', loss: 'You lose!', draw: 'Draw!' }[result];
  const lift = result === 'draw' ? 'Even honours' : winner.profile.name + '’s side fired up';
  get('outcome').textContent = lift + ' · Both binned 45s';
  tone(1420, 1740, .34, .065);
  tone(1680, 1550, .32, .06, .14);
  if (result === 'win') [392, 494, 587, 784].forEach((hz, i) => tone(hz, hz, .26, .065, .36 + i * .08, 'triangle'));
  setMode('ending');
}

function guide(open) {
  paused = open;
  resetInput();
  get('shade').hidden = !open;
  get('quit').hidden = mode === 'menu';
  get('guide').textContent = mode === 'menu' ? 'How to play' : 'Time off';
  get('close').textContent = mode === 'menu' ? 'Got it' : 'Resume';
  if (open) get('close').focus();
  else get('close').blur();
}

get('help').onclick = () => guide(true);
get('clock').onclick = () => guide(true);
get('close').onclick = () => guide(false);
get('quit').onclick = () => { guide(false); select(); };
get('start').onclick = get('again').onclick = start;
get('change').onclick = select;
get('sound').onclick = () => {
  sound = !sound;
  get('sound').setAttribute('aria-pressed', String(sound));
  enableAudio();
  tone(480, 720, .15);
};

const live = () => mode === 'fight' && !paused && !fight.result;
const pointers = new Map();
const keys = new Set();
function resetInput() {
  queuedFollowUp = null;
  pointers.clear();
  keys.clear();
  chargingSince = null;
  fight.you.charging = fight.you.guard = false;
  fight.you.move = 0;
  get('stick').querySelector('i').style.transform = '';
  get('block').classList.remove('active');
  get('punch').classList.remove('charged');
}

function beginCharge() {
  if (chargingSince !== null) return;
  chargingSince = performance.now();
  fight.you.charging = true;
  fight.you.chargeAge = 0;
}

function attempt(kind) {
  const { action, counter } = fight.you;
  if (action?.landed && (kind === 'tug' || counter) && action.end - action.age < .24) {
    queuedFollowUp = kind;
    return;
  }
  if (attack(fight.you, kind)) {
    tone(185, 65, .1, .05, 0, 'triangle');
    if (fight.you.action.counter) notice('Counter!', .28);
  } else if (fight.you.stamina < (kind === 'heavy' ? 31 : 18)) notice('Catch breath', .3);
}

function releasePunch(cancel) {
  if (chargingSince === null) return;
  const heavy = performance.now() - chargingSince >= chargeTime * 1000;
  chargingSince = null;
  fight.you.charging = false;
  get('punch').classList.remove('charged');
  if (live() && !cancel) attempt(heavy ? 'heavy' : 'jab');
}

function block(value) {
  fight.you.guard = value;
  get('block').classList.toggle('active', value);
}

const knob = get('stick').querySelector('i');
function drag(e, point) {
  const radius = get('stick').clientWidth * .33;
  const dx = e.clientX - point.x, dy = e.clientY - point.y;
  const ratio = Math.max(1, Math.hypot(dx, dy) / radius);
  knob.style.transform = 'translate(' + dx / ratio + 'px,' + dy / ratio + 'px)';
  if (!point.tugged && dy > radius * .81 && dy > Math.abs(dx)) {
    point.tugged = true;
    attempt('tug');
  }
  fight.you.move = Math.max(-1, Math.min(1, dx / radius));
}

for (const id of ['pad', 'punch', 'block']) {
  const button = get(id);
  button.addEventListener('pointerdown', e => {
    e.preventDefault();
    if (!live() || pointers.has(id)) return;
    button.setPointerCapture(e.pointerId);
    const point = { id: e.pointerId, x: e.clientX, y: e.clientY, tugged: false };
    pointers.set(id, point);
    if (id === 'punch') beginCharge();
    if (id === 'block') block(true);
    if (id === 'pad') {
      const bounds = get('stick').getBoundingClientRect();
      point.x = bounds.x + bounds.width / 2;
      drag(e, point);
    }
  });
  button.addEventListener('pointermove', e => {
    const point = pointers.get(id);
    if (point?.id === e.pointerId && id === 'pad') drag(e, point);
  });
  function release(e) {
    if (pointers.get(id)?.id !== e.pointerId) return;
    pointers.delete(id);
    if (id === 'punch') releasePunch(e.type !== 'pointerup');
    if (id === 'block') block(false);
    if (id === 'pad') {
      fight.you.move = 0;
      knob.style.transform = '';
    }
  }
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) button.addEventListener(event, release);
}

window.addEventListener('keydown', e => {
  if (e.repeat) return;
  const key = e.key.toLowerCase();
  if (key === 'escape' && ['fight', 'ready', 'menu'].includes(mode)) return guide(!paused);
  if (!live()) return;
  keys.add(key);
  if (key === 'a' || key === 'arrowleft') fight.you.move = -1;
  if (key === 'd' || key === 'arrowright') fight.you.move = 1;
  if (key === 's' || key === 'arrowdown') attempt('tug');
  if (key === 'j') beginCharge();
  if (key === 'k') block(true);
});
window.addEventListener('keyup', e => {
  const key = e.key.toLowerCase();
  if (!keys.delete(key)) return;
  if (key === 'j') releasePunch(false);
  if (key === 'k') block(false);
  if (['a', 'd', 'arrowleft', 'arrowright'].includes(key)) fight.you.move = 0;
});
function autoPause() {
  if (mode === 'fight' || mode === 'ready') guide(true);
}
window.addEventListener('blur', autoPause);
document.addEventListener('visibilitychange', () => { if (document.hidden) autoPause(); });
document.addEventListener('contextmenu', e => e.preventDefault());

function renderHUD() {
  for (const [index, p] of [fight.you, fight.cpu].entries()) {
    meters[index].balance.style.transform = 'scaleX(' + p.balance / 100 + ')';
    meters[index].legs.style.transform = 'scaleX(' + p.stamina / 100 + ')';
  }
  get('clock').textContent = Math.ceil(fight.time);
  get('clock').style.color = fight.time < 3 ? 'var(--red)' : '';
  const opening = fight.you.counter > 0;
  const protectedRival = blocking(fight.cpu);
  get('feedback').textContent = mode === 'ready' ? 'Ready?' : opening ? 'Open!' : messageTime > 0 ? message : '';
  const charged = chargingSince !== null && performance.now() - chargingSince >= chargeTime * 1000;
  get('punch').classList.toggle('charged', charged);
  get('pad').classList.toggle('recovering', fight.you.tugCooldown > 0);
  get('punch').classList.toggle('counter', opening);
  get('punch').querySelector('small').textContent = charged ? 'Release!' : opening ? 'Counter!' : 'Hold heavy';
  get('pad').classList.toggle('break', protectedRival && !fight.you.tugCooldown);
  let hint = 'Block late to counter';
  if (fight.cpu.action?.kind === 'heavy') hint = 'Lean back to dodge';
  if (protectedRival) hint = fight.you.tugCooldown ? 'Let them swing' : 'Tug to break guard';
  if (fight.you.stamina < 18) hint = 'Rest to refill stamina';
  if (opening) hint = 'Punch to counter!';
  get('hint').textContent = hint;
}

let previous = performance.now();
function loop(now) {
  const dt = Math.min(.065, (now - previous) / 1000);
  previous = now;
  if (!paused) {
    elapsed += dt;
    messageTime -= dt;
    if (mode === 'ready' && elapsed >= .91) {
      setMode('fight');
      notice('Biff!', .42);
      tone(610, 870, .18);
    }
    if (live()) {
      if (freeze > 0) freeze -= dt;
      else {
        const before = fight.effect;
        const steps = Math.ceil(dt * 60);
        for (let i = 0; i < steps; i++) step(fight, dt / steps);
        if (queuedFollowUp && !fight.you.action) {
          const kind = queuedFollowUp;
          queuedFollowUp = null;
          if (!fight.result && !fight.you.stun) attempt(kind);
        }
        if (before !== fight.effect) {
          const { effect, side } = fight.effect;
          const strong = effect === 'Counter' || effect === 'Boom!';
          freeze = strong ? .083 : effect === 'Miss' ? 0 : .045;
          notice(effect === 'Hit' ? (side ? 'Nice!' : 'Ouch!') : effect);
          if (effect === 'Parry' || effect === 'Block') tone(560, 245, .14, .12, 0, 'triangle');
          else if (effect === 'Miss') tone(310, 82, .14, .05, 0, 'triangle');
          else tone(strong ? 126 : 178, 36, strong ? .28 : .17, .24, 0, 'triangle');
          if (fight.you.counter) tone(590, 990, .21, .08);
          if (!fight.you.charging && chargingSince !== null) releasePunch(true);
        }
        if (fight.result) finish();
      }
    }
    if (mode === 'ready' || live()) renderHUD();
    if (fight.result) {
      ending += dt;
      if (ending > .57 && mode === 'ending') setMode('result');
    }
    draw(fight, mode, now / 1000, ending, elapsed);
  }
  requestAnimationFrame(loop);
}
select();
requestAnimationFrame(loop);
