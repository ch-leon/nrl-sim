import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { BASE, IPHONE_UA, OUT_ROOT, confirmStartingLeague, setupStep } from '../common.mjs';

const pick = '[data-card-pick]';
const layer = '.nrl-card-motion-layer';

async function start(browser, viewport, reducedMotion) {
  const context = await browser.newContext({ viewport, reducedMotion, isMobile: true, hasTouch: true,
    userAgent: IPHONE_UA, deviceScaleFactor: 2 });
  await context.addInitScript(() => {
    localStorage.setItem('nrl-sim-labs', JSON.stringify({ visible: true, on: { 'card-week': true }, hintsSeen: [] }));
    localStorage.setItem('nrlsim.iosInstallHintShown', '1');
  });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  await page.clock.setFixedTime(new Date(573 * 4294967296 + 7));
  await page.goto(BASE);
  await setupStep(page);
  await page.locator('[data-nrl-card-week]').check();
  await page.locator('[data-nrl-start]').tap();
  await confirmStartingLeague(page);
  await page.locator('[data-expansion-work]').tap();
  await page.locator('.nrl-tutorial-skip').tap();
  return { context, page };
}

async function plantDuringDeal(page, cardId) {
  const error = await page.evaluate(id => {
    const error = window.__nrlShowCardWeek(id);
    for (const animation of document.getAnimations()) {
      if (!/^card-(deal|turn|reveal|gold|staff)/.test(animation.id)) continue;
      animation.pause();
      animation.currentTime = 160;
    }
    return error;
  }, cardId);
  assert.equal(error, null);
}

async function checkKeyboardSkip(page) {
  const original = page.viewportSize();
  await page.setViewportSize({ width: 956, height: 600 });
  await plantDuringDeal(page, 'fatigueWipe');
  assert.equal(await page.evaluate(() => document.activeElement?.id), 'nrl-pick-title');
  assert.equal(await page.locator(`${layer}.nrl-card-motion-reveal`).count(), 1);
  const card = page.locator(`${pick} [data-card-id="fatigueWipe"]`);
  assert.equal(await card.evaluate(node => getComputedStyle(node).opacity), '0');
  assert.equal(await page.locator(`${pick} .nrl-pick-scroll`).evaluate(node => node.scrollHeight === node.clientHeight), true);
  const cardFocused = () => card.evaluate(node => document.activeElement === node);
  // Safari can require Option-Tab to include buttons in keyboard navigation.
  for (const key of ['Tab', 'Alt+Tab']) {
    for (let n = 0; n < 10 && !(await cardFocused()); n++) await page.keyboard.press(key);
    if (await cardFocused()) break;
  }
  assert.equal(await cardFocused(), true);
  assert.equal(await card.evaluate(node => getComputedStyle(node).opacity), '1');
  assert.equal(await page.locator(`${layer}.nrl-card-motion-reveal`).count(), 0);
  await page.keyboard.press('Enter');
  assert.equal(await card.getAttribute('aria-pressed'), 'true');
  await page.setViewportSize(original);
}

async function checkScrollSkip(page) {
  await plantDuringDeal(page, 'fatigueWipe');
  const scroll = page.locator(`${pick} .nrl-pick-scroll`);
  await page.locator(`${pick} [data-pick-offer]`).first().focus();
  assert.equal(await scroll.evaluate(node => node.scrollTop === 0 && node.scrollHeight > node.clientHeight), true);
  assert.equal(await page.locator(`${layer}.nrl-card-motion-reveal`).count(), 1);
  await page.keyboard.press('PageDown');
  await page.waitForFunction(selector => document.querySelector(selector)?.scrollTop > 0, `${pick} .nrl-pick-scroll`);
  await page.locator(`${layer}.nrl-card-motion-reveal`).waitFor({ state: 'detached' });
  assert.equal(await page.locator(`${pick} [aria-pressed="true"][data-card-select]`).count(), 0);
}

// Capture the transient animations in the same click dispatch as the game's handler.
export async function tapAndCaptureCardMotion(button, ids, { pause = false } = {}) {
  const target = await button.elementHandle();
  try {
    await target.evaluate((node, { ids, pause }) => {
      node.addEventListener('click', event => {
        const animations = document.getAnimations().filter(animation => ids.includes(animation.id));
        node.cardMotionCapture = {
          trusted: event.isTrusted,
          motions: animations.map(animation => {
            if (pause) {
              animation.pause();
              animation.currentTime = 0;
            }
            return { id: animation.id, frames: animation.effect.getKeyframes(), text: animation.effect.target.textContent };
          }),
        };
      }, { once: true });
    }, { ids, pause });
    await target.tap();
    const capture = await target.evaluate(node => node.cardMotionCapture);
    assert.ok(capture?.trusted, 'The animation capture ran on the trusted tap');
    return capture.motions;
  } finally {
    await target.dispose();
  }
}

async function checkRecoveryReceipt(page) {
  const expected = await page.evaluate(() => {
    const state = window.__nrlState();
    const prop = structuredClone(state.squad.find(player => player.position === 'prop'));
    delete prop.catalogueId;
    prop.deal.salary = 1; // The extra forwards still have to fit under the salary cap.
    const forwards = Array.from({ length: 30 - state.squad.length }, (_, index) => ({
      ...prop, id: `recovery-${index}`, name: `Reserve Prop ${index + 1}`,
    }));
    state.squad.push(...forwards);
    state.cardWeek.weeklyFatigue = Object.fromEntries(forwards.map((player, index) => [player.id, 60 + index]));
    const root = document.documentElement;
    root.style.setProperty('--nrl-safe-t', '12px');
    root.style.setProperty('--nrl-safe-b', '12px');
    return { shown: forwards.reverse().slice(0, 3).map(player => player.name), hidden: forwards.length - 3 };
  });
  await plantDuringDeal(page, 'iceBaths');
  await page.locator(`${pick} [data-card-id="iceBaths"]`).tap();
  const play = page.getByRole('button', { name: 'Play Ice baths now' });
  const motions = await tapAndCaptureCardMotion(play, ['card-fatigue-receipt'], { pause: true });
  assert.deepEqual(motions.map(motion => motion.id), ['card-fatigue-receipt']);
  const receipt = page.locator('.nrl-card-motion-fatigue');
  const bounds = await receipt.boundingBox();
  assert.ok(bounds && bounds.y >= 12 && bounds.y + bounds.height <= page.viewportSize().height - 12);
  const names = receipt.locator('.nrl-card-motion-fatigue-player > span:first-child');
  assert.deepEqual(await names.allTextContents(), expected.shown);
  assert.ok(expected.hidden > 0);
  assert.equal(await receipt.getByText(`+${expected.hidden} more`, { exact: true }).count(), 1);
  assert.equal(await page.evaluate(() => window.__nrlState().cardWeek.weeklyFatigue['recovery-0']), 30);
  // A real tap still hits the current pick's close button under the receipt.
  await page.locator(`${pick} .nrl-screen-x`).tap();
  assert.equal(await page.locator(pick).count(), 0);
  assert.equal(await receipt.count(), 1);
  await receipt.evaluate(node => node.getAnimations().find(animation => animation.id === 'card-fatigue-receipt').play());
  await receipt.waitFor({ state: 'detached' });
}

async function checkTakeAndUpgrade(page) {
  const cashInHand = () => page.evaluate(() =>
    window.__nrlState().cardWeek.hand.filter(card => card.cardId === 'cashInjection').map(card => card.level));
  const ends = name => page.waitForFunction(id => !document.getAnimations().some(animation => animation.id === id), name);
  for (const [action, level, animation, other] of [
    ['Take', 1, 'card-into-hand', 'card-duplicate'],
    ['Upgrade', 2, 'card-duplicate', 'card-into-hand'],
  ]) {
    await plantDuringDeal(page, 'cashInjection');
    await page.locator(`${pick} [data-card-id="cashInjection"]`).tap();
    const choice = page.getByRole('button', { name: `${action} Cash injection` });
    const motions = await tapAndCaptureCardMotion(choice, [animation, other]);
    assert.deepEqual(motions.map(motion => motion.id), [animation]);
    assert.deepEqual(await cashInHand(), [level]);
    await ends(animation);
  }
}

async function pauseMotion(page, name, time = 0) {
  return page.evaluate(({ name, time }) => {
    const animation = document.getAnimations().find(animation => animation.id === name);
    if (!animation) return null;
    animation.pause();
    animation.currentTime = time;
    return { timing: animation.effect.getTiming(), frames: animation.effect.getKeyframes() };
  }, { name, time });
}

export async function runCardMotion(browser) {
  const out = join(OUT_ROOT, 'webkit', 'card-motion');
  mkdirSync(out, { recursive: true });
  for (const [width, height, size, scale, preference] of [
    [667, 375, 'larger', 1.3, 'no-preference'],
    [844, 390, 'large', 1.15, 'reduce'],
  ]) {
    const reduced = preference === 'reduce';
    const { context, page } = await start(browser, { width, height }, preference);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    try {
      const initial = await page.evaluate(({ size, scale, width }) => {
        const root = document.documentElement;
        root.dataset.textSize = size;
        root.style.setProperty('--nrl-text-scale', String(scale));
        root.style.setProperty('--nrl-safe-l', width === 844 ? '47px' : '0px');
        root.style.setProperty('--nrl-safe-r', width === 844 ? '47px' : '0px');
        const state = window.__nrlState();
        const player = state.lineup.starters[0];
        state.cardWeek.weeklyFatigue = { [player]: 72 };
        return { player, hand: state.cardWeek.hand.length };
      }, { size, scale, width });
      if (!reduced) {
        await checkKeyboardSkip(page);
        await checkScrollSkip(page);
      }
      await plantDuringDeal(page, 'fatigueWipe');
      const deal = await pauseMotion(page, 'card-deal', 160);
      assert.ok(deal);
      assert.equal(deal.timing.duration, reduced ? 180 : 320);
      assert.ok(deal.frames.every(frame => 'opacity' in frame));
      assert.equal(deal.frames.some(frame => 'transform' in frame), !reduced);
      assert.equal(await page.locator(pick).evaluate(screen => {
        const scroll = screen.querySelector('.nrl-pick-scroll');
        return scroll.scrollWidth <= scroll.clientWidth + 1;
      }), true);
      if (!reduced) await page.screenshot({ path: join(out, `${width}x${height}-larger-deal.png`) });

      const card = page.locator(`${pick} [data-card-id="fatigueWipe"]`);
      await card.tap();
      assert.equal(await card.getAttribute('aria-pressed'), 'true');
      assert.equal(await page.locator(`${layer}.nrl-card-motion-reveal`).count(), 0);
      assert.equal(await card.evaluate(node => getComputedStyle(node).opacity), '1');
      await page.getByRole('button', { name: 'Play Fatigue wipe now' }).tap();

      const play = page.locator('[data-card-confirm]');
      const refused = page.locator('[data-card-target-refused]').first();
      await refused.scrollIntoViewIfNeeded();
      const refusedBox = await refused.boundingBox();
      assert.ok(refusedBox);
      await page.touchscreen.tap(refusedBox.x + refusedBox.width / 2, refusedBox.y + refusedBox.height / 2);
      assert.match(await page.locator('.nrl-card-review-message').textContent(), /Choose a squad player carrying fatigue/);
      assert.ok(await play.isDisabled());
      assert.equal(await page.evaluate(id => window.__nrlState().cardWeek.weeklyFatigue[id], initial.player), 72);

      const target = page.locator(`[data-card-target="${initial.player}"]`);
      await target.tap();
      const selected = await target.boundingBox();
      assert.ok(selected?.height >= 44);
      assert.ok(await play.isEnabled());
      if (!reduced) await page.screenshot({ path: join(out, `${width}x${height}-larger-target.png`) });
      const [motion] = await tapAndCaptureCardMotion(play, ['card-onto-player']);
      assert.ok(motion);
      assert.equal(motion.frames.some(frame => 'transform' in frame), !reduced);
      assert.deepEqual(await page.evaluate(() => Object.values(window.__nrlState().cardWeek.weeklyFatigue).filter(Boolean)), []);
      assert.equal(await play.count(), 0);
      assert.equal(await page.evaluate(() => window.__nrlState().cardWeek.hand.length), initial.hand);
      if (!reduced) {
        await checkRecoveryReceipt(page);
        await checkTakeAndUpgrade(page);
      }
      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
  }
  console.log('ok Card Week motion skips on touch, scroll and keyboard, takes and upgrades cards, and fits recovery at Larger');
  return 0;
}
