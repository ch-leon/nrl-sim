import assert from 'node:assert/strict';
import { mkdirSync, renameSync } from 'node:fs';
import { join } from 'node:path';
import { advanceOnce, BASE, confirmStartingLeague, IPHONE_UA, leaveFullTimeForClub, openNav, OUT_ROOT, setupStep, skipFromPill } from '../common.mjs';

const viewport = { width: 844, height: 390 };
const report = '[data-week-start]';
const squadPoints = '.nrl-dock [data-squad-points]';
const effects = '.nrl-week-effects';

async function settle(page) {
  if (await advanceOnce(page) !== 'match') return;
  await skipFromPill(page);
  await page.locator('.nrl-mo-ft [data-back-to-club]').waitFor({ timeout: 120000 });
  await leaveFullTimeForClub(page);
}

export async function runWeekStart(browser) {
  const out = join(OUT_ROOT, 'webkit', 'week-start');
  mkdirSync(out, { recursive: true });
  let failures = 0;
  for (const reducedMotion of ['no-preference', 'reduce']) {
    const context = await browser.newContext({
      viewport, reducedMotion, hasTouch: true, isMobile: true, userAgent: IPHONE_UA,
      ...(reducedMotion === 'no-preference' ? { recordVideo: { dir: out, size: viewport } } : {}),
    });
    await context.addInitScript(() => {
      localStorage.setItem('nrlsim.iosInstallHintShown', '1');
      const animate = Element.prototype.animate;
      window.weekAnimations = [];
      Element.prototype.animate = function (...args) {
        const effect = animate.apply(this, args);
        const counters = [...document.querySelectorAll('.nrl-resource-number')].map(node => node.textContent);
        window.weekAnimations.push({ effect, counters, at: performance.now() });
        return effect;
      };
    });
    const page = await context.newPage();
    page.setDefaultTimeout(15000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const video = page.video();
    try {
      await page.goto(BASE);
      await setupStep(page);
      await page.locator('[data-nrl-start]').tap();
      await confirmStartingLeague(page);
      await page.locator('[data-expansion-work]').tap();
      await page.locator('.nrl-tutorial-skip').tap();
      const strip = page.locator('.nrl-resource-strip');
      await strip.waitFor();
      assert.deepEqual(await strip.locator('[data-resource]').evaluateAll(nodes => nodes.map(node => node.dataset.resource)),
        ['cash', 'electrolytes', 'smarts', 'snags']);
      assert.equal(await page.locator('.nrl-dock [data-hud="money"]').count(), 0);
      await openNav(page, 'squad');
      const sheet = await page.locator('.nrl-screen-region').boundingBox();
      const bar = await strip.boundingBox();
      assert.ok(sheet.y >= bar.y + bar.height, 'Squad sheet starts below the resource strip');
      await openNav(page, 'club');
      // The second slot is a rest. Plant one level-up there so the match's moment XP
      // cannot add a second recipient or make the badge assertion seed-dependent.
      await page.evaluate(() => { window.__nrlState().settings.weekSummary = false; });
      await settle(page);
      await openNav(page, 'build');
      await page.locator('[data-build-layout="list"]').tap();
      await page.locator('[data-screen-key="build"] [data-facility="trainingPaddock"]').tap();
      await page.locator('.nrl-placebar [data-place-go]').tap();
      const paddock = await page.evaluate(() => window.__nrlState().facilities.find(f => f.defId === 'trainingPaddock').id);
      await page.waitForFunction(id => {
        const sprite = window.__nrlGame.scene.getScene('Grounds').facilitySprites.get(id);
        return sprite?.alpha === 1 && sprite.scaleX === 1;
      }, paddock);
      const player = await page.evaluate(() => {
        const state = window.__nrlState();
        // The placement route picks the centre plot at (20, 13). Keep the seeded plots clear.
        for (const [i, defId, x] of [[1, 'videoRoom', 13], [2, 'canteen', 24], [3, 'sponsorBoard', 28]]) {
          state.facilities.push({ id: `payout-${i}`, defId, x, y: 13, level: 1 });
        }
        state.squad.forEach(p => { p.xp = 0; p.unspentPoints = 0; });
        const p = state.squad.find(p => p.id === state.lineup.starters[0]);
        p.xp = 99.9; // A level is due even if this player was injured in the trial.
        state.settings.weekSummary = true;
        delete state.settings.spendPointsMyself;
        return p.id;
      });

      await settle(page);
      if (reducedMotion === 'no-preference') {
        await page.locator(effects).waitFor();
        const beats = await page.evaluate(() => window.weekAnimations.map(({ effect: a, counters }) => [a.id, a.effect.getTiming().duration, counters]));
        const chip = beats.find(([id, duration]) => id === 'week-chip' && duration === 180);
        assert.ok(chip);
        assert.equal(chip[2][1], '0', 'The Protein count waits for the flight to land');
        assert.ok(beats.some(([id, duration]) => id === 'week-income-flight' && duration === 500));
        assert.ok(beats.some(([id, duration]) => id === 'week-level-stamp' && duration === 200));
        assert.ok(beats.some(([id, duration]) => id === 'week-level-flight' && duration === 420));
        await page.waitForFunction(id => {
          const sprite = window.__nrlGame.scene.getScene('Grounds').facilitySprites.get(id);
          return sprite?.scaleX > 1 && sprite.scaleY < 1;
        }, paddock, { timeout: 4000 });
        const firstLanding = () => window.weekAnimations.find(({ effect }) => effect.id === 'week-slot-glow'
          && effect.effect.target.dataset.resource === 'electrolytes');
        await page.waitForFunction(firstLanding);
        const countAt = await page.evaluate(firstLandingSource => {
          const chip = window.weekAnimations.find(({ effect }) => effect.id === 'week-chip');
          const landing = window.weekAnimations.find(({ effect }) => effect.id === 'week-slot-glow'
            && effect.effect.target.dataset.resource === firstLandingSource);
          return landing.at - chip.at;
        }, 'electrolytes');
        assert.ok(countAt >= 1400 && countAt < 1620, 'Protein starts counting with the first icon near 1470 ms (got ' + countAt + ' ms)');
      }
      await page.locator(report).waitFor();
      assert.equal(await page.evaluate(id => window.__nrlGame.scene.getScene('Grounds').facilitySprites.get(id)?.scaleX, paddock), 1);
      assert.equal(await page.locator('[data-week-summary]').count(), 0);
      assert.equal(await page.locator(effects).count(), 0);
      assert.match(await page.locator(report).textContent(), /The club made 4 Protein, 4 Electrolytes and [1-9]\d* Snags\./);
      assert.match(await page.locator(report).textContent(), /1 point to spend/);
      assert.equal(await page.locator(squadPoints).textContent(), '1');
      const badge = await page.locator(squadPoints).boundingBox();
      const tab = await page.locator('.nrl-dock [data-screen="squad"]').boundingBox();
      assert.ok(
        badge && tab && badge.x >= tab.x && badge.y >= tab.y
          && badge.x + badge.width <= tab.x + tab.width && badge.y + badge.height <= tab.y + tab.height,
        'The full stat-point badge fits inside the Squad tab',
      );
      const balances = await page.evaluate(() => {
        const s = window.__nrlState();
        return [s.money, s.clubLoop.electrolytes, s.clubLoop.smarts, s.clubLoop.snags];
      });
      const shown = await strip.locator('.nrl-resource-number').allTextContents();
      assert.deepEqual(shown.map(t => Number(t.replace(/[^0-9-]/g, ''))), balances);
      if (reducedMotion === 'reduce') {
        const animations = await page.evaluate(() => window.weekAnimations.map(({ effect: a }) => a).filter(a => a.id.startsWith('week-')).map(a => a.effect.getKeyframes()));
        assert.ok(animations.flat().every(frame => !frame.transform && !frame.offsetPath), 'Reduced motion uses opacity only');
      }
      if (video) await page.waitForTimeout(500); // Keep the receipt readable in the recording.
      if (reducedMotion === 'reduce') {
        await page.locator(report).waitFor({ state: 'detached' });
        await openNav(page, 'squad');
        assert.equal(await page.locator(`[data-row-player="${player}"] .nrl-squad-banked`).textContent(), '+1');
        await page.locator('.nrl-screen-region [data-squad-view="cards"]').tap();
        const card = page.locator(`[data-squad-card="${player}"]`);
        assert.equal(await card.locator('.nrl-squad-banked').textContent(), '+1');
        await page.getByRole('button', { name: 'Show 1 player with stat points to spend' }).tap();
        assert.equal(await page.locator('[data-squad-card]').count(), 1);
        await page.screenshot({ path: join(out, 'squad-stat-points-844x390.png'), animations: 'disabled' });
        await card.tap();
        await page.locator('[data-spend-open]').tap();
      } else {
        await page.locator(`[data-week-spend="${player}"]`).tap();
      }
      await page.locator(`[data-player-page="${player}"] [data-spend-stat]:enabled`).first().tap();
      assert.equal(await page.locator(squadPoints).count(), 0);
      await page.locator('.nrl-player-modal [data-back]').tap();
      if (reducedMotion === 'reduce') {
        assert.equal(await page.locator('[data-squad-card]').count(), 0);
        await page.getByText('No players have stat points to spend.').waitFor();
      }
      await openNav(page, 'club');

      await settle(page);
      if (reducedMotion === 'no-preference') {
        await page.locator(effects).waitFor();
        await page.locator('.nrl-dock [data-screen="squad"]').tap();
        await page.locator('.nrl-screen-region').waitFor();
        assert.equal(await page.locator(effects).count(), 0, 'The tap skips motion and opens the tab');
        await openNav(page, 'club');
        // Keep the report gate closed while the week settles, as when a dock menu is open.
        await page.evaluate(() => {
          const gate = document.createElement('span');
          gate.id = 'week-start-test-menu';
          gate.hidden = true;
          gate.setAttribute('data-nav-more', '');
          gate.setAttribute('aria-expanded', 'true');
          document.body.append(gate);
          const player = window.__nrlState().squad.find(p => p.id === window.__nrlState().lineup.starters[0]);
          player.xp = 99.9;
        });
        await settle(page);
        await page.waitForFunction(() => {
          const shown = document.querySelector('[data-resource="electrolytes"] .nrl-resource-number').textContent;
          return Number(shown) === window.__nrlState().clubLoop.electrolytes;
        }, null, { timeout: 2200 });
        assert.equal(await page.locator(report).count(), 0, 'Balances catch up while the menu blocks the receipt');
        await page.locator('#week-start-test-menu').evaluate(node => node.remove());
        await page.locator(effects).waitFor();
        await page.setViewportSize({ width: 845, height: 390 });
        await page.locator(report).waitFor({ timeout: 2000 });
        assert.equal(await page.locator(effects).count(), 0, 'Resize finishes the motion');
        assert.match(await page.locator(report).textContent(), /point[s]? to spend/, 'Resize preserves the receipt action');
      } else {
        await page.locator(report).waitFor();
        await page.locator(report).waitFor({ state: 'detached' });
      }
      const paid = await page.evaluate(() => {
        const { electrolytes, smarts, snags } = window.__nrlState().clubLoop;
        return { electrolytes, smarts, snags };
      });
      await page.reload();
      await page.locator('[data-nrl-continue-1]').tap();
      assert.deepEqual(await page.evaluate(() => {
        const { electrolytes, smarts, snags } = window.__nrlState().clubLoop;
        return { electrolytes, smarts, snags };
      }), paid);
      assert.deepEqual(errors, []);
      console.log(`ok week start 844×390 (${reducedMotion})`);
    } catch (error) {
      failures++;
      console.error(`FAIL week start 844×390 (${reducedMotion}):`, error);
      await page.screenshot({ path: join(out, `failure-${reducedMotion}.png`) }).catch(() => {});
    } finally {
      await context.close();
      if (video) renameSync(await video.path(), join(out, 'week-start-844x390.webm'));
    }
  }
  const cardWeek = await browser.newContext({ viewport, hasTouch: true, isMobile: true, userAgent: IPHONE_UA, reducedMotion: 'reduce' });
  await cardWeek.addInitScript(() => {
    localStorage.setItem('nrlsim.iosInstallHintShown', '1');
    localStorage.setItem('nrl-sim-labs', JSON.stringify({ visible: true, on: { 'card-week': true }, hintsSeen: [] }));
  });
  const page = await cardWeek.newPage();
  page.setDefaultTimeout(15000);
  try {
    await page.goto(BASE);
    await setupStep(page);
    await page.locator('[data-nrl-card-week]').check();
    await page.locator('[data-nrl-start]').tap();
    await confirmStartingLeague(page);
    await page.locator('[data-expansion-work]').tap();
    await page.locator('.nrl-tutorial-skip').tap();
    await page.locator('[data-screen="club"]').tap();
    await page.locator('[data-card-pick] .nrl-screen-x').tap();
    assert.deepEqual(await page.locator('.nrl-resource-slot:visible').evaluateAll(nodes => nodes.map(node => node.dataset.resource)), ['cash']);
    await settle(page);
    const summary = page.locator('[data-week-summary]');
    await summary.waitFor();
    assert.equal(await summary.locator('[data-summary-close]').count(), 1);
    assert.equal(await page.locator(report).count(), 0);
    console.log('ok Card Week keeps its weekly summary and cash-only strip at 844×390');
  } catch (error) {
    failures++;
    console.error('FAIL Card Week summary', error);
    await page.screenshot({ path: join(out, 'failure-card-week.png') }).catch(() => {});
  } finally { await cardWeek.close(); }
  return failures;
}
