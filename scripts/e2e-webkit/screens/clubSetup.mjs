import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { confirmStartingLeague, BASE, OUT_ROOT, IPHONE_UA, log, setupStep } from '../common.mjs';

export async function runClubSetup(browser) {
  const out = join(OUT_ROOT, 'webkit', 'club-setup');
  mkdirSync(out, { recursive: true });
  const report = [];
  for (const [width, height] of [[667, 375], [844, 390], [1280, 800]]) {
    const tag = `${width}x${height}`;
    const context = await browser.newContext({
      viewport: { width, height }, serviceWorkers: 'block',
      ...(width < 1000 ? { hasTouch: true, isMobile: true, userAgent: IPHONE_UA } : {}),
    });
    const page = await context.newPage();
    const retiredSetupRequests = [];
    page.on('request', request => {
      if (/\/(?:towns|uk)-[^/]+\.js(?:\?|$)/.test(request.url())) retiredSetupRequests.push(request.url());
    });
    const club = page.locator('[data-nrl-clubname]');
    const ground = page.locator('[data-nrl-groundname]');
    const click = sel => page.locator(sel).click();
    try {
      await page.goto(BASE);
      await club.waitFor();
      if (await page.locator('[data-nrl-town]').count()) throw new Error('Town step still exists');
      if (await club.inputValue() !== 'Cavehole Crushers' || await ground.inputValue() !== 'Cavehole Oval') {
        throw new Error('Club and ground defaults do not show on opening');
      }
      await club.fill('Test Club');
      await ground.fill('Test Oval');
      await page.locator('[data-nrl-coachname]').fill('Coach Test');
      await page.screenshot({ path: join(out, `${tag}-club.png`) });
      await setupStep(page);
      await click('[data-nrl-edit]');
      if (await club.inputValue() !== 'Test Club' || await ground.inputValue() !== 'Test Oval') throw new Error('Edits lost on Back');
      await setupStep(page);
      await page.screenshot({ path: join(out, `${tag}-start.png`) });
      await click('[data-nrl-start]');
      await confirmStartingLeague(page, click);
      await click('[data-expansion-work]');
      const state = await page.evaluate(() => window.__nrlState());
      if (state.clubName !== 'Test Club' || state.coachName !== 'Coach Test' || state.groundName !== 'Test Oval') {
        throw new Error('Club names were not saved');
      }
      if (state.pack !== 'au' || state.competitions.world.profile.id !== 'au-career-3x8'
        || state.league.clubs.length !== 24 || state.home || state.league.clubs.some(club => club.home)
        || retiredSetupRequests.length) {
        throw new Error('New Game did not start its one Australian competition without a town');
      }
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw new Error('Horizontal overflow');
      report.push({ tag, ok: true });
    } catch (error) {
      await page.screenshot({ path: join(out, `${tag}-failure.png`) }).catch(() => {});
      report.push({ tag, ok: false, error: error.message });
    } finally { await context.close(); }
  }
  writeFileSync(join(out, 'report.json'), JSON.stringify(report, null, 2));
  for (const result of report) log(`${result.ok ? 'ok' : 'FAIL'} club setup ${result.tag}${result.error ? `: ${result.error}` : ''}`);
  return report.filter(r => !r.ok).length;
}
