// CHROMIUM_PATH=/path/to/chromium node scripts/qa-founding-previews.mjs
// Exercise opening screens in isolation, using real candidates and the game's fonts.
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, realpathSync } from 'node:fs';
import { chromium } from 'playwright-core';
import { createServer } from 'vite';

const out = 'e2e-output/founding-previews';
mkdirSync(out, { recursive: true });
const server = await createServer({ server: { host: '127.0.0.1', port: 0, hmr: false, fs: { allow: [process.cwd(), realpathSync('node_modules/@fontsource')] } }, cacheDir: out + '/cache' });
await server.listen();
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/opt/pw-browsers/chromium' });
  const page = await browser.newPage({ hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (response.status() >= 400) errors.push(response.url()); });
  const url = server.resolvedUrls.local[0] + 'qa';
  const body = readFileSync('index.html', 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  await page.route(url, route => route.fulfill({ body, contentType: 'text/html' }));
  await page.goto(url);
  await page.evaluate(async () => {
    await import('/src/ui/fonts.ts');
    const { prepareLeagueCareer } = await import('/src/systems/leagueCareerSetup.ts');
    const { loadState, getState } = await import('/src/core/state.ts');
    const { foundingCards, confirmFoundingCards, HALF, WING } = await import('/tests/helpers/foundingCards.ts');
    const { openRogueliteOpening } = await import('/src/ui/screens/rogueliteOpening.ts');
    const { closeModal, closeScreen } = await import('/src/ui/dom.ts');
    const { openInPlaySheet } = await import('/src/ui/screens/cards.ts');
    window.inspectOpening = () => {
      closeModal();
      loadState(confirmFoundingCards(getState()));
      openInPlaySheet();
    };
    window.closeCards = closeScreen;
    window.silverCity = async (mickPreset, trial) => {
      history.replaceState({}, '', '?labs=1&derbyTrial=' + trial);
      loadState(await prepareLeagueCareer({ clubName: 'Local', seed: 7, roguelite: true, mickPreset }));
      openRogueliteOpening(() => document.createElement('div'));
      await document.fonts.ready;
    };
    window.preview = async () => {
      history.replaceState({}, '', '?labs=1');
      loadState(await foundingCards([HALF, WING, 'finisher']));
      openRogueliteOpening(() => document.createElement('div'));
      await document.fonts.ready;
    };
  });
  const tap = name => page.getByRole('button', { name, exact: true }).tap();
  const inspect = async label => {
    const problems = await page.evaluate(() => {
      const screen = document.querySelector('[data-roguelite-opening]');
      const pane = screen.querySelector('.nrl-opening-scroll');
      const issues = [];
      const warning = screen.querySelector('[data-derby-warning]');
      if (warning && warning.getBoundingClientRect().bottom > pane.getBoundingClientRect().bottom) issues.push('clipped warning');
      if (pane.scrollWidth > pane.clientWidth || screen.scrollWidth > screen.clientWidth) issues.push('horizontal overflow');
      if (pane.clientHeight < 44) issues.push('no room to scroll');
      for (const target of screen.querySelectorAll('button, summary')) {
        const box = target.getBoundingClientRect();
        if (box.width < 44 || box.height < 44) issues.push('small target ' + target.textContent);
        if (!pane.contains(target) && (box.left < 0 || box.right > innerWidth || box.bottom > innerHeight)) {
          issues.push('clipped control ' + target.textContent);
        }
      }
      return issues;
    });
    await page.screenshot({ path: out + '/' + label + '.png', animations: 'disabled' });
    assert.deepEqual(problems, [], label + ': ' + problems.join(', '));
  };
  for (const [width, height] of [[320, 568], [375, 667], [667, 375], [844, 390]]) {
    await page.setViewportSize({ width, height });
    for (const [size, scale] of [['normal', 1], ['larger', 1.3]]) {
      const label = width + '-' + size;
      await page.evaluate(async ({ size, scale }) => {
        document.documentElement.dataset.textSize = size;
        document.documentElement.style.setProperty('--nrl-text-scale', String(scale));
        await window.preview();
      }, { size, scale });
      await tap('Reveal next card');
      assert.equal(await page.locator('[data-founding-pairs]').count(), 0);
      await tap('Reveal next card');
      await page.locator('[data-founding-pairs] summary').tap();
      await inspect(label + '-reveal');
      await tap('Skip');
      await page.locator('[data-founding-pairs] summary').first().tap();
      await inspect(label + '-pack');
      await tap('Bring cards from your library');
      await page.locator('[data-opening-library-select="starHalfback"]').tap();
      await page.locator('[data-founding-pairs] summary').tap();
      await inspect(label + '-library');
      for (const [preset, name] of [['thin', 'Reg Tie-Up'], ['ready', 'Clancy Tacklebox']]) {
        await page.evaluate(preset => window.silverCity(preset, 'warning'), preset);
        assert.ok((await page.locator('[data-derby-warning]').textContent()).includes(name));
        await inspect(label + '-' + preset + '-warning');
        await page.evaluate(preset => window.silverCity(preset, 'cover'), preset);
        assert.equal(await page.locator('[data-derby-warning]').count(), 0);
        await tap('Skip');
        const row = page.locator('[data-opening-pack-card="hookerSigning"]');
        await row.scrollIntoViewIfNeeded();
        const changed = preset === 'thin';
        assert.equal((await row.textContent()).includes('Hayden Paewai'), changed);
        await inspect(label + '-' + preset + '-signing');
        if (width === 375 && size === 'normal') {
          await page.evaluate(() => window.inspectOpening());
          await page.locator('[data-opening-card="hookerSigning"]').tap();
          await page.locator('[data-opening-play]').tap();
          const review = await page.locator('[data-card-signing]').textContent();
          assert.ok(review.includes('$8,000'));
          assert.equal(review.includes('Hayden Paewai could cover Finn'), changed);
          await tap('Cancel');
          await page.evaluate(() => window.closeCards());
        }
      }
      console.log('Passed', label);
    }
  }
  assert.deepEqual(errors, []);
} finally {
  await browser?.close();
  await server.close();
}
