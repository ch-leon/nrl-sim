import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { reachLabsHintPossession } from '../../e2e-labs-hint.mjs';
import { confirmStartingLeague, closeWeekSummary, OUT_ROOT, BASE, IPHONE_UA, log, toGrounds, openNav, setupStep } from '../common.mjs';

// Read-only failure evidence as well as the eligibility input. A displayed hint
// holds playback, so controlsAvailable becomes false once the real hint opens.
function labsHintState() {
  const match = window.__nrlGame?.scene.getScene('Match'), pb = match?.playback;
  return {
    mine: match?.live?.planSide ?? null, attacking: pb?.controlAttacking ?? null,
    phase: pb?.controlPhase ?? null, holderSide: pb?.controlPicture.ball.holder?.side ?? null,
    controlsAvailable: !!pb?.controlsAvailable, hintPresent: !!document.querySelector('.nrl-labs-hint'),
    finished: !!pb?.finished || !!document.querySelector('.nrl-mo-final'),
    halfTimePending: [...document.querySelectorAll('.nrl-mo-plan-head')].some(el => el.textContent === 'Half-time'),
    tick: pb?.tick ?? null, clock: pb?.controlPicture.clock ?? null,
  };
}

// Labs controls plus the tackle HUD: --controls-only runs this phase in isolation.
// E2E_CHROMIUM_PATH provides an explicit local fallback; CI always uses WebKit.
export async function runLabsControls(browser) {
  const started = Date.now();
  const ctx = await browser.newContext({ viewport: { width: 667, height: 375 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, userAgent: IPHONE_UA });
  await ctx.addInitScript(closeWeekSummary);
  const page = await ctx.newPage();
  page.setDefaultTimeout(10000);
  const OUT = join(OUT_ROOT, 'webkit', 'labs-controls');
  mkdirSync(OUT, { recursive: true });
  try {
    // Setup captures the career seed for town preselection. Pin before it opens
    // so setup and createNewGame both use seed 1. Timers/animation keep running,
    // and wall time resumes before playing; other phases keep their own clocks.
    await page.clock.setFixedTime(1);
    await page.goto(`${BASE}&labs=1`);
    await setupStep(page);
    await page.locator('[data-nrl-start]').tap();
    await confirmStartingLeague(page);
    await page.locator('[data-expansion-work]').tap();
    await page.locator('.nrl-tutorial-skip').tap();
    await page.clock.setSystemTime(Date.now());
    // Replay the seed-1 Round 1 on the pre-rev-44 line (#1629): with the goal-line hold, every
    // set of ours ends before the last tackle and the tray checks below never get one.
    await page.evaluate(() => window.__nrlTune({ 'live.holdGoalLine': 0, 'touch.autoGround': 1 }));
    await openNav(page, 'settings');
    await page.locator('.nrl-labs-open').tap();
    await page.locator('[data-experiment="match-controls"]').check();
    await page.locator('.nrl-modal .nrl-screen-x').tap();
    await toGrounds(page);
    await page.locator('.nrl-dock [data-hud="advance"]').tap();
    for (let i = 0; i < 2; i++) {
      const ask = page.locator('[data-confirm-advance], [data-ask-proceed]');
      if (await ask.count()) await ask.first().tap();
    }
    await page.locator('.nrl-labs-badge').waitFor();
    const continueHalfTime = async () => {
      const card = page.locator('.nrl-mo-plan', { has: page.locator('.nrl-mo-plan-head', { hasText: /^Half-time$/ }) });
      await card.locator('.nrl-mo-plan-go').tap();
      await card.waitFor({ state: 'detached', timeout: 5000 });
    };
    // The seeded kickoff can give them the first set. A 25s wall-time wait used
    // to expire on their last-tackle kick, just before our eligible reception.
    const possession = await reachLabsHintPossession({
      readState: () => page.evaluate(labsHintState),
      advanceOpponentSet: () => page.evaluate(() => {
        const match = window.__nrlGame?.scene.getScene('Match'), pb = match?.playback;
        if (!match?.live?.planSide || !pb?.controlsAvailable || pb.controlAttacking === match.live.planSide) return false;
        pb.skipSet(); return true;
      }),
      continueHalfTime,
      wait: ms => page.waitForTimeout(ms), timeoutMs: 25000,
    });
    log(`  Labs hint eligible possession: ${JSON.stringify(possession)}`);
    // Eligibility never stands in for the actual UI: a missing hint still fails.
    await page.locator('.nrl-labs-hint').waitFor({ state: 'visible', timeout: 5000 });
    await page.screenshot({ path: join(OUT, 'hint.png') });
    await page.locator('.nrl-labs-hint').tap();
    // A seeded first carry can end as the hint closes. Wait and send in the
    // same browser task, so this phase always swipes on his attacking set.
    await page.waitForFunction(() => {
      const match = window.__nrlGame?.scene.getScene('Match');
      const pb = match?.playback;
      if (!pb?.controlsAvailable || pb.controlAttacking !== match.live?.planSide || pb.controlPhase !== 'play') return false;
      const canvas = document.querySelector('canvas');
      const camera = match.cameras.main;
      const before = { x: camera.scrollX, y: camera.scrollY };
      for (const [type, y] of [['pointerdown', 190], ['pointermove', 160], ['pointerup', 145]]) {
        canvas.dispatchEvent(new PointerEvent(type, { clientX: 350, clientY: y, pointerId: 41, pointerType: 'mouse', bubbles: true }));
        // Feed Phaser's native mouse path too: a recognised control must not pan.
        canvas.dispatchEvent(new MouseEvent(type.replace('pointer', 'mouse'), {
          clientX: 350, clientY: y, button: 0, buttons: type === 'pointerup' ? 0 : 1,
          view: window, bubbles: true, cancelable: true,
        }));
      }
      if (!pb.controls.at(-1)?.kind.startsWith('step-')) throw new Error('vertical swipe did not queue a step');
      if (camera.scrollX !== before.x || camera.scrollY !== before.y) throw new Error('control swipe panned the camera');
      if (!Object.keys(localStorage).filter((k) => k.startsWith('nrl-live-match-')).some((k) => JSON.parse(localStorage.getItem(k)).controls?.length)) throw new Error('attacking swipe was not recorded');
      return true;
    }, null, { timeout: 20000 });
    // One speed button (SuperCOOKED 40): it shows the speed playing and moves it on a tap.