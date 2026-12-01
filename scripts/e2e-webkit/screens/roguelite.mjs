import assert from 'node:assert/strict';
import { BASE, IPHONE_UA, confirmStartingLeague, setupStep } from '../common.mjs';

const PACK = '[data-opening-pack-card]';

export async function runRoguelite(browser) {
  const context = await browser.newContext({
    viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, reducedMotion: 'reduce',
    hasTouch: true, isMobile: true, userAgent: IPHONE_UA,
  });
  await context.addInitScript(() => {
    localStorage.setItem('nrl-sim-labs', JSON.stringify({ visible: true, on: { 'card-week': true }, hintsSeen: [] }));
    localStorage.setItem('nrlsim.iosInstallHintShown', '1');
    for (const id of ['assistantCoach', 'analyst', 'welfareManager', 'directAttackCoach', 'cashInjection',
      'playmaker', 'finisher', 'lastLine', 'wreckingBall', 'capBoost', 'training:strength', 'training:stamina'])
      localStorage.setItem('nrl-sim-roguelite-card:' + id, '1');
  });
  const page = await context.newPage();
  page.setDefaultTimeout(30000);
  const problems = [];
  page.on('pageerror', error => problems.push(error.message));
  try {
    await page.goto(BASE);
    await setupStep(page);
    await page.locator('[data-nrl-roguelite]').check();
    await page.locator('[data-nrl-start]').tap();
    await page.locator(PACK).first().waitFor();
    assert.equal(await page.locator(PACK).count(), 8);
    const readPack = () => page.locator(PACK).evaluateAll(cards => cards.map(card => card.dataset.openingPackCard));
    const pack = await readPack();
    const library = page.locator('[data-opening-library-card]').first();
    const selected = await library.getAttribute('data-opening-library-card');
    await library.tap();

    await page.reload();
    await page.locator('[data-nrl-continue-1]').tap();
    await page.locator(PACK).first().waitFor();
    assert.deepEqual(await readPack(), pack);
    assert.equal(await page.locator(`[data-opening-library-card="${selected}"]`).getAttribute('aria-pressed'), 'true');
    await page.locator('[data-opening-confirm]').tap();
    await confirmStartingLeague(page);
    await page.locator('[data-expansion-work]').tap();
    await page.locator('.nrl-tutorial-skip').tap();
    await page.locator('[data-screen="club"]').tap();
    await page.locator('[data-card-chip] button').tap();
    await page.locator('[data-opening-card]').first().waitFor();
    assert.equal(await page.locator('[data-opening-card]').count(), 9);
    await page.locator('[data-opening-card]').first().getByRole('button', { name: 'Discard' }).tap();
    assert.equal(await page.locator('[data-opening-card]').count(), 8);
    assert.deepEqual(problems, []);
  } finally {
    await context.close();
  }
  return 0;
}
