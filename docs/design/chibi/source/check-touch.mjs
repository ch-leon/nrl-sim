// Check actual pointer taps and autoplay in a phone-sized viewport.
// This is browser emulation. Profile the game on a physical phone separately.
import { readFileSync } from 'node:fs';
import { chromium, webkit, devices } from 'playwright-core';
import assert from 'node:assert/strict';
const html = readFileSync(process.argv[2] ?? 'player-study.html', 'utf8');
const isWebkit = process.env.BROWSER === 'webkit';
const browser = isWebkit
  ? await webkit.launch({ headless: true })
  : await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH });
try {
  const errors = [];
  for (const profile of ['iPhone 13', 'iPhone 13 landscape', 'Full landscape']) {
    const opts =
      profile === 'Full landscape'
        ? { ...devices['iPhone 13 landscape'], viewport: { width: 844, height: 390 }, screen: { width: 844, height: 390 } }
        : devices[profile];
    assert(opts);
    const page = await browser.newPage({ ...opts, offline: true, reducedMotion: 'no-preference' });
    page.setDefaultTimeout(10000);
    page.on('pageerror', e => errors.push(e.message));
    await page.setContent(html);
    await page.evaluate(() => document.fonts.ready);
    const elm = q => page.locator(q);
    const tap = q => elm(q).tap();
    const txt = q => elm(q).innerText();
    const phase = await txt('#count');
    await page.waitForFunction(prev => document.getElementById('count').textContent !== prev, phase);
    await tap('#play');
    assert.equal(await elm('#play').getAttribute('aria-label'), 'Play');
    await tap('#joints');
    assert(await elm('#guide-key').isVisible());
    await tap('#clips button:nth-child(5)');
    assert.equal(await txt('#count'), '16 / 40');
    await tap('#back');
    assert.equal(await txt('#count'), '15 / 40');
    await tap('#roster button:nth-child(4)');
    assert.match(await txt('#who'), /Hooker/);
    await tap('#replay');
    await elm('#loading').waitFor({ state: 'hidden' });
    await tap('#wide');
    await tap('#passes button:nth-child(1)');
    await tap('#old');
    assert.equal(await txt('#when'), 'Tick 6913');
    await tap('#new');
    assert.equal(await txt('#when'), 'Tick 6913');
    await tap('#match');
    await tap('#carry');
    assert.equal(await txt('#carry'), 'Without ball');
    await tap('#assets');
    await tap('#all-kits button:nth-child(3)');
    assert.equal(await txt('#current-kit'), 'Coast kit');
    await tap('#cards button:nth-child(1)');
    assert.match(await txt('#who'), /Halfback/);
    const layout = await page.evaluate(() => ({
      w: innerWidth,
      h: innerHeight,
      dpr: devicePixelRatio,
      overflow: document.body.scrollWidth > innerWidth,
    }));
    assert.equal(layout.overflow, false);
    assert.equal(layout.dpr, 3);
    console.log(profile, layout);
    await page.close();
  }
  assert.deepEqual(errors, []);
  console.log('Touch and autoplay passed offline.');
} finally {
  await browser.close();
}
