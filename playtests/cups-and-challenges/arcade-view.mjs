import { ENTRANTS } from './rules.mjs';
import { BUS, PUBS, aimCatch, callBack, catchCue, createCatch, createCrawl, nextKick, startKick, takeCatch, tickCatch, tickCrawl, walkTo } from './arcade.mjs';
import { paintCrawl, paintHighBall } from './field.mjs';

const CATCH_SAVE = 'nrl-cups-playtest-high-ball-v2';
const makeSeed = () => Math.floor(Math.random() * 4294967296) >>> 0;
const atlas = '<canvas width="640" height="280" data-arcade-field aria-hidden="true"></canvas>';
const field = caption => `<div class="field-media">${atlas}</div><div class="arena-caption">${caption}</div>`;
const action = (key, label, styling = 'primary') => `<button type="button" class="${styling}" data-arcade="${key}">${label}</button>`;
const directions = `<div class="movement">${action('left', 'Move left', 'quiet')}${action('right', 'Move right', 'quiet')}</div>`;
const guide = (text) => `<details class="details"><summary>How to play</summary><p>${text}</p></details>`;
const heading = (title, category, buttons = '') => `<div class="view-head"><div><p class="meta">${category}</p><h1>${title}</h1></div>${buttons}</div>`;
const explanations = {
  clean: ['Safe hands!', 'You got under it and took it as it dropped.'],
  early: ['Hands up too early', 'The ball was still high. Keep tracking it until the catch cue.'],
  position: ['Missed the drop', 'Your receiver was outside catching range. Follow the landing circle.'],
  chaser: ['Beaten by the chaser', 'The chaser reached the drop first. Try taking the ball a little earlier.'],
  late: ['It hit the grass', 'The catch window closed. Tap the field or press Take the catch as it drops.'],
};

function readCatch() {
  try {
    const saved = JSON.parse(localStorage.getItem(CATCH_SAVE));
    if (!saved || !Number.isInteger(saved.seed) || !Array.isArray(saved.results) || saved.results.length > 5) return null;
    if (!saved.results.every(result => explanations[result.reason] && typeof result.caught === 'boolean' && result.kick && Number.isFinite(result.kick.drop))) return null;
    const game = createCatch(saved.option, saved.seed);
    const last = saved.results.at(-1) ?? null;
    return { ...game, results: saved.results, last, phase: saved.results.length === 5 ? 'finished' : saved.phase === 'result' && last ? 'result' : 'ready',
      kick: last?.kick ?? null, receiver: last?.receiver ?? game.receiver, elapsed: last?.elapsed ?? 0 };
  } catch { return null; }
}

function saveCatch(game) {
  try { localStorage.setItem(CATCH_SAVE, JSON.stringify({ option: game.entrant.id, seed: game.seed, results: game.results, phase: game.phase })); }
  catch { /* A blocked browser store leaves the current game playable. */ }
}

const change = (element, value) => { if (element.textContent !== value) element.textContent = value; };

export function arcadeController(root) {
  let mode = null;
  let frame = 0;
  let lastTime = null;
  let catchGame = readCatch();
  let entrant = catchGame?.entrant.id ?? 'ned';
  let selecting = !catchGame;
  let crawl = createCrawl();
  let pointer = null;
  let canvas;
  let liveLabel;
  let pitchCue;
  let liveButton;
  let crawlUI;
  const keys = new Set();

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = null;
    pointer = null;
    keys.clear();
  }

  function schedule() { if (!frame) frame = requestAnimationFrame(tick); }

  function tick(now) {
    frame = 0;
    const delta = lastTime === null ? 0 : Math.min(.06, (now - lastTime) / 1000);
    lastTime = now;
    if (mode === 'catch' && catchGame.phase === 'live') {
      const direction = Number(keys.has('ArrowRight')) - Number(keys.has('ArrowLeft'));
      if (direction) catchGame = aimCatch(catchGame, direction < 0 ? 72 : 573);
      catchGame = tickCatch(catchGame, delta);
      if (catchGame.phase !== 'live') return finishCatch();
      const cue = catchCue(catchGame);
      const call = cue.now ? cue.aligned ? 'Catch now!' : 'Get under it!' : cue.landing ? 'Track the landing circle' : 'Read the flight';
      change(liveLabel, call);
      change(pitchCue, call);
      pitchCue.classList.toggle('cue-now', cue.now && cue.aligned);
      liveButton.classList.toggle('catch-now', cue.now && cue.aligned);
      paintHighBall(canvas, catchGame, cue);
      schedule();
    } else if (mode === 'pub' && crawl.destination && !crawl.outcome) {
      crawl = tickCrawl(crawl, delta);
      if (crawl.outcome) {
        renderCrawl();
        focus('[data-arcade="replay-pub"]');
      } else {
        refreshCrawl();
        schedule();
      }
    }
  }

  function focus(selector) { root.querySelector(selector)?.focus({ preventScroll: true }); }

  function finishCatch() {
    stop();
    saveCatch(catchGame);
    renderCatch();
    focus('[data-arcade="next-kick"], [data-arcade="replay-kicks"]');
  }

  function renderCatch() {
    const info = guide('Drag left or right to move your receiver. As the ball drops, tap the pitch or use Take the catch. Keyboard players can use the arrow keys and Space. Speed changes how quickly you reach the drop, Hands give you more room on the catch, and Footy IQ shows the landing circle earlier.');
    if (selecting) {
      const choices = ENTRANTS.map(player => `<li><button type="button" class="option" aria-pressed="${entrant === player.id}" data-arcade="entrant" data-entrant="${player.id}"><strong>${player.name}</strong><span>${player.position}</span><span>Hands ${player.hands} · Speed ${player.speed} · Footy IQ ${player.read}</span></button></li>`).join('');
      root.innerHTML = `<section class="catch arcade">${heading('Safe as Houses', 'High-ball challenge')}<div class="play-grid"><article class="field">${field('<strong>Showground oval</strong><span>Five high balls</span>')}</article><section class="panel"><h2>Choose your receiver</h2><p class="panel-text">Get under the kick and time your catch.</p><ul class="options">${choices}</ul><div class="button-row">${action('start-catch', 'Start challenge')}${catchGame ? action('resume-catch', 'Back to challenge', 'quiet') : ''}</div></section></div>${info}</section>`;
    } else {
      const { phase, results, last } = catchGame;
      const count = results.filter(result => result.caught).length;
      const live = phase === 'live';
      const stage = results.length === 5 ? 'Complete' : `Ball ${phase === 'result' ? results.length : results.length + 1} of 5`;
      const scoreboard = `<div class="arcade-score"><div><strong>${catchGame.entrant.name}</strong><span>${stage}</span></div><b>${count}<small>/5 caught</small></b></div>`;
      let panel;
      if (phase === 'ready') panel = `<h2>Ready for the kick?</h2><p class="panel-text">Drag your receiver under the ball, then tap the pitch or press Take the catch.</p><div class="button-row">${action('kick', 'Launch ball')}</div>`;
      else if (live) panel = `<h2>${catchGame.kick.name}</h2><p class="panel-text" data-catch-cue>Read the flight</p>${directions}<div class="button-row">${action('hands', 'Take the catch')}</div>`;
      else {
        const [title, detail] = explanations[last.reason];
        const summary = phase === 'finished' ? `<h2>${count === 5 ? 'Held all five' : `${count} of 5 caught`}</h2>` : '<h2>Kick result</h2>';
        const controls = phase === 'finished' ? `${action('replay-kicks', 'Replay same kicks')}${action('new-kicks', 'New draw', 'quiet')}` : action('next-kick', 'Next ball');
        panel = `${summary}<h3 class="result-title" data-good="${last.caught}">${title}</h3><p class="panel-text" role="status">${detail}</p><div class="button-row">${controls}</div>`;
      }
      const log = results.length ? `<section class="log"><h2>High balls</h2><ol class="history">${results.map((entry, index) => `<li><span>Ball ${index + 1}</span><strong>${entry.name}</strong><span>${entry.caught ? 'Caught' : 'Missed'}</span></li>`).join('')}</ol></section>` : '';
      root.innerHTML = `<section class="catch arcade">${heading('Safe as Houses', 'High-ball challenge', !live ? action('change-entrant', 'Change receiver', 'quiet') : '')}<div class="play-grid"><article class="field">${scoreboard}${field(live ? '<strong data-pitch-cue>Read the flight</strong><span>Drag to move · Tap to catch</span>' : '<strong>Showground oval</strong><span>Five high balls</span>')}</article><section class="panel">${panel}</section></div>${info}${log}</section>`;
    }
    canvas = root.querySelector('canvas');
    liveLabel = root.querySelector('[data-catch-cue]');
    pitchCue = root.querySelector('[data-pitch-cue]');
    liveButton = root.querySelector('[data-arcade="hands"]');
    const active = !selecting && catchGame.phase === 'live';
    if (active) canvas.classList.add('is-direct');
    paintHighBall(canvas, selecting ? null : catchGame, active ? catchCue(catchGame) : null);
  }

  function renderCrawl() {
    const aboard = crawl.crew.filter(member => member.aboard).length;
    const stuck = crawl.crew.filter(member => !member.aboard).map(member => `${member.name}${member.snag ? ` (${member.snag.toLowerCase()})` : ''}`);
    const finished = crawl.outcome === 'won' ? `<h2>Everyone made it!</h2><p class="panel-text">Four stamps and all six on the bus with ${Math.ceil(crawl.clock)} seconds to spare.</p>` :
      `<h2>The bus is leaving</h2><p class="panel-text">${aboard} of 6 aboard, ${crawl.stamps.length} of 4 pubs stamped.${stuck.length ? ` Still out: ${stuck.join(', ')}.` : ''}</p>`;
    const route = [...PUBS, BUS].map(place => `<button type="button" class="quiet" data-arcade="destination" data-stop="${place.id}">${place.name}<small></small></button>`).join('');
    const crew = crawl.crew.map(member => `<button type="button" class="quiet crew-button" data-arcade="recall" data-member="${member.id}"><strong>${member.name}</strong><span></span></button>`).join('');
    const panel = crawl.outcome ? `${finished}<div class="button-row">${action('replay-pub', 'Run it again')}</div>` :
      `<h2>Where to?</h2><p class="panel-text" data-crawl-notice role="status"></p><div class="pub-stops">${route}</div><h3 class="crew-heading">Call back a straggler</h3><div class="crew-grid">${crew}</div>`;
    const hud = '<div class="arcade-score"><div><strong>Last bus</strong><span data-stamps></span></div><b data-clock></b><div class="on-bus"><strong data-aboard></strong><span>on board</span></div></div>';
    root.innerHTML = `<section class="pub arcade">${heading('Pub Crawl', 'Squad challenge')}<div class="play-grid"><article class="field">${hud}${field('<strong>Four pubs. Six blokes. One bus.</strong><span>Tap a pub to walk there</span>')}</article><section class="panel">${panel}</section></div>${guide('Pick a pub and the squad starts walking. Get three blokes to its door to earn a stamp. If someone peels off, tap them on the street or in the squad list to call them back. Everyone else keeps walking. Once you have four stamps, head for the bus and get all six aboard before it leaves.')}</section>`;
    canvas = root.querySelector('canvas');
    crawlUI = {
      clock: root.querySelector('[data-clock]'), stamps: root.querySelector('[data-stamps]'), aboard: root.querySelector('[data-aboard]'), notice: root.querySelector('[data-crawl-notice]'),
      stops: [...root.querySelectorAll('[data-stop]')], crew: [...root.querySelectorAll('[data-member]')],
    };
    refreshCrawl();
  }

  function refreshCrawl() {
    const seconds = Math.ceil(crawl.clock);
    change(crawlUI.clock, `0:${String(seconds).padStart(2, '0')}`);
    crawlUI.clock.classList.toggle('clock-low', seconds <= 8);
    change(crawlUI.stamps, `${crawl.stamps.length}/4 pubs stamped`);
    change(crawlUI.aboard, `${crawl.crew.filter(person => person.aboard).length}/6`);
    if (crawlUI.notice) change(crawlUI.notice, crawl.notice);
    crawlUI.stops.forEach(button => {
      const id = button.dataset.stop;
      const selected = crawl.destination?.id === id;
      const busLocked = id === 'bus' && crawl.stamps.length < PUBS.length;
      const label = busLocked ? 'Needs 4 stamps' : crawl.stamps.includes(id) ? 'Stamped' : selected ? 'Heading here' : id === 'bus' ? 'Ready to board' : 'Go here';
      change(button.querySelector('small'), label);
      button.setAttribute('aria-pressed', String(selected));
      button.disabled = busLocked;
    });
    crawlUI.crew.forEach((button, index) => {
      const person = crawl.crew[index];
      change(button.querySelector('span'), person.aboard ? 'On the bus' : person.snag ?? 'With the group');
      button.classList.toggle('straggler', !!person.snag);
      button.disabled = !person.snag || crawl.cooldown > 0;
    });
    paintCrawl(canvas, PUBS, BUS, crawl);
  }

  function startCatch(seed) {
    catchGame = createCatch(entrant, seed);
    selecting = false;
    saveCatch(catchGame);
    renderCatch();
    focus('[data-arcade="kick"]');
  }

  function takeHands() {
    if (mode !== 'catch' || catchGame?.phase !== 'live') return;
    catchGame = takeCatch(catchGame);
    finishCatch();
  }

  function choosePlace(id) {
    crawl = walkTo(crawl, id);
    refreshCrawl();
    if (crawl.destination && !crawl.outcome) schedule();
  }

  function recall(id) {
    crawl = callBack(crawl, id);
    refreshCrawl();
  }

  root.addEventListener('click', event => {
    const button = event.target.closest('[data-arcade]');
    if (!mode || !button) return;
    switch (button.dataset.arcade) {
      case 'entrant':
        entrant = button.dataset.entrant;
        root.querySelectorAll('[data-entrant]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        break;
      case 'start-catch': startCatch(makeSeed()); break;
      case 'change-entrant': selecting = true; renderCatch(); break;
      case 'resume-catch': selecting = false; renderCatch(); break;
      case 'replay-kicks': entrant = catchGame.entrant.id; startCatch(catchGame.seed); break;
      case 'new-kicks': entrant = catchGame.entrant.id; startCatch(makeSeed()); break;
      case 'kick':
        catchGame = startKick(catchGame);
        renderCatch();
        focus('[data-arcade="hands"]');
        if (canvas.getBoundingClientRect().top < 0) canvas.scrollIntoView({ block: 'start' });
        schedule();
        break;
      case 'next-kick': catchGame = nextKick(catchGame); saveCatch(catchGame); renderCatch(); focus('[data-arcade="kick"]'); break;
      case 'hands': takeHands(); break;
      case 'left': catchGame = aimCatch(catchGame, catchGame.target - 58); break;
      case 'right': catchGame = aimCatch(catchGame, catchGame.target + 58); break;
      case 'destination': choosePlace(button.dataset.stop); break;
      case 'recall': recall(button.dataset.member); break;
      case 'replay-pub': stop(); crawl = createCrawl(); renderCrawl(); focus('[data-stop]'); break;
    }
  });

  function coordinates(event) {
    const bounds = canvas.getBoundingClientRect();
    return { x: (event.clientX - bounds.x) * 640 / bounds.width, y: (event.clientY - bounds.y) * 280 / bounds.height };
  }

  root.addEventListener('pointerdown', event => {
    if (event.target !== canvas || !mode || (mode === 'catch' && catchGame?.phase !== 'live')) return;
    const { x, y } = coordinates(event);
    if (mode === 'pub') {
      const straggler = y >= 170 ? crawl.crew.find(person => person.snag && Math.abs(person.x - x) <= 22) : null;
      if (straggler) recall(straggler.id);
      else {
        const place = [...PUBS, BUS].find(stop => Math.abs(stop.x - x) <= 39);
        if (place) choosePlace(place.id);
      }
      return;
    }
    canvas.setPointerCapture(event.pointerId);
    pointer = { id: event.pointerId, x, drag: false };
  });
  root.addEventListener('pointermove', event => {
    if (!pointer || pointer.id !== event.pointerId || catchGame.phase !== 'live') return;
    const { x } = coordinates(event);
    pointer.drag ||= Math.abs(pointer.x - x) > 8;
    if (pointer.drag) catchGame = aimCatch(catchGame, x);
  });
  root.addEventListener('pointerup', event => {
    if (!pointer || pointer.id !== event.pointerId) return;
    const drag = pointer.drag;
    pointer = null;
    if (!drag) takeHands();
  });
  root.addEventListener('pointercancel', () => { pointer = null; });
  window.addEventListener('keydown', event => {
    if (mode !== 'catch' || catchGame?.phase !== 'live' || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.code === 'Space') { event.preventDefault(); takeHands(); }
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); keys.add(event.key); }
  });
  window.addEventListener('keyup', event => {
    if (!keys.delete(event.key) || keys.size || mode !== 'catch' || catchGame?.phase !== 'live') return;
    catchGame = aimCatch(catchGame, catchGame.receiver);
  });
  window.addEventListener('blur', () => {
    if (keys.size && mode === 'catch' && catchGame?.phase === 'live') catchGame = aimCatch(catchGame, catchGame.receiver);
    keys.clear();
  });

  return {
    show(id) {
      mode = id;
      if (mode === 'catch') {
        renderCatch();
        if (!selecting && catchGame.phase === 'live') schedule();
      } else {
        renderCrawl();
        if (crawl.destination && !crawl.outcome) schedule();
      }
    },
    hide() { stop(); mode = null; canvas = null; },
    preview(id, target) { if (id === 'catch') paintHighBall(target); else paintCrawl(target, PUBS, BUS, createCrawl()); },
    started(id) { return id === 'catch' ? !!catchGame && catchGame.phase !== 'finished' : !!crawl.destination && !crawl.outcome; },
  };
}
