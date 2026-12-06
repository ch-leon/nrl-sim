import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { BASE, IPHONE_UA, OUT_ROOT, closeWeekSummary, confirmStartingLeague, log, openNav, reachProblems, setupStep } from '../common.mjs';

export async function runStaffPlaybookCards(browser) {
  const out = join(OUT_ROOT, 'webkit', 'staff-playbook-cards');
  mkdirSync(out, { recursive: true });
  let failed = 0;
  for (const [width, height, size] of [[667, 375, 'larger'], [844, 390, 'large'], [390, 844, 'larger'], [375, 667, 'large']]) {
    const label = `${width}x${height}-${size}`;
    const ctx = await browser.newContext({
      viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, userAgent: IPHONE_UA,
    });
    await ctx.addInitScript(closeWeekSummary);
    const page = await ctx.newPage();
    page.setDefaultTimeout(10_000);
    try {
      await page.goto(BASE);
      await setupStep(page);
      await page.locator('[data-nrl-open-all]').check();
      await page.locator('[data-nrl-start]').tap();
      await confirmStartingLeague(page);
      await page.locator('[data-expansion-work]').tap();
      const skip = page.locator('.nrl-tutorial-skip');
      if (await skip.count()) await skip.tap();
      await openNav(page, 'settings');
      await page.locator(`.nrl-settings-textsize [data-seg="${size}"]`).tap();
      await page.locator(`html[data-text-size="${size}"]`).waitFor();
      await page.locator('.nrl-settings-modal .nrl-screen-x').tap();

      await page.setViewportSize({ width, height });
      const portrait = width < height;
      await page.evaluate((portrait) => {
        const safe = portrait ? { t: 36, r: 0, b: 24, l: 0 } : { t: 0, r: 28, b: 12, l: 28 };
        for (const [side, inset] of Object.entries(safe)) document.documentElement.style.setProperty(`--nrl-safe-${side}`, `${inset}px`);
      }, portrait);
      const open = async (id) => portrait ? page.locator(`[data-portrait-${id}]`).tap() : openNav(page, id);
      const check = async (screen, control) => {
        const problems = await reachProblems(page, screen, [control, `${screen} .nrl-screen-x`]);
        const layout = await page.locator(screen).evaluate((node) => {
          const p = node.querySelector('.nrl-shop-scroll:not([hidden])');
          const r = node.querySelector('.nrl-shop-bar').getBoundingClientRect();
          const action = node.querySelector('.nrl-shop-bar button');
          return {
            width: p.scrollWidth - p.clientWidth,
            visibleBody: p.clientHeight,
            actionHeight: action.getBoundingClientRect().height,
            safeBottom: r.bottom <= innerHeight - parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nrl-safe-b')) + 1,
          };
        });
        if (problems.length || layout.width > 1 || layout.visibleBody < 44 || layout.actionHeight < 44 || !layout.safeBottom) {
          throw new Error(`${screen}: ${problems.join(', ')} ${JSON.stringify(layout)}`);
        }
      };
      await open('staff');
      await page.locator('[data-staff-card="welfare"]').tap();
      await check('.nrl-staff', '[data-staff-action="welfare"]');
      await page.screenshot({ path: join(out, `staff-${label}.png`) });
      await page.locator('.nrl-staff [data-seg="board"]').tap();
      await page.locator('.nrl-staff-board .nrl-board-patience').waitFor();
      await page.locator('.nrl-staff .nrl-screen-x').tap();
      await open('staff');
      await page.locator('[data-hire-attack="direct"]').tap();
      await page.locator('[data-staff-action="direct"]').tap();
      await page.locator('[data-staff-card="attackCoach"]').waitFor();
      await page.locator('.nrl-staff .nrl-screen-x').tap();

      await open('playbook');
      await page.locator('[data-play-card="block-play"]').tap();
      await check('.nrl-playbook', '[data-play-buy="block-play"]');
      await page.screenshot({ path: join(out, `playbook-${label}.png`) });
      log(`ok  staff/playbook cards ${label}`);
    } catch (err) {
      log(`FAIL staff/playbook cards ${label} — ${err.message}`);
      await page.screenshot({ path: join(out, `failure-${label}.png`) }).catch(() => {});
      failed++;
    } finally {
      await ctx.close();
    }
  }
  return failed;
}
