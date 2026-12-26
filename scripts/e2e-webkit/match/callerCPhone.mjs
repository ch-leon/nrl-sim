import { deepStrictEqual, equal, ok } from 'node:assert/strict';
import { preview } from './callerCPreview.mjs';
import { advanceOnce, BASE, closeWeekSummary, IPHONE_UA, leaveFullTimeForClub, log, skipFromPill, toGrounds } from '../common.mjs';

// Exercise the full match mix (normally suppressed under WebDriver). The Web
// Audio implementation is real. Simulate session support and stricter tap permissions.
function probe(support) {
  Object.defineProperty(navigator, 'webdriver', { value: false });
  const trace = window.trace = { contexts: 0, resumes: [], routes: [], starts: [], decoded: [], peak: 0, bytes: 0, level: 0, frames: [] };
  let pending = 0, trusted = false;
  addEventListener('click', e => {
    trusted = e.isTrusted;
    setTimeout(() => { trusted = false; }, 0);
  }, true);
  const session = support === 'missing' ? undefined : { type: 'auto' };
  if (support === 'refused') Object.defineProperty(session, 'type', {
    get: () => 'auto', set() { throw new Error('Session selection unavailable'); },
  });
  Object.defineProperty(navigator, 'audioSession', { value: session, configurable: true });
  const audio = new WeakMap();
  const read = Response.prototype.arrayBuffer;
  Response.prototype.arrayBuffer = async function () {
    const data = await read.call(this);
    audio.set(data, this.url.split('/').at(-1));
    return data;
  };
  const connect = AudioNode.prototype.connect;
  const start = AudioBufferSourceNode.prototype.start;
  AudioBufferSourceNode.prototype.start = function (...args) {
    start.apply(this, args);
    trace.starts.push(audio.get(this.buffer));
  };
  window.AudioContext = class extends AudioContext {
    constructor() {
      super();
      trace.contexts++;
      void super.suspend();
      const meter = this.createAnalyser(), data = new Float32Array(meter.fftSize);
      const destination = this.destination;
      AudioNode.prototype.connect = function (target, ...args) {
        if (target === destination) connect.call(this, meter);
        return connect.call(this, target, ...args);
      };
      let last;
      function sample(now) {
        meter.getFloatTimeDomainData(data);
        trace.level = Math.max(trace.level, ...data);
        if (last !== undefined) trace.frames.push(now - last);
        last = now;
        requestAnimationFrame(sample);
      }
      requestAnimationFrame(sample);
    }
    async resume() {
      trace.resumes.push(trusted);
      trace.routes.push(session?.type ?? 'missing');
      // A subsequent gesture may have to re-establish the route.
      if (support === 'available') session.type = 'auto';
      if (!trusted || trace.resumes.length === 1) throw Error('Tap again');
      await super.resume();
    }
    async decodeAudioData(data) {
      trace.peak = Math.max(trace.peak, ++pending);
      try {
        const clip = await super.decodeAudioData(data);
        audio.set(clip, audio.get(data));
        trace.decoded.push(audio.get(data));
        trace.bytes += clip.length * clip.numberOfChannels * 4;
        return clip;
      } finally { pending--; }
    }
  };
}

export async function checkPhone(browser, on, award, storage, { nickname = false, compareSpeed } = {}) {
  const page = await browser.newPage({
    viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true, userAgent: IPHONE_UA,
  });
  const errors = [], requests = [];
  let documents = 0;
  page.setDefaultTimeout(60000);
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', r => {
    if (r.resourceType() === 'document') documents++;
    if (r.url().includes('/audio/caller-c/')) requests.push(r.url());
  });
  try {
    await page.addInitScript(closeWeekSummary);
    const support = nickname ? 'refused' : compareSpeed ? 'missing' : 'available';
    await page.addInitScript(probe, support);
    const url = new URL(process.env.E2E_URL ? BASE : 'caller-c.html?e2e', BASE);
    if (process.env.E2E_URL) await page.addInitScript(preview, storage);
    url.searchParams.set('voice', on ? 'on' : 'off');
    if (nickname) url.searchParams.set('name', 'barrow');
    await page.goto(url.href);
    const route = support === 'available' ? 'playback' : support === 'missing' ? 'missing' : 'auto';
    await page.locator('#check-sound:enabled').waitFor();
    equal(await page.evaluate(() => navigator.audioSession?.type ?? 'missing'), support === 'missing' ? 'missing' : 'auto');
    await page.locator('#check-sound').tap();
    await page.getByText('Retry sound', { exact: true }).tap();
    await page.waitForSelector('#play-try:enabled');
    deepStrictEqual(await page.evaluate(() => trace.starts), [on ? 'break.m4a' : 'whistle.m4a']);
    const sample = await page.evaluate(() => {
      const level = trace.level;
      trace.level = 0;
      trace.starts = [];
      trace.decoded = [];
      trace.bytes = 0;
      return level;
    });
    ok(sample > .001, 'silent sound check');
    await page.locator('#play-try').tap();
    await page.waitForSelector('.nrl-mo-controls');
    await page.evaluate(() => { trace.level = 0; trace.frames = []; });
    const resumed = await page.evaluate(speed => {
      const pb = window.__nrlGame.scene.getScene('Match').playback;
      if (speed) pb.setSpeed(speed);
      return { seed: pb.opts.seed, tick: pb.opts.resumeAt };
    }, compareSpeed);
    deepStrictEqual(await page.evaluate(() => trace.routes.slice(0, 3)), [route, route, route]);
    deepStrictEqual(resumed, { seed: award.seed, tick: award.award - 190 });
    await page.waitForFunction(t => window.__nrlGame.scene.getScene('Match').playback.runner.tick >= t, award.award + 10);
    deepStrictEqual(await page.evaluate(() => window.__nrlGame.scene.getScene('Match').playback.runner.cur.score), award.score);
    if (compareSpeed) {
      equal(await page.evaluate(() => window.__nrlGame.scene.getScene('Match').playback.getSpeed()), compareSpeed);
      if (on) await page.waitForFunction(() => trace.starts.includes('first.m4a'));
      await skipFromPill(page);
      await leaveFullTimeForClub(page);
      await page.waitForFunction(() => JSON.parse(localStorage.getItem('nrl-sim-save-slot-1')).week === 6);
      if (!on) equal(requests.length, 0);
      equal(documents, 1);
      deepStrictEqual(errors, []);
      return await page.evaluate(() => localStorage.getItem('nrl-sim-save-slot-1'));
    }
    await page.waitForTimeout(3300); // let the scheduled second source finish
    const { contexts, starts, resumes, level, peak, decoded, bytes, frames } = await page.evaluate(() => trace);
    frames.sort((a, b) => a - b);
    log('Full mix', { on, sample, level, contexts, resumes, peak, count: decoded.length, bytes, starts, p95: frames[Math.floor(frames.length * .95)], max: frames.at(-1) });
    deepStrictEqual(errors, []);
    equal(contexts, 1);
    deepStrictEqual(resumes, [true, true, true]);
    ok(level > .001, 'silent match');
    ok(peak <= 2);
    ok(decoded.includes('win.m4a') && decoded.includes('restart.m4a'));
    ok(starts.some(s => s.startsWith('tackle-')));
    ok(starts.includes('crowd-bed.m4a') && starts.some(s => s.startsWith('crowd-roar-')));
    const call = nickname ? 'barrow.m4a' : 'marlow.m4a';
    deepStrictEqual(starts.filter(s => ['marlow.m4a', 'barrow.m4a', 'first.m4a'].includes(s)), on ? [call, 'first.m4a'] : []);
    if (nickname) {
      equal(await page.evaluate(() => window.__nrlState().squad[0].name), 'Leon Baker');
      return;
    }
    if (!on) equal(requests.length, 0);
    if (on) {
      await page.evaluate(() => window.__nrlGame.scene.getScene('Match').playback.opts.voice.audio.setMuted(true));
      await page.waitForTimeout(200);
      await page.evaluate(() => { trace.level = 0; });
      await page.waitForTimeout(350);
      equal(await page.evaluate(() => trace.level), 0);
      await page.evaluate(() => window.__nrlGame.scene.getScene('Match').playback.opts.voice.audio.setMuted(false));
      await page.waitForFunction(() => trace.level > .001);
    }
    await fourMatches(page, () => documents);
    deepStrictEqual(errors, []);
    if (!on) equal(requests.length, 0);
    equal(documents, 1);
  } catch (error) {
    log(await page.evaluate(() => [document.body.innerText.slice(0, 500), trace.resumes, trace.starts]), errors);
    throw error;
  } finally {
    await page.context().close();
  }
}

// Include rest weeks. Count the coached side's results, not the rivals that
// also settle at the whistle, and check the written slot before advancing.
async function fourMatches(page, loads) {
  const record = async action => {
    const state = await page.evaluate(() => {
      const s = window.__nrlState();
      const saved = JSON.parse(localStorage.getItem('nrl-sim-save-slot-1'));
      const results = club => club.competitions.instances.flatMap(c => c.fixtures)
        .filter(f => f.result && (f.homeId === club.clubId || f.awayId === club.clubId)).map(f => f.id);
      return {
        scene: window.__nrlGame.scene.isActive('Match') ? 'Match' : 'Club',
        last: sessionStorage.getItem('caller-c-last-action'), week: s.week, club: s.clubName, saved: saved.week, savedClub: saved.clubName,
        results: results(s), stored: results(saved),
        fixture: window.__nrlGame.scene.getScene('Match').fixture?.id,
        title: !!document.querySelector('[data-nrl-continue-1]'),
      };
    });
    log(action, 'last', state.last, state.scene, state.club, 'week', state.week, 'saved', state.saved, 'results', state.results.length, 'loads', loads());
    equal(loads(), 1);
    equal(state.title, false);
    equal(state.club, 'Cavehole Crushers');
    equal(state.savedClub, state.club);
    return state;
  };
  for (let match = 0; match < 4; match++) {
    if (match) {
      for (let i = 0; i < 8; i++) {
        await toGrounds(page);
        const before = await record('before Play Week');
        equal(before.scene, 'Club');
        const outcome = await advanceOnce(page);
        const next = await record('after Play Week');
        if (outcome === 'match') {
          equal(next.week, before.week);
          break;
        }
        equal(next.week, before.week + 1);
      }
    }
    const watched = match === 3;
    const before = await record(watched ? 'before whistle' : 'before Skip');
    equal(before.scene, 'Match');
    ok(before.fixture && !before.results.includes(before.fixture));
    if (watched) {
      // As in fullTimeBeat, seek near the end then let the live runner blow the whistle.
      await page.evaluate(() => {
        const pb = window.__nrlGame.scene.getScene('Match').playback;
        const ahead = pb.factory(pb.opts.seed);
        while (!ahead.finished) ahead.step();
        while (!pb.runner.finished && pb.runner.tick < ahead.tick - 20) pb.runner.step();
        pb.runner.play();
      });
    } else await skipFromPill(page);
    const back = page.locator('.nrl-mo-ft [data-back-to-club]');
    await back.waitFor();
    const fullTime = await record(watched ? 'after whistle / before Back' : 'after Skip / before Back');
    equal(fullTime.scene, 'Match');
    equal(fullTime.week, before.week + 1);
    deepStrictEqual(fullTime.results.sort(), [...before.results, before.fixture].sort());
    await back.tap();
    if (await page.locator('[data-impact-later]').isVisible()) await page.locator('[data-impact-later]').tap();
    await page.waitForSelector('body:not(.nrl-match-active) .nrl-dock');
    await page.waitForFunction(w => JSON.parse(localStorage.getItem('nrl-sim-save-slot-1')).week > w, before.week);
    const after = await record('after Back');
    equal(after.scene, 'Club');
    equal(after.week, before.week + 1);
    equal(after.saved, after.week);
    deepStrictEqual(after.results.sort(), [...before.results, before.fixture].sort());
    deepStrictEqual(after.stored.sort(), after.results);
  }
}
