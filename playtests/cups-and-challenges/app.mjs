import { CALLS, LINEUPS, createGame, nextPlay, play } from './rules.mjs';
import { paint } from './field.mjs';
import { arcadeController } from './arcade-view.mjs';
import { tourController, tourPreview } from './tour-view.mjs';
import { EVENTS } from './tour-rules.mjs';

const MODES = {
  catch: { name: 'Safe as Houses', category: 'High-ball challenge', summary: 'Get your receiver under five high balls and time each catch.' },
  pub: { name: 'Pub Crawl', category: 'Squad challenge', summary: 'Get the squad through four pubs and aboard the last bus.' },
  cup: {
    name: 'Three Sets Each', category: 'Cup format playtest', ground: 'Brolly Park',
    summary: 'The Local Brollys take on Premier Redcliffe. Call the decisive play from 20 metres out.',
    select: 'Choose your Brollys lineup', change: 'Change lineup', start: 'Kick off',
    options: LINEUPS,
  },
};

const app = document.querySelector('#app');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const storageKey = 'nrl-cups-and-challenges-playtest-v1';
const arcade = arcadeController(app);
const tour = tourController(app,navigate);
const routes = { beach: EVENTS.beach.hash, stand: EVENTS.stand.hash, catch: '#safe-as-houses', pub: '#pub-crawl', cup: '#three-sets-each' };
const sessions = { cup: null };
const isChoosing = { cup: false };
const selection = { cup: LINEUPS[0].id };
let animation = null;
let mode = null;

function restore() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    for (const id of Object.keys(sessions)) {
      const previous = stored?.[id];
      if (!previous || !Array.isArray(previous.calls) || previous.calls.length > 8 || !Number.isInteger(previous.seed)) continue;
      let game = createGame(id, previous.option, previous.seed);
      for (const call of previous.calls) game = play(game, call);
      if (game.plays.length !== previous.calls.length) continue;
      sessions[id] = { game, reviewing: game.plays.length > 0 && (!!game.winner || previous.reviewing === true) };
      selection[id] = game.option;
    }
  } catch {
    // Storage may be disabled in a private or sandboxed browser.
  }
}

function save() {
  const stored = {};
  for (const [id, session] of Object.entries(sessions)) {
    if (!session) continue;
    const { game, reviewing } = session;
    stored[id] = { option: game.option, seed: game.seed, reviewing: !!reviewing, calls: game.plays.map(entry => entry.call) };
  }
  try { localStorage.setItem(storageKey, JSON.stringify(stored)); } catch { /* The current round remains playable. */ }
}

function newSeed() {
  return Math.floor(Math.random() * 4294967296) >>> 0;
}

function navigate(id) {
  const hash = routes[id] ?? '';
  if (location.hash === hash) return;
  location.hash = hash;
}

function renderRoute() {
  stopAnimation(false);
  arcade.hide();
  tour.hide();
  mode = Object.keys(routes).find(id => routes[id] === location.hash) ?? null;
  render();
  app.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function start(id, useSameSeed = false) {
  const seed = useSameSeed ? sessions[id].game.seed : newSeed();
  sessions[id] = { game: createGame(id, selection[id], seed), reviewing: false };
  isChoosing[id] = false;
  save();
  render();
  focusControl('[data-call]');
}

function stopAnimation(andRender) {
  if (!animation) return;
  cancelAnimationFrame(animation.frame);
  animation = null;
  if (andRender) {
    render();
    focusControl('[data-continue], [data-replay]');
  }
}

function focusControl(selector) {
  app.querySelector(selector)?.focus({ preventScroll: true });
}

function commitCall(id, call) {
  const session = sessions[id];
  if (session.reviewing || animation) return;
  const result = play(session.game, call);
  if (result === session.game) return;
  session.game = result;
  session.reviewing = true;
  save();
  if (reducedMotion.matches) {
    render();
    focusControl('[data-continue], [data-replay]');
    return;
  }
  const last = result.plays.at(-1);
  animation = { frame: 0 };
  render();
  const canvas = app.querySelector('canvas');
  const bounds = canvas.getBoundingClientRect();
  if (bounds.top < 0 || bounds.bottom > window.innerHeight) canvas.scrollIntoView({ block: 'center' });
  let started;
  const duration = 1580;
  function frame(now) {
    started ??= now;
    const time = Math.min(1, (now - started) / duration);
    paint(canvas, last.round, last, time);
    if (time < 1) animation.frame = requestAnimationFrame(frame);
    else stopAnimation(true);
  }
  animation.frame = requestAnimationFrame(frame);
  focusControl('[data-skip]');
}

function advance(id) {
  sessions[id].reviewing = false;
  save();
  render();
  focusControl('[data-call]');
}

function field(canvasMode, content) {
  return `<div class="field-media"><canvas width="640" height="280" data-field="${canvasMode}" aria-hidden="true"></canvas></div>${content ?? ''}`;
}

function instructions() {
  return `<p>Both sides alternate three sets from 20 metres out. You call the decisive attacking or defensive play. A try is worth one on the scoreboard.</p><p>A tied score gives both sides one extra set. If you’re still level, the pre-drawn order decides the result.</p>`;
}

function homeScreen() {
  const stops = Object.entries(EVENTS).map(([id,event]) => `<button class="tour-ticket" data-open="${id}" type="button" aria-label="Play ${event.name}">
    <canvas data-field="${id}" width="640" height="280" aria-hidden="true"></canvas>
    <span><small>${event.place}</small><strong>${event.name}</strong><b>Play</b></span>
  </button>`).join('');
  return `<section class="landing"><h1>Cups &amp; Challenges</h1><p class="lead">Big Mick’s printed “World Tour” on the shirts. Every stop’s in Australia.</p>
    <div class="tour-stops">${stops}</div><div class="home-grid">${Object.entries(MODES).map(([id, info]) => {
    const active = id === 'cup' ? sessions[id] && !sessions[id].game.winner : arcade.started(id);
    return `<article class="home-mode ${id}">${field(id)}<div class="home-copy"><span class="meta">${info.category}</span><h2>${info.name}</h2><p>${info.summary}</p><button type="button" class="primary" data-open="${id}">${active ? `Resume ${info.name}` : `Play ${info.name}`}</button></div></article>`;
  }).join('')}</div></section>`;
}

function setup(id, info) {
  const picks = info.options.map(option => {
    const stats = `Carry ${option.attack.carry} · Wide pass ${option.attack.cutout} · Grubber chase ${option.attack.grubber}`;
    return `<li><button type="button" class="option" data-pick="${option.id}" aria-pressed="${selection[id] === option.id}"><strong>${option.name}</strong><span>${option.feature}</span><span>${stats}</span></button></li>`;
  }).join('');
  return `<article class="field">${field(id, `<div class="arena-caption"><strong>${info.ground}</strong><span>Local v Premier · six sets</span></div>`)}</article>
    <section class="panel"><h2>${info.select}</h2><p class="panel-text">${info.summary}</p><ul class="options">${picks}</ul>
    <div class="button-row"><button type="button" class="primary" data-start>${info.start}</button>${sessions[id] ? '<button type="button" class="quiet" data-close-setup>Back to result or round</button>' : ''}</div></section>`;
}

function scoreboard(game, round, last) {
  const names = ['Broken Hill Brollys', 'Redcliffe'];
  const score = animation ? game.score.map((value, index) => value - last.points[index]) : game.score;
  const phase = game.winner && !animation ? 'Full time' : round.extra ? 'Extra set' : `Set ${round.index + 1} of 6`;
  return `<div class="scoreboard" aria-label="${names[0]} ${score[0]}, ${names[1]} ${score[1]}">
    <div class="side home"><span class="score">${score[0]}</span><strong>${names[0]}</strong></div>
    <div class="phase">${phase}<span>Tries</span></div>
    <div class="side away"><span class="score">${score[1]}</span><strong>${names[1]}</strong></div></div>`;
}

function caption(round) {
  return `<strong>${round.role === 'attack' ? 'Brollys attacking' : 'Redcliffe attacking'}</strong><span>20 metres out · ${round.extra ? 'Extra time' : 'Final play of the set'}</span>`;
}

function pickName(role, id) {
  return CALLS[role].find(call => call.id === id)?.name ?? '';
}

function revealPicks(last) {
  return `<div class="reveal-picks"><div><span>Your call</span><strong>${pickName(last.role, last.call)}</strong></div><div><span>Redcliffe’s call</span><strong>${pickName(last.role === 'attack' ? 'defend' : 'attack', last.opponentCall)}</strong></div></div>`;
}

function finalResult(game) {
  const title = game.winner === 'home' ? 'Brollys win the tie' : 'Redcliffe wins the tie';
  const text = game.decider === 'draw' ? `${game.score[0]}–${game.score[1]} after the extra sets. ${game.drawWinner === 'home' ? 'The Brollys had' : 'Redcliffe had'} priority in the draw made before kickoff.` :
    `${game.score[0]}–${game.score[1]} ${game.decider === 'extra' ? 'after the extra sets' : 'after three sets each'}.`;
  return `<h2>${title}</h2><p class="panel-text">${text}</p>`;
}

function playPanel(game, round, last, reviewing) {
  if (reviewing) {
    const ended = game.winner && !animation;
    const result = animation ? '<h2>Calls made</h2>' : ended ? finalResult(game) : '<h2>Play result</h2>';
    const outcome = animation ? '<p class="panel-text play-status" role="status">Play in progress</p>' :
      `<h3 class="result-title" data-good="${last.success}">${last.title}</h3><p class="panel-text" role="status">${last.detail}</p>`;
    const actions = animation ? '<button type="button" class="quiet" data-skip>Skip action</button>' : ended ?
      '<button type="button" class="primary" data-replay>Replay same setup</button><button type="button" class="quiet" data-new>New draw</button>' :
      `<button type="button" class="primary" data-continue>${nextPlay(game).index === 6 ? 'Play extra sets' : 'Next set'}</button>`;
    return `<section class="panel">${result}${revealPicks(last)}${outcome}<div class="button-row">${actions}</div></section>`;
  }
  const heading = round.role === 'attack' ? 'Call the attack' : 'Set the defence';
  const choices = CALLS[round.role].map(call => `<li><button type="button" class="choice" data-call="${call.id}"><strong>${call.name}</strong><span>${call.hint}</span></button></li>`).join('');
  return `<section class="panel"><h2>${heading}</h2><p class="panel-text">${round.cue}</p><ul class="choices">${choices}</ul></section>`;
}

function playScreen(id, session) {
  const { game, reviewing } = session;
  const last = game.plays.at(-1);
  const round = reviewing ? last.round : nextPlay(game);
  const visiblePlays = animation ? game.plays.slice(0, -1) : game.plays;
  const fieldView = `<article class="field">${scoreboard(game, round, last)}${field(id, `<div class="arena-caption">${caption(round)}</div>`)}</article>`;
  const history = visiblePlays.length ? `<section class="log"><h2>Play log</h2><ol class="history">${visiblePlays.map((entry, index) => `<li><span>Set ${index + 1}</span><strong>${entry.title}</strong><span>+${entry.points[0]} / +${entry.points[1]}</span></li>`).join('')}</ol></section>` : '';
  return { inner: fieldView + playPanel(game, round, last, reviewing), history, round, result: reviewing ? last : null };
}

function render() {
  for (const item of document.querySelectorAll('nav [data-mode]')) {
    if (item.dataset.mode === mode) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  }
  if (!mode) {
    app.innerHTML = homeScreen();
    for (const canvas of app.querySelectorAll('canvas')) {
      if (EVENTS[canvas.dataset.field]) tourPreview(canvas,canvas.dataset.field);
      else if (canvas.dataset.field === 'cup') paint(canvas);
      else arcade.preview(canvas.dataset.field, canvas);
    }
    return;
  }
  if (EVENTS[mode]) return tour.show(mode);
  if (mode !== 'cup') return arcade.show(mode);
  const id = mode;
  const info = MODES[id];
  const choosing = isChoosing[id] || !sessions[id];
  const screen = choosing ? { inner: setup(id, info), history: '' } : playScreen(id, sessions[id]);
  const change = !choosing && !animation ? `<button type="button" class="quiet" data-change>${info.change}</button>` : '';
  app.innerHTML = `<section class="${id}"><div class="view-head"><div><p class="meta">${info.category}</p><h1>${info.name}</h1></div>${change}</div>
    <div class="play-grid">${screen.inner}</div><details class="details"><summary>How to play</summary>${instructions()}</details>${screen.history}</section>`;
  paint(app.querySelector('canvas'), screen.round, screen.result, screen.result && !animation ? 1 : 0);
}

app.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const data = button.dataset;
  if (data.open) return navigate(data.open);
  if (mode !== 'cup') return;
  if (data.pick) {
    selection[mode] = data.pick;
    for (const option of app.querySelectorAll('[data-pick]')) option.setAttribute('aria-pressed', String(option === button));
  } else if ('start' in data || 'new' in data || 'replay' in data) {
    if (!('start' in data)) selection[mode] = sessions[mode].game.option;
    start(mode, 'replay' in data);
  } else if (data.call) commitCall(mode, data.call);
  else if ('skip' in data) stopAnimation(true);
  else if ('continue' in data) advance(mode);
  else if ('change' in data || 'closeSetup' in data) {
    isChoosing[mode] = 'change' in data;
    render();
    focusControl(isChoosing[mode] ? '[data-pick][aria-pressed="true"]' : '[data-change]');
  }
});

for (const item of document.querySelectorAll('nav [data-mode]')) item.addEventListener('click', () => navigate(item.dataset.mode));
document.querySelector('#home').addEventListener('click', () => navigate(null));
window.addEventListener('hashchange', renderRoute);
restore();
renderRoute();
