import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { advanceToMatch, confirmStartingLeague, closeWeekSummary, OUT_ROOT, BASE, IPHONE_UA, log, toGrounds, openNav, skipFromPill, setMatchSpeed, setupStep } from '../common.mjs';

/**
 * The phone play-test's guards (Wave 4 prompt 09, #399), at 667×375 (the narrowest
 * landscape phone): at Large and Larger text the ladder's places read in full, including
 * the last place (Local is eight clubs). Then back to
 * Normal, and two matches in one session at ×8: the half-time card comes up in both
 * (Phaser kept the first match's "card shown" for the second, so it never did, #408).
 */
export async function runPlaytest(browser, W = 667, H = 375) {
  const OUT = join(OUT_ROOT, 'webkit', `playtest-${W}x${H}`);
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });
  const report = { size: `${W}x${H}`, steps: [], errors: [] };
  const ctx = await browser.newContext({
    viewport: { width: W, height: H }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, userAgent: IPHONE_UA,
  });
  await ctx.addInitScript(closeWeekSummary);
  await ctx.addInitScript(() => localStorage.setItem('nrlsim.iosInstallHintShown', '1'));
  const page = await ctx.newPage();
  page.setDefaultTimeout(10000);
  page.on('pageerror', (e) => report.errors.push(`pageerror: ${e.message}`));
  let n = 0;
  const step = async (name, fn) => {
    n++;
    const rec = { n, name, ok: true, notes: [] };
    try {
      const problems = (await fn(rec)) ?? [];
      if (problems.length) { rec.ok = false; rec.notes.push(...problems); }
    } catch (err) {
      rec.ok = false;
      rec.notes.push(`threw: ${err.message.split('\n')[0]}`);
    }
    rec.file = `${String(n).padStart(2, '0')}-${name}.png`;
    await page.screenshot({ path: join(OUT, rec.file) }).catch(() => {});
    report.steps.push(rec);
    log(`${rec.ok ? 'ok ' : 'FAIL'} playtest ${W}x${H} ${rec.file}${rec.notes.length ? ` — ${rec.notes.join('; ')}` : ''}`);
  };
  /** Settings' Text size, as tapped: ⚙, Settings, the size, then the popup's ✕. */
  const textSize = async (size) => {
    await toGrounds(page);
    await openNav(page, 'settings');
    await page.locator(`.nrl-settings-seg [data-seg="${size}"]`).tap();
    await page.locator('.nrl-modal .nrl-screen-x').first().tap();
  };

  let labSheets;
  if (W === 844) {
    const lab = new URL(BASE);
    lab.search = '';
    lab.hash = 'lab?seed=4&home=rival-reapers&away=rival-wolves&knobs=runningLines.on:0,live.fullbackEarlyPull:0.6,gas.tankBase:0.5,gas.breakRefill:0,live.holdGoalLine:0,touch.autoGround:1';
    await page.goto(lab.href);
    await page.waitForFunction(() => window.__lab?.game.scene.getScene('Lab')?.view);
    labSheets = await page.evaluate(() => {
      const { home, away } = window.__lab.game.scene.getScene('Lab');
      return { home, away };
    });
    await page.locator('.nrl-lab-collapse').click();
    for (const contested of [false, true]) {
      await step(contested ? 'contested-high-take' : 'planted-high-take', () => page.evaluate(contested => {
        const { ctrl, game } = window.__lab, scene = game.scene.getScene('Lab'), r = ctrl.runner;
        ctrl.pause();
        game.loop.sleep();
        // Seed 4, revision 34 on 60m, with the lines, gas and goal-line knobs of the Lab URL replaying that run: contested jumper at tick 4420 after a planted take.
        // A third fielder can collect on their feet, so require the winner to be a planted jumper.
        r.skipUntil(s => {
          const cue = s.highCatch ?? s.bombContest;
          const holder = s.ball.holder;
          return cue?.arrivesTick === s.tick && cue.players.length === (contested ? 2 : 1)
            && holder && cue.players.some(p => p.side === holder.side && p.slot === holder.slot)
            && s.players.some(p => p.side === holder.side && p.slot === holder.slot && p.aerialCatchTick === s.tick);
        }, 6400);
        const holder = r.cur.ball.holder;
        if (!holder || r.cur.players.find(p => p.side === holder.side && p.slot === holder.slot)?.aerialCatchTick !== r.tick) return ['no fielded high kick'];
        const actor = scene.players[holder.side][holder.slot];
        scene.view.draw(r.prev, r.cur, .999);
        const ball = scene.ball.sprite, incoming = { x: ball.x, y: ball.y };
        if (!ball.visible || actor.shown.possession) return ['ball missing or doubled before the take'];
        scene.view.draw(r.prev, r.cur, 1);
        const p = actor.shown, hand = actor.ballAnchor(p);
        if (p.action !== 'airCatch' || !p.possession || ball.visible || p.lift !== (contested ? 6 : 0)) return ['incorrect award pose'];
        if (Math.hypot(actor.sprite.x + hand.x - incoming.x, actor.sprite.y + hand.y - incoming.y) > 1) return ['ball jumped on the award'];
        scene.cameras.main.centerOn(actor.sprite.x, actor.sprite.y - 12);
        game.renderer.preRender();
        game.scene.render(game.renderer);
        game.renderer.postRender();
        return [];
      }, contested));
    }
  }

  await step('new-game', async () => {
    await page.goto(BASE);
    await setupStep(page);
    await page.locator('[data-nrl-start]').tap();
    await confirmStartingLeague(page);
    await page.locator('[data-expansion-work]').tap();
    await page.locator('.nrl-tutorial-skip').tap();
    // A fixed strong-pack rival fixture makes the displayed style deterministic.
    await page.evaluate(() => {
      for (const club of window.__nrlState().league.clubs) for (const p of club.squad ?? []) {
        p.traits = [];
        p.stats = { speed: 60, strength: ['hooker', 'prop', 'second-row', 'lock'].includes(p.position) ? 90 : 60,
          stamina: 60, handling: 60, kicking: 60, footyIQ: 60 };
      }
    });
  });
  await step('lineup', async () => {
    await openNav(page, 'lineup');
    await page.waitForSelector('.nrl-lineup-field .nrl-pcard');
  });
  // #466: the legacy id renders the new name and offload explanation at both
  // requested text sizes. These screenshots are kept by the match CI artifact.
  const tightProblems = async (root) => {
    // Let the opening animation and the frame's layout finish before hit-testing.
    await page.waitForTimeout(250);
    return page.locator(root).evaluate((sheet) => {
      const out = [];