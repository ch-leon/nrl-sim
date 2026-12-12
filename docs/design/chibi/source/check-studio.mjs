// Headless smoke test with networking disabled. Pass a built studio HTML file.
// Set CHROMIUM_PATH to select a local browser, or BROWSER=webkit for Playwright WebKit.
import assert from 'node:assert/strict';
import { readFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium, webkit } from 'playwright-core';
const html = readFileSync(resolve(process.argv[2] ?? 'player-study.html'), 'utf8');
const downloadFolder = process.argv[3];
if (downloadFolder) mkdirSync(downloadFolder, { recursive: true });
const isWebkit = process.env.BROWSER === 'webkit';
const browser = isWebkit
  ? await webkit.launch({ headless: true })
  : await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH });
const errors = [],
  requests = [];
try {
  const page = await browser.newPage({ reducedMotion: 'reduce', offline: true, acceptDownloads: true });
  page.setDefaultTimeout(7000);
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', r => {
    if (/^https?:/.test(r.url())) requests.push(r.url());
  });
  page.on('console', m => {
    if (m.type() === 'error') errors.push(m.text());
  });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  const loc = q => page.locator(q);
  const text = q => loc(q).innerText();
  const click = q => loc(q).click();
  const frame = () => loc('#frame').evaluate(c => c.toDataURL());
  const check = async (q, key, v) => assert.equal(await loc(q).getAttribute(key), v, q + ' ' + key);
  const pressed = (q, v = true) => check(q, 'aria-pressed', String(v));
  async function download(w, h, fragment) {
    const start = page.waitForEvent('download');
    await click('#export');
    const file = await start;
    assert.equal(await file.failure(), null);
    assert(file.suggestedFilename().includes(fragment), file.suggestedFilename());
    const bytes = readFileSync(await file.path());
    assert.equal(bytes.subarray(1, 4).toString(), 'PNG');
    assert.equal(bytes.readUInt32BE(16), w);
    assert.equal(bytes.readUInt32BE(20), h);
    if (downloadFolder) await file.saveAs(resolve(downloadFolder, file.suggestedFilename()));
    console.log(file.suggestedFilename(), w, h);
  }
  await check('#play', 'aria-label', 'Play');
  await pressed('#motion');
  assert.equal(await text('#count'), '01 / 12');
  const initial = await frame();
  await click('#joints');
  await pressed('#joints');
  assert(initial !== (await frame()) && (await loc('#guide-key').isVisible()));
  await click('#joints');
  await pressed('#joints', false);
  assert(initial === (await frame()) && !(await loc('#guide-key').isVisible()));

  await click('#back');
  assert.equal(await text('#count'), '12 / 12');
  assert((await frame()) !== initial, 'Step back changes phase');
  await page.keyboard.press('ArrowRight');
  assert((await frame()) === initial, 'Circular stepping is deterministic');
  await click('#next');
  await page.keyboard.press('ArrowLeft');
  assert((await frame()) === initial, 'Stepping in reverse returns the same pixels');
  await click('#play');
  await page.waitForFunction(() => document.getElementById('timeline').value !== '0');
  await click('#play');
  await check('#play', 'aria-label', 'Play');
  for (let i of [1, 2, 3]) {
    const q = '#speeds button:nth-child(' + i + ')';
    await click(q);
    await pressed(q);
  }
  await click('#roster button:nth-child(2)');
  assert.match(await text('#who'), /Prop/);
  await click('#kits button:nth-child(2)');
  assert.match(await text('#colour'), /Valley/);
  await click('#backdrop');
  await pressed('#backdrop');
  const stadium = await frame();
  await click('#backdrop');
  assert(stadium !== (await frame()));
  await click('#mirror');
  await pressed('#mirror');
  assert(await loc('#frame').evaluate(c => c.classList.contains('mirror')));
  let i = 0;
  for (const n of [12, 12, 48, 24, 40, 36, 40, 32, 36, 36]) {
    const q = '#clips button:nth-child(' + ++i + ')';
    await click(q);
    await pressed(q);
    await check('#timeline', 'max', String(n - 1));
    await loc('#timeline').evaluate((el, n) => {
      el.value = String(n - 1);
      el.dispatchEvent(new Event('input'));
    }, n);
    assert.equal(await text('#count'), n + ' / ' + n);
    await click('#next');
    assert.equal(await text('#count'), '01 / ' + n);
  }
  await click('#joints');
  await click('#clips button:nth-child(8)');
  await download(1920, 1152, 'prop-valley-wrap-left');
  await click('#mirror');
  await click('#clips button:nth-child(3)');
  await download(1920, 1536, 'prop-valley-idle');
  await click('#replay');
  await pressed('#replay');
  await loc('#loading').waitFor({ state: 'hidden' });
  await check('#timeline', 'max', '146');
  assert.equal(await loc('#passes button').count(), 7);
  const canvasBytes = () => loc('#pitch').evaluate(c => c.toDataURL());
  const close = await canvasBytes();
  await click('#wide');
  await pressed('#wide');
  assert(close !== (await canvasBytes()));
  await click('#close');
  await pressed('#close');
  assert(close === (await canvasBytes()));
  const releases = [6913, 6933, 6952, 6975, 6998, 7014, 7031],
    arrivals = [6921, 6940, 6963, 6984, 7002, 7019, 7039];
  for (const [j, tick] of releases.entries()) {
    const q = '#passes button:nth-child(' + (j + 1) + ')';
    await click(q);
    await pressed(q);
    await check('#play', 'aria-label', 'Play');
    assert.equal(await text('#when'), 'Tick ' + tick);
    const dst = (await text('#ball-call')).replace('Pass to ', '');
    const sample = await canvasBytes();
    await click('#old');
    assert(sample !== (await canvasBytes()));
    assert.equal(await text('#when'), 'Tick ' + tick);
    await click('#new');
    assert(sample === (await canvasBytes()));
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowLeft');
    assert(sample === (await canvasBytes()));
    await loc('#timeline').evaluate((e, k) => {
      e.value = String(k - 6903);
      e.dispatchEvent(new Event('input'));
    }, arrivals[j]);
    assert.equal(await text('#ball-call'), 'Caught by ' + dst);
  }
  await download(1128, 520, 'lab-study-7039');
  await click('#play');
  const now = await text('#when');
  await page.waitForFunction(n => document.getElementById('when').textContent !== n, now);
  await click('#play');
  await click('#match');
  assert.deepEqual(await loc('.comparison canvas').evaluateAll(cc => cc.map(c => [c.width, c.height])), [
    [44, 42],
    [44, 42],
    [88, 84],
  ]);
  assert.deepEqual(await loc('#portrait-compare canvas').evaluateAll(cc => cc.map(c => c.width)), [16, 80]);
  assert.match(await text('#scale-detail'), /56 CSS px/);
  await click('#desktop');
  await pressed('#desktop');
  assert.match(await text('#scale-detail'), /84 CSS px/);
  await click('#carry');
  await pressed('#carry', false);
  await download(528, 504, 'prop-valley-run-comparison');
  await click('#assets');
  assert.equal(await loc('#cards button').count(), 4);
  assert.equal(await loc('#all-kits button').count(), 8);
  assert.equal(await loc('#icons canvas').count(), 12);
  await click('#all-kits button:nth-child(6)');
  assert.equal(await text('#current-kit'), 'Goldfields kit');
  await download(384, 336, 'goldfields-assets');
  await click('#cards button:nth-child(3)');
  await pressed('#motion');
  assert.match(await text('#who'), /Winger/);
  assert.match(await text('#colour'), /Goldfields/);
  const widths = [
    320, 360, 365, 375, 390, 428, 580, 581, 600, 667, 720, 760, 761, 810, 844, 932, 1020, 1021, 1080, 1280, 1340, 1440,
  ];
  const problems = [];
  for (const width of widths) {
    await page.setViewportSize({ width, height: width === 844 ? 390 : width === 932 ? 430 : 834 });
    for (const t of ['motion', 'replay', 'match', 'assets']) {
      const p = await page.evaluate(t => {
        document.getElementById(t).click();
        const out = [];
        if (document.body.scrollWidth > window.innerWidth) out.push('horizontal scroll');
        const r = q => document.querySelector(q).getBoundingClientRect();
        const m = r('#mast'),
          n = r('nav'),
          button = r('#export');
        if (t === 'motion') {
          if (r('#shot').right >= r('#layer-controls').left) out.push('top controls overlap');
          if (r('#joints').right >= r('#guide-key').left) out.push('guides overlap');
        }
        if (m.bottom > button.top && m.right > button.left + 1) out.push('header overlap');
        if (m.bottom > n.top + 1 && m.right > n.left + 1) out.push('nav overlap');
        for (const el of document.querySelectorAll('button,.tile,.tagline,#controller,nav,figure')) {
          if (!el.clientWidth) continue;
          if (el.scrollWidth > el.clientWidth + 1)
            out.push((el.id || el.innerText) + ' clipped ' + (el.scrollWidth - el.clientWidth));
        }
        return out;
      }, t);
      if (p.length) problems.push({ width, t, p });
    }
  }
  console.log('Checked', widths.length, 'widths × 4 views');
  assert.deepEqual(problems, []);
  assert.deepEqual(requests, []);
  assert.deepEqual(errors, []);
  console.log('Passed offline controls, time, stepping, layout, assets and PNG downloads.');
} finally {
  await browser.close();
}
