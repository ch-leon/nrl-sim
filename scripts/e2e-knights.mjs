// Disposable browser contexts only. The server can read files in dist-knights, never a user's saves.
import { webkit, chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = resolve(root, 'dist-knights');
const out = resolve(root, 'e2e-output/knights');
const portable = pathToFileURL(resolve(root, 'dist-knights-offline/knights-tourney.html')).href;
const slot = 'knights-tourney.v1.slot.1';
const mockKey = 'nrl-sim-save-slot-1';
const sentinel = '{"mock":"Brackenford • the rugby career is untouched","keep":true}';
const onlySentinel = process.argv.includes('--sentinel');
const quick = process.argv.includes('--quick');
const comparisons = process.argv.includes('--comparisons');
const agents = process.argv.includes('--chromium') ? [chromium] : [webkit, chromium];
const evidence = [];
const mime = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
  '.js': 'text/javascript',
  '.png': 'image/png',
};
const server = createServer(async (req, res) => {
  try {
    let name = new URL(req.url, 'http://localhost').pathname;
    if (name === '/') name = '/index.html';
    if (!/^\/(index\.html|assets\/[a-zA-Z0-9_.-]+)$/.test(name)) throw Error('invalid request');
    const bytes = await readFile(join(dist, name));
    res.writeHead(200, { 'Content-Type': mime[extname(name)] ?? 'application/octet-stream' });
    res.end(bytes);
  } catch {
    res.writeHead(404);
    res.end();
  }
});
await mkdir(out, { recursive: true });
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const base = 'http://127.0.0.1:' + server.address().port + '/';

async function run(browser, size, label, check, options = {}) {
  const [width, height] = size;
  const name = `${browser.browserType().name()}-${width}x${height}-${label}`;
  const ctx = await browser.newContext({
    hasTouch: true,
    isMobile: true,
    viewport: { width, height },
    deviceScaleFactor: 1,
    reducedMotion: options.calm ? 'reduce' : 'no-preference',
  });
  const page = await ctx.newPage();
  page.setDefaultTimeout(5500);
  const errors = [],
    network = [];
  page.on('pageerror', (e) => errors.push(e.message));
  if (options.file)
    await ctx.route(/^https?:/, (route) => {
      network.push(route.request().url());
      return route.abort();
    });
  const raw = () => page.evaluate((key) => localStorage.getItem(key), slot);
  const snap = async (id) => {
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map((i) => i.decode()));
    });
    const issues = await page.evaluate(() => {
      const problems = [];
      const current = document.querySelector('dialog[open]') || document.getElementById('game');
      for (const item of current.querySelectorAll('button')) {
        const b = item.getBoundingClientRect();
        if (!b.width || !b.height) continue;
        const key = item.dataset.do || item.textContent;
        if (b.width < 43.99 || b.height < 43.99) problems.push('small touch target ' + key);
        if (b.left < -0.5 || b.top < -0.5 || b.right > innerWidth + 0.5 || b.bottom > innerHeight + 0.5)
          problems.push('clipped ' + key);
        if (item.scrollWidth > item.clientWidth + 1) problems.push('overflow ' + key);
      }
      for (const item of current.querySelectorAll('.screen,.spread,.bar,.hud,.console,.paper')) {
        if (item.scrollWidth > item.clientWidth + 1) problems.push('overflow ' + item.className);
      }
      const field = current.querySelector('.field');
      if (
        field &&
        current.querySelector('.console').getBoundingClientRect().top < field.getBoundingClientRect().bottom
      )
        problems.push('controls overlap riders');
      return problems;
    });
    await page.screenshot({ path: join(out, name + '-' + id + '.png'), animations: 'disabled' });
    assert.deepEqual(issues, [], name + ' ' + id + ' layout ' + issues.join(', '));
  };
  const tap = (action) => page.locator(`[data-do="${action}"]`).first().tap();
  const stage = (s, timeout = 6000) => page.waitForSelector(`#game[data-stage="${s}"]`, { timeout });
  const setup = async (hero = 'cael', errand = 'deliver') => {
    await tap('next');
    await stage('courier');
    await tap('errand:' + errand);
    await tap('next');
    await stage('entry');
    await tap('pick:' + hero);
    await tap('plan:even');
    await tap('next');
    await stage('live');
  };
  const state = async () => JSON.parse(await raw());
  const info = { name, network, errors };
  try {
    await page.addInitScript(
      ({ mockKey, sentinel, slot, bad }) => {
        // Seed once. Restoring a deleted sentinel on reload could hide a bug in restart().
        if (sessionStorage.getItem('seeded')) return;
        sessionStorage.setItem('seeded', '1');
        localStorage.setItem(mockKey, sentinel);
        if (bad && !localStorage.getItem(slot)) localStorage.setItem(slot, bad);
      },
      { mockKey, sentinel, slot, bad: options.bad },
    );
    await page.goto((options.file ? portable : base) + '?seed=' + (options.seed ?? 1084284));
    await stage('gate');
    await check({ page, tap, stage, setup, snap, state, raw, info });
    assert.equal(await page.evaluate((k) => localStorage.getItem(k), mockKey), sentinel);
    assert.deepEqual(network, []);
    assert.deepEqual(errors, []);
    console.log('PASS', name);
    evidence.push(info);
  } catch (e) {
    await page.screenshot({ path: join(out, name + '-failure.png') }).catch(() => {});
    console.error(
      'FAIL',
      name,
      errors,
      await page
        .locator('body')
        .innerText()
        .catch(() => ''),
    );
    throw e;
  } finally {
    await ctx.close();
  }
}

async function resetTest({ page, tap, stage, setup, state }) {
  await tap('house');
  await page.fill('#house-name', 'Honey Bee');
  await tap('color:ruby');
  await page.locator('#edit button[type=submit]').tap();
  assert.equal((await state()).game.name, 'Honey Bee');
  await page.reload();
  await stage('gate');
  assert.equal((await state()).game.color, 'ruby');
  await setup();
  await tap('skip');
  await tap('next');
  await tap('next');
  await stage('spring');
  await tap('fresh');
  await tap('restart');
  await stage('gate');
  assert.equal(await page.evaluate((k) => localStorage.getItem(k), mockKey), sentinel);
  await page.reload();
  await stage('gate');
  const updated = await state();
  assert.equal(updated.game.name, 'Lastlight');
  assert.equal(updated.game.generation, 2);
  assert.equal(updated.receipt, null);
}

async function checkResult(t, wins, balance, invitation) {
  const { stage, state, page, info } = t;
  await stage('result', 47000);
  const slot = await state();
  assert.deepEqual(slot.game.wins, wins);
  assert.equal(slot.receipt.ledger.balance, balance);
  assert.equal(slot.receipt.invitation, invitation);
  const stars = wins.filter(Boolean).length;
  assert.equal(await page.locator('.score strong').innerText(), stars + ' – ' + (3 - stars));
  info.result = slot.receipt;
}

async function handsFree(t) {
  const { page, tap, stage, setup, snap, state, raw, info } = t;
  await snap('gate');
  await tap('bio:torra');
  await page.locator('#dialog [data-do=close]').last().tap();
  await tap('next');
  await snap('courier');
  await tap('next');
  await snap('entry');
  await tap('back');
  await tap('back');
  await stage('gate');
  await setup();
  const start = Date.now();
  await page.evaluate(() => {
    const frames = (window.frameSurvey = []);
    let prev = performance.now();
    const collect = (t) => {
      if (document.querySelector('.field')) {
        frames.push(t - prev);
        prev = t;
        requestAnimationFrame(collect);
      }
    };
    requestAnimationFrame(collect);
  });
  await snap('start');
  await page.waitForSelector('#turn:visible', { timeout: 17000 });
  await snap('turn');
  await checkResult(t, [true, false, false], 12, 'Blossom Run');
  const duration = Date.now() - start;
  assert(duration > 36500 && duration < 45500, 'hands-free time was ' + duration + ' ms');
  info.watchMs = duration;
  info.frameIntervals = await page.evaluate(() => ({
    count: window.frameSurvey.length,
    over50ms: window.frameSurvey.filter((i) => i > 50).length,
    maxMs: Math.max(...window.frameSurvey),
  }));
  assert.equal((await state()).game.call, null);
  await snap('result');
  const settled = await raw();
  await tap('replay');
  await stage('live');
  await tap('skip');
  await stage('result');
  assert.equal(await raw(), settled, 'Replay rewrote a receipt');
  await tap('next');
  await snap('winter');
  await tap('next');
  await snap('spring');
  await stage('spring');
  const career = await raw();
  await tap('branch');
  await stage('courier');
  await snap('practice');
  await tap('next');
  await tap('next');
  await tap('skip');
  await tap('next');
  await tap('next');
  assert.match(await page.locator('h1').innerText(), /Squires/);
  await snap('other-invitation');
  await tap('leave');
  assert.match(await page.locator('h1').innerText(), /Blossom/);
  assert.equal(await raw(), career, 'Practice modified the year');
}

async function coachTest(t, stay = false) {
  const { page, tap, stage, snap, setup, state, raw } = t;
  await setup('cael', stay ? 'stay' : 'deliver');
  await tap('speed');
  await page.waitForSelector('#turn:visible', { timeout: 13000 });
  await snap('turn');
  await tap('shine');
  const called = (await state()).game;
  assert.equal(called.call, 'shine');
  assert(called.callAt >= 9000 && called.callAt < 15000);
  assert.equal(await page.locator('[data-do=save]').isVisible(), false);
  await page.reload();
  await stage('live');
  assert(await page.locator('#paused').isVisible());
  assert.equal((await state()).game.callAt, called.callAt);
  await tap('pause');
  assert.equal(await page.locator('[data-do=shine]').isVisible(), false);
  await tap('skip');
  await checkResult(t, [true, true, false], stay ? 13 : 18, stay ? 'Squires’ Cup' : 'Blossom Run');
  const paid = await raw();
  await page.reload();
  await stage('result');
  assert.equal(await raw(), paid);
  await tap('next');
  await snap('winter');
  await tap('next');
  await snap('letter');
  await stage('spring');
  if (stay) assert.equal((await state()).receipt.lesson, 'Comet');
  await tap('history');
  await page.locator('#dialog [data-do=close]').last().tap();
}

async function offlineTest(t) {
  const { page, setup, tap, stage, snap } = t;
  assert.equal(new URL(page.url()).protocol, 'file:');
  await setup('torra', 'stay');
  await tap('pause');
  await snap('paused');
  await tap('skip');
  await stage('result');
  await tap('next');
  await tap('next');
  await stage('spring');
  assert.match(await page.locator('h1').innerText(), /Squires/);
}

async function recoveryTest({ page, tap, raw, stage, state }) {
  const before = await raw();
  await page.evaluate(() => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function () {
      Storage.prototype.setItem = original;
      throw new DOMException('Out of space', 'QuotaExceededError');
    };
  });
  await tap('next');
  assert.equal(await raw(), before);
  await tap('retry');
  await stage('courier');
  assert.equal((await state()).game.stage, 'courier');
  await tap('next');
  await tap('next');
  await page.evaluate(() => window.dispatchEvent(new Event('blur')));
  assert(await page.locator('#paused').isVisible());
  await page.reload();
  await stage('live');
  assert(await page.locator('#paused').isVisible());
  await tap('skip');
  await stage('result');
}

async function staleTest({ page, tap, stage, raw }) {
  const tab = await page.context().newPage();
  await tab.goto(page.url());
  await tab.waitForSelector('[data-stage=gate]');
  await tab.locator('[data-do=next]').tap();
  const changed = await raw();
  await tap('next');
  assert(await page.locator('dialog[open]').isVisible());
  await tap('transient');
  await stage('courier');
  await tap('next');
  await tap('next');
  await tap('skip');
  await stage('result');
  assert.equal(await raw(), changed);
  await tab.close();
}

async function badTest({ page, tap, raw, stage }) {
  const before = await raw();
  assert(await page.locator('dialog[open]').isVisible());
  await tap('transient');
  await tap('next');
  await tap('next');
  await tap('next');
  await tap('skip');
  await stage('result');
  assert.equal(await raw(), before);
}

async function rehearsalTest({ page, tap, stage, snap, raw, info }) {
  const original = await raw();
  info.rehearsals = [];
  for (const variant of ['first', 'second']) {
    const first = variant === 'first';
    await tap('help');
    await tap('demo:' + variant);
    await stage('entry');
    assert.match(await page.locator('.assignment').innerText(), /Cael rides Pudding/);
    await tap('next');
    await tap('skip');
    await stage('result');
    const originalScore = await page.locator('.score strong').innerText();
    assert.equal(originalScore, first ? '1 – 2' : '2 – 1');
    await tap('rematch');
    await stage('live');
    await tap('speed');
    await page.waitForSelector('#turn:visible', { timeout: 13000 });
    await page.keyboard.press('Escape');
    await snap('turn-' + variant);
    await page.keyboard.press('1');
    await page.keyboard.press('2');
    assert.equal(await page.locator('#standing span:last-child').innerText(), 'Shine now');
    await tap('skip');
    const coached = await page.locator('.score strong').innerText();
    assert.equal(coached, first ? '2 – 1' : '1 – 2');
    assert.match(await page.locator('.finale p').innerText(), /Previous ride · No call/);
    info.rehearsals.push({ variant, originalScore, coached });
    await snap('result-' + variant);
    await tap('leave');
    await stage('gate');
    assert.equal(await raw(), original);
  }
}

async function rotationTest({ page, tap, stage, snap, setup, state }) {
  await tap('sound');
  assert.equal(await page.getAttribute('[data-do=sound]', 'aria-pressed'), 'true');
  await tap('sound');
  await tap('help');
  await tap('slow');
  await tap('calm');
  await tap('close');
  await setup('torra', 'stay');
  await tap('speed');
  await page.waitForSelector('#turn:visible', { timeout: 12000 });
  await page.setViewportSize({ width: 390, height: 844 });
  await snap('portrait-turn');
  await page.setViewportSize({ width: 844, height: 390 });
  await snap('landscape-turn');
  await tap('save');
  assert.equal((await state()).game.call, 'save');
  await tap('skip');
  await stage('result');
  await snap('rotated-result');
}

async function legibilityTest({ page, tap, setup, snap, state }) {
  // Hold the exact instant when a point is shown, independent of test runner load.
  const controls = await page.locator('.balance').ariaSnapshot();
  assert.match(controls, /12 gold/);
  await tap('help');
  await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
  for (const box of await page.locator('summary').all()) {
    assert((await box.boundingBox()).height >= 44, 'A guide control is too small');
  }
  await tap('close');
  await page.clock.install({ time: new Date('2026-01-01T00:00:00Z') });
  await page.clock.pauseAt(new Date('2026-01-01T00:00:02Z'));
  await setup();
  await page.clock.fastForward(5650);
  const banner = await page.locator('#flare').boundingBox();
  assert(banner, 'Missing score announcement');
  for (const who of ['.home', '.away']) {
    const rider = await page.locator(who + ' .runner-label').boundingBox();
    assert(
      banner.y + banner.height <= rider.y || banner.y >= rider.y + rider.height,
      'A star obscures a rider',
    );
  }
  assert.match(await page.locator('.marks').ariaSnapshot(), /Pass 1 won, pass 2 to come, pass 3 to come/i);
  await snap('point');
  await page.clock.fastForward(9350);
  // An event delivered at the exact close has missed the turn.
  await page.keyboard.press('2');
  await tap('skip');
  assert.equal((await state()).game.call, null);
  assert.match(await page.locator('.marks').ariaSnapshot(), /Pass 1 won, pass 2 lost, pass 3 lost/i);
}

async function interruptedCall({ page, tap, setup, state, stage }) {
  await page.clock.install({ time: new Date('2026-01-01T00:00:00Z') });
  await page.clock.pauseAt(new Date('2026-01-01T00:00:02Z'));
  await setup();
  await page.clock.fastForward(9000);
  assert.equal((await state()).game.elapsed, 9000);
  await page.clock.fastForward(995);
  // A real tap can arrive between frames just as the next autosave becomes due.
  await page.evaluate(() => {
    const now = performance.now;
    const tapTime = now.call(performance) + 8;
    const store = Storage.prototype.setItem;
    Storage.prototype.setItem = function () {
      Storage.prototype.setItem = store;
      throw new DOMException('Out of space', 'QuotaExceededError');
    };
    performance.now = () => tapTime;
    try {
      document.querySelector('[data-do=shine]').click();
    } finally {
      performance.now = now;
    }
  });
  assert.equal((await state()).game.call, null);
  await tap('retry');
  const recovered = (await state()).game;
  assert.equal(recovered.call, 'shine', 'Retry dropped the call at an autosave boundary');
  assert.equal(recovered.callAt, 10003);
  await page.reload();
  await stage('live');
  assert.equal(await page.locator('#turn').isVisible(), false);
  await tap('skip');
  assert.equal((await state()).receipt.ledger.balance, 18);
}

try {
  for (const engine of agents) {
    const browser = await engine.launch();
    try {
      if (comparisons) {
        await run(browser, [667, 375], 'comparison', rehearsalTest);
        await run(browser, [844, 390], 'rotate', rotationTest);
        continue;
      }
      await run(browser, [667, 375], 'sentinel', resetTest);
      if (onlySentinel) continue;
      await run(browser, [667, 375], 'interrupted-call', interruptedCall);
      await run(browser, [844, 390], 'offline', offlineTest, { file: true, calm: true });
      await run(browser, [390, 844], 'recovery', recoveryTest);
      await run(browser, [844, 390], 'stale-tab', staleTest);
      await run(browser, [390, 844], 'protected-save', badTest, { bad: '{"version":2,"keep":"future"}' });
      await run(browser, [667, 375], 'legibility', legibilityTest);
      await run(browser, [568, 270], 'small-window', legibilityTest);
      if (quick) continue;
      await run(browser, [667, 375], 'watch', handsFree);
      await run(browser, [844, 390], 'coach', coachTest);
      await run(browser, [667, 375], 'lesson', (t) => coachTest(t, true));
      await run(browser, [667, 375], 'comparison', rehearsalTest);
      await run(browser, [844, 390], 'rotate', rotationTest);
    } finally {
      await browser.close();
    }
  }
  const log = onlySentinel ? 'sentinel' : quick ? 'quick' : comparisons ? 'comparisons' : 'results';
  await writeFile(join(out, log + '.json'), JSON.stringify(evidence, null, 2) + '\n');
  console.log('Verified', evidence.length, 'sessions in disposable profiles.');
} finally {
  server.close();
}
