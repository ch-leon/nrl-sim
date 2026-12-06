import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { BASE, IPHONE_UA, OUT_ROOT, SHEET_EXIT, confirmStartingLeague, reachProblems, setupStep } from '../common.mjs';

export async function runRecruitCards(browser) {
  const out = join(OUT_ROOT, 'webkit', 'recruit-cards');
  mkdirSync(out, { recursive: true });
  let failures = 0;
  for (const [width, height] of [[390, 844], [375, 667], [844, 390], [667, 375]]) {
    const landscape = width > height;
    // The game shows the rotate prompt on coarse-pointer portrait devices.
    const context = await browser.newContext({ viewport: { width, height }, hasTouch: landscape, isMobile: landscape, deviceScaleFactor: 2, userAgent: IPHONE_UA });
    await context.addInitScript(() => {
      localStorage.setItem('nrlsim.iosInstallHintShown', '1');
      const now = Date.now;
      Date.now = () => 552321272;
      window.__restoreRecruitClock = () => { Date.now = now; };
    });
    const page = await context.newPage();
    page.setDefaultTimeout(10000);
    const screen = '[data-screen-key="recruit"]';
    const bar = `${screen} .nrl-recruit-signbar`;
    const sign = `${bar} .nrl-btn-primary`;
    const press = (selector) => page.locator(selector).click();
    const browserPane = page.locator(`${screen} .nrl-recruit-browser`);
    const checkLayout = async () => {
      await browserPane.evaluate((el) => { el.scrollTop = 0; });
      const controls = [`${screen} [data-recruit-layout="cards"]`, `${screen} [data-recruit-layout="list"]`,
        `${screen} [data-recruit-pool-switch]`, ...['all', 'halves', 'hooker', 'forwards', 'outside-backs'].map((group) => `${screen} [data-recruit-group="${group}"]`),
        `${bar} .nrl-btn-outline`, sign];
      if (await page.locator('[data-recruit-scouts]').isVisible() && await page.locator('[data-recruit-scouts]').isEnabled()) controls.push('[data-recruit-scouts]');
      const problems = await reachProblems(page, screen, controls);
      assert.deepEqual(problems, []);
      for (const selector of controls) {
        const bounds = await page.locator(selector).boundingBox();
        assert.ok(bounds && bounds.height >= 44 && bounds.width >= 44, `${selector} is smaller than 44×44`);
      }
      const grid = await browserPane.evaluate((el) => ({
        width: el.clientWidth, scrollWidth: el.scrollWidth, height: el.clientHeight,
      }));
      assert.ok(grid.height >= 44 && grid.scrollWidth <= grid.width, `card grid ${JSON.stringify(grid)}`);
      const dock = await page.locator('.nrl-nav').boundingBox();
      const actions = await page.locator(bar).boundingBox();
      assert.ok(dock && actions && actions.y + actions.height <= dock.y + 1, 'action bar must sit above the dock');
    };
    try {
      await page.goto(BASE);
      await setupStep(page);
      await press('[data-nrl-start]');
      await page.evaluate(() => window.__restoreRecruitClock());
      await confirmStartingLeague(page, press);
      await press('[data-expansion-work]');
      await press('.nrl-tutorial-skip');
      await page.waitForSelector('.nrl-tutorial', { state: 'detached' });
      if (await page.locator('.nrl-screen-region').count()) await press(SHEET_EXIT);
      for (const size of ['normal', 'large', 'larger']) {
        if (size !== 'normal') {
          await press(SHEET_EXIT);
          await press('.nrl-nav [data-nav-more]');
          await press('.nrl-nav-sheet [data-screen="settings"]');
          await press(`.nrl-settings-textsize [data-seg="${size}"]`);
          await press('.nrl-settings-modal .nrl-screen-x');
          await page.waitForFunction((id) => document.documentElement.dataset.textSize === id, size);
        }
        await press('.nrl-nav > [data-screen="squad"]');
        await press('.nrl-sq-tabs [data-seg="recruit"]');
        if (size === 'normal') {
          await page.locator(`${screen} [data-row-player]`).first().waitFor();
          if (width === 667) {
            await press('[data-recruit-pool-switch]');
            await press('[data-sort-menu]');
            await press('[data-sort="rating"]');
            await press('[data-recruit-pool-switch]');
          }
          await press('[data-recruit-layout="cards"]');
        } else assert.equal(await page.locator('[data-recruit-layout="cards"]').getAttribute('aria-pressed'), 'true');
        const card = page.locator(`${screen} [data-recruit-card]:not([aria-disabled])`).first();
        await card.click();
        assert.equal(await card.getAttribute('aria-pressed'), 'true');
        assert.ok(await page.locator(`${sign} [data-price-form="long"]`).isVisible(), 'full fee in the action bar');
        await checkLayout();
        if ((width === 390 && size === 'normal') || (width === 844 && size === 'normal') || (width === 667 && size === 'larger')) {
          const name = size === 'larger' ? 'larger' : landscape ? 'landscape' : 'portrait';
          if (landscape) await browserPane.evaluate((el) => {
            const grid = el.querySelector('.nrl-screen-body');
            el.scrollTop += grid.getBoundingClientRect().top - el.getBoundingClientRect().top;
          });
          await page.screenshot({ path: join(out, `${name}.png`), animations: 'disabled' });
        }
        if (width === 667 && size === 'larger') {
          const id = await card.getAttribute('data-recruit-card');
          await press(`${bar} .nrl-btn-outline`);
          await page.locator('.nrl-player-modal.nrl-player-free').waitFor();
          await press('.nrl-player-modal.nrl-player-free .nrl-back');
          await press(sign);
          assert.ok(await page.evaluate((id) => window.__nrlState().squad.some((p) => p.id === id), id));
          await page.locator('.nrl-toast-btn', { hasText: 'Undo' }).click();
          await page.locator(`[data-recruit-card="${id}"]`).waitFor();
        }
      }
      console.log(`ok Recruit Cards ${width}x${height} at Normal, Large and Larger`);
    } catch (error) {
      failures++;
      console.log(`FAIL Recruit Cards ${width}x${height} — ${error.message}`);
      await page.screenshot({ path: join(out, `failure-${width}x${height}.png`), animations: 'disabled' }).catch(() => {});
    } finally {
      await context.close();
    }
  }
  return failures;
}
