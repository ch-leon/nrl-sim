// Standard League has no Coach says row or weekly summary modal, at phone landscape.
// Mick's one line is on the week's payout, and its button opens what he names.
// Evidence goes to the existing screens CI artifact, never into git.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { advanceOnce, confirmStartingLeague, OUT_ROOT, BASE, IPHONE_UA, skipFromPill, setupStep, toGrounds } from '../common.mjs';

export async function runCoachSays(browser) {
  const out = join(OUT_ROOT, 'webkit', 'coach-says');
  mkdirSync(out, { recursive: true });
  const records = [];
  for (const [width, height] of [[667, 375], [844, 390]]) {
    const context = await browser.newContext({ viewport: { width, height }, hasTouch: true, isMobile: true, userAgent: IPHONE_UA });
    const page = await context.newPage();
    page.setDefaultTimeout(20000);
    const rec = { size: `${width}x${height}`, problems: [], lines: [] };
    page.on('pageerror', (e) => rec.problems.push(e.message));
    const shot = async (name) => {
      await page.waitForTimeout(300);
      await page.screenshot({ path: join(out, `${rec.size}-${name}.png`) });
    };
    try {
      await page.goto(BASE);
      await setupStep(page);
      await page.locator('[data-nrl-start]').tap();
      await confirmStartingLeague(page);
      await page.locator('[data-expansion-work]').tap();
      await page.locator('.nrl-tutorial-skip').tap();
      // Set up complete, fit starters and enough natural cover. All changes are
      // to this test game's in-memory state, exposed by the existing ?e2e hook.
      await page.evaluate(() => {
        const s = window.__nrlState();
        // Keep the generated nines lineup. Rewriting every player onto the nine
        // positions makes the career fail its own checks, and Play Week does nothing.
        s.squad.forEach((p) => { p.injuredWeeks = 0; p.suspendedWeeks = 0; });
        s.objectives = [];
        s.eventDeck.pending = [];
        s.settings.weekSummary = true;
        s.money = 200000;
        // These planted scenarios exercise rules 3/4 after their destinations open.
        s.unlocks.screens = ['finance', 'staff'];
      });
      {
        await page.evaluate(() => {
          const s = window.__nrlState();
          s.money = 1000;
          s.eventDeck.pending = [];
        });
        await toGrounds(page);
        if (await page.locator('.nrl-club-home-coach').count()) throw new Error('Coach row leaked into landscape HUD');
        if (await advanceOnce(page) !== 'match') throw new Error('the first week did not start a match');
        await skipFromPill(page);
        await page.waitForSelector('.nrl-mo-ft [data-back-to-club]', { timeout: 120000 });
        // Clear generated cards so the summary has one known line. Salaries no
        // longer leave the bank, so a $1,000 balance is not a short runway:
        // the week finishes in the black and the coach says so.
        await page.evaluate(() => {
          const s = window.__nrlState();
          s.eventDeck.pending = [];
          s.squad.forEach((p) => { p.injuredWeeks = 0; p.suspendedWeeks = 0; });
          s.money = 1000;
          s.objectives = [];
          // Mick's line names him first, ahead of anything that takes turns.
          s.squad.find((p) => p.id === s.lineup.starters[0]).injuredWeeks = 5;
          // A 10-player start leaves empty bench spots, and that tip would outrank the money line this check pins.
          const on = new Set([...s.lineup.starters, ...s.lineup.bench].filter(Boolean));
          while (s.lineup.bench.length < 4) {
            const src = s.squad[s.lineup.bench.length % s.squad.length];
            const id = `coach-depth-${s.lineup.bench.length}`;
            s.squad.push({ ...structuredClone(src), id, name: `Depth ${s.lineup.bench.length}`, injuredWeeks: 0, suspendedWeeks: 0 });
            s.lineup.bench.push(id);
          }
        });
        await page.locator('.nrl-mo-ft [data-back-to-club]').tap();
        // Seen once on a slow runner with no payout (#1893): say what the grounds were waiting for.
        await page.waitForSelector('[data-week-start]').catch(async (e) => {
          const now = await page.evaluate(() => {
            const s = window.__nrlState();
            return { week: s.week, sacked: !!s.sacked, decisions: s.eventDeck.pending.length, body: document.body.className,
              open: [...document.querySelectorAll('[role="dialog"], .nrl-mo-ft, .nrl-toast')].map((n) => n.textContent.trim().slice(0, 80)) };
          });
          throw new Error(`no payout after the match: ${JSON.stringify(now)}; ${e.message}`);
        });
        if (await page.locator('[data-week-summary]').count()) throw new Error('The old summary still opens in Standard League');
        await shot('week-start');
        const tip = page.locator('[data-week-tip="unfit"]');
        const fits = await tip.evaluate((n) => {
          const r = n.getBoundingClientRect();
          return r.height >= 44 && r.top >= 0 && r.bottom <= innerHeight && r.right <= innerWidth && n.scrollWidth <= n.clientWidth;
        });
        if (!fits) throw new Error("Mick's line does not fit the payout");
        await tip.tap();
        await page.waitForSelector('[data-week-start]', { state: 'detached' });
        await page.waitForSelector('[data-screen-key="lineup"]');
        await shot('week-tip-opened');
      }
    } catch (e) {
      rec.problems.push(e.message);
      await shot('failure').catch(() => {});
    } finally { await context.close(); }
    records.push(rec);
    console.log(`${rec.problems.length ? 'FAIL' : 'ok'} Coach says ${rec.size}: ${rec.problems.join('; ')}`);
  }
  writeFileSync(join(out, 'report.json'), JSON.stringify(records, null, 2));
  return records.reduce((n, r) => n + r.problems.length, 0);
}
