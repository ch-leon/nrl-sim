import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { BASE, IPHONE_UA } from '../common.mjs';

function trialSave() {
  const folder = mkdtempSync(join(tmpdir(), 'nrl-scout-trial-'));
  try {
    const file = join(folder, 'scout.json');
    const staged = spawnSync(process.execPath,
      ['node_modules/vite-node/vite-node.mjs', '--script', 'scripts/e2e-webkit/fixtures/rogueliteScouting.ts', file],
      { encoding: 'utf8' });
    assert.equal(staged.status, 0, staged.stderr);
    return readFileSync(file, 'utf8');
  } finally { rmSync(folder, { recursive: true, force: true }); }
}

export async function checkRogueliteScouting(browser, out) {
  const context = await browser.newContext({
    viewport: { width: 667, height: 375 }, deviceScaleFactor: 2,
    reducedMotion: 'reduce', hasTouch: true, isMobile: true, userAgent: IPHONE_UA,
  });
  const errors = [];
  try {
    await context.addInitScript(save => {
      if (sessionStorage.getItem('e2e-scout-staged')) return;
      sessionStorage.setItem('e2e-scout-staged', '1');
      localStorage.setItem('nrl-sim-labs', JSON.stringify({ visible: true, on: { 'card-week': true }, hintsSeen: [] }));
      localStorage.setItem('nrlsim.iosInstallHintShown', '1');
      localStorage.setItem('nrl-sim-save-slot-1', save);
    }, trialSave());
    const page = await context.newPage();
    page.on('pageerror', error => errors.push(error.message));
    page.setDefaultTimeout(20000);
    await page.goto(BASE + '&labs=1&scoutTrial=1');
    await page.locator('[data-nrl-continue-1]').tap();
    await page.locator('[data-expansion-work]').tap();
    await page.locator('.nrl-tutorial-skip').tap();
    await page.locator('[data-screen="club"]').tap();
    const pick = page.locator('[data-card-pick]');
    await pick.waitFor();
    const read = () => page.evaluate(() => {
      const { cardWeek, money, roguelite } = window.__nrlState();
      return { money, rng: cardWeek.rng, used: !!roguelite.scoutUsed, cards: cardWeek.offers[0].cards };
    });
    const original = await read();
    const index = original.cards.findIndex(card => card.kind === 'player');
    const player = original.cards[index].player;
    await pick.locator(`[data-card-select="${index}"]`).tap();
    const scout = pick.locator('[data-card-scout]');
    await scout.tap();
    const review = pick.locator('[data-scout-review]');
    const copy = await review.textContent();
    assert.ok(copy.includes(player.name));
    assert.match(copy, /\$1,500 from club cash.*Next reroll this week \$3,000.*Keep position.*Keep rarity/s);
    await pick.locator('[data-scout-cancel]').tap();
    assert.deepEqual(await read(), original);
    await scout.tap();
    await pick.locator('[data-scout-filter="position"]').tap();
    const confirm = pick.locator('[data-scout-confirm]');
    for (const [width, height] of [[375, 667], [667, 375]]) {
      await page.setViewportSize({ width, height });
      assert.ok(await review.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
      const box = await confirm.boundingBox();
      assert.ok(box.width >= 44 && box.height >= 44 && box.x >= 0 && box.x + box.width <= width + 1 && box.y + box.height <= height + 1);
      await page.screenshot({ path: join(out, `scout-${width}.png`), animations: 'disabled' });
    }
    await confirm.tap();
    const result = await read();
    assert.equal(result.money, original.money - 1500);
    assert.ok(result.used);
    assert.notEqual(result.rng, original.rng);
    assert.notEqual(result.cards[index].player.id, player.id);
    assert.equal(result.cards[index].player.position, player.position);
    assert.deepEqual(result.cards.filter((_, i) => i !== index), original.cards.filter((_, i) => i !== index));
    assert.equal(await scout.count(), 0);
    assert.equal(await pick.locator('[data-card-keeps]').getAttribute('data-card-keeps'), '2');
    await pick.locator(`[data-card-choice="${index}"]`).tap();
    await page.reload();
    await page.locator('[data-nrl-continue-1]').tap();
    await page.waitForFunction(() => !!window.__nrlState?.()?.roguelite?.scoutUsed);
    assert.deepEqual(await page.evaluate(() => window.__nrlState().cardWeek.hand[0].offered), result.cards[index]);
    assert.deepEqual(errors, []);
    console.log('ok targeted scout trial, cancellation, one saved redraw and keep on phone');
  } finally { await context.close(); }
}
