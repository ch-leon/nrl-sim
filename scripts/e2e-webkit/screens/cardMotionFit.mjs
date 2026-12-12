import assert from 'node:assert/strict';
import { join } from 'node:path';
import { advanceOnce } from '../common.mjs';

export async function tapAndPauseCardMotion(button, id, progress = 0) {
  const target = await button.elementHandle();
  try {
    await target.evaluate((node, { id, progress }) => {
      node.addEventListener('click', event => {
        const animation = document.getAnimations().find(animation => animation.id === id);
        if (!animation) return;
        animation.pause();
        const { delay, duration } = animation.effect.getTiming();
        animation.currentTime = delay + duration * progress;
        node.cardMotionCapture = { trusted: event.isTrusted, frames: animation.effect.getKeyframes() };
      }, { once: true });
    }, { id, progress });
    await target.tap();
    const capture = await target.evaluate(node => node.cardMotionCapture);
    assert.ok(capture?.trusted, `${id} starts on a trusted tap`);
    return capture.frames;
  } finally {
    await target.dispose();
  }
}

export async function checkCardMotionFit(page, out) {
  async function capture(locator, name) {
    const box = await locator.boundingBox();
    assert.ok(box && box.x >= 0 && box.y >= 0 && box.x + box.width <= 668 && box.y + box.height <= 376,
      `${name} at 667×375: ${JSON.stringify(box)}`);
    assert.ok(await locator.evaluate(node => node.scrollWidth <= node.clientWidth + 1));
    await page.screenshot({ path: join(out, `667x375-larger-${name}.png`) });
  }

  // Finish the paused Fatigue wipe before capturing the next play.
  await page.evaluate(() => document.getAnimations().find(a => a.id === 'card-onto-player')?.finish());
  assert.equal(await page.evaluate(() => window.__nrlShowCardWeek('booster:speed')), null);
  await page.locator('[data-card-id="booster:speed"]').tap();
  await page.getByRole('button', { name: 'Play Speed booster now' }).tap();
  const target = page.locator('[data-card-target]').first();
  const effect = await target.locator('.nrl-card-target-level').textContent();
  await target.tap();
  await tapAndPauseCardMotion(page.locator('[data-card-confirm]'), 'card-effect-tag', .5);
  const tag = page.locator('.nrl-card-motion-stamp').filter({ hasText: effect });
  assert.equal(await tag.textContent(), effect);
  await capture(tag, 'review-booster');
  await page.evaluate(() => document.getAnimations().find(a => a.id === 'card-effect-tag').finish());
  const close = page.locator('[data-card-pick] .nrl-screen-x');
  if (await close.count()) await close.tap();

  const squad = await page.evaluate(() => {
    const state = window.__nrlState();
    // Fill the Australian squad to capacity, with a long forwards lane.
    const prop = structuredClone(state.squad.find(p => p.position === 'prop'));
    delete prop.catalogueId;
    prop.deal.salary = 1; // Synthetic reserves must fit under the opening salary cap.
    while (state.squad.length < 30) {
      const index = state.squad.length;
      state.squad.push({ ...structuredClone(prop), id: `reserve-${index}`, name: `Reserve ${index}` });
    }
    const squad = state.squad.map(({ id, name, position }, index) => ({ id, name, position, fatigue: 60 + index }));
    state.cardWeek.weeklyFatigue = Object.fromEntries(squad.map(p => [p.id, p.fatigue]));
    const root = document.documentElement;
    root.style.setProperty('--nrl-safe-t', '12px');
    root.style.setProperty('--nrl-safe-b', '12px');
    return squad;
  });
  assert.equal(squad.length, 30);
  const panel = page.locator('.nrl-card-motion-fatigue');
  async function readReceipt(title, recovered) {
    assert.equal(await panel.locator('strong').textContent(), title);
    assert.deepEqual(await page.evaluate(() => window.__nrlState().cardWeek.weeklyFatigue),
      Object.fromEntries(squad.map(player => [player.id, player.fatigue - recovered])));
    const lanes = await panel.locator('.nrl-card-motion-fatigue-lane').evaluateAll(nodes => nodes.map(lane => ({
      players: [...lane.querySelectorAll('.nrl-card-motion-fatigue-player')].map(row => [row.children[0].textContent, row.children[1].textContent]),
      overflow: lane.querySelector(':scope > span')?.textContent ?? null,
    })));
    const box = await panel.boundingBox();
    console.log(`${title} at 667×375 Larger: ${JSON.stringify({ box, laneCounts: lanes.map(lane => lane.players.length),
      overflow: lanes.map(lane => lane.overflow) })}`);
    return { lanes, box };
  }

  assert.equal(await page.evaluate(() => window.__nrlShowCardWeek('iceBaths')), null);
  await page.locator('[data-card-pick] [data-card-id="iceBaths"]').tap();
  await tapAndPauseCardMotion(page.getByRole('button', { name: 'Play Ice baths now' }), 'card-fatigue-receipt');
  const ice = await readReceipt('Ice baths', 30);
  if (await close.count()) await close.tap();
  assert.equal(await close.count(), 0);
  assert.equal(await panel.count(), 1, 'The recovery receipt leaves the underlying close button tappable');
  await page.screenshot({ path: join(out, '667x375-larger-ice-baths.png') });
  await panel.evaluate(node => node.getAnimations().find(a => a.id === 'card-fatigue-receipt').finish());
  await panel.waitFor({ state: 'detached' });

  await page.evaluate(() => {
    const observer = new MutationObserver(() => {
      const receipt = document.getAnimations().find(a => a.id === 'card-fatigue-receipt');
      if (receipt) {
        receipt.pause();
        receipt.currentTime = 0;
        observer.disconnect();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  });
  await advanceOnce(page);
  const weekly = await readReceipt('Weekly recovery', 50);
  for (const [title, { lanes, box }, recovered] of [['Ice baths', ice, 30], ['Weekly recovery', weekly, 50]]) {
    const expected = [['prop', 'hooker', 'second-row', 'lock'], ['five-eighth', 'halfback'], ['winger', 'centre'], ['fullback']]
      .map(positions => squad.filter(p => positions.includes(p.position)).reverse()).filter(players => players.length)
      .map(players => ({ players: players.slice(0, 3).map(p => [p.name, String(p.fatigue - recovered)]),
        overflow: players.length > 3 ? `+${players.length - 3} more` : null }));
    assert.ok(box && box.x >= 0 && box.y >= 12 && box.x + box.width <= 667 && box.y + box.height <= 363,
      `${title} receipt fits inside the 667×375 viewport and safe areas`);
    assert.deepEqual(lanes, expected, `${title} lists the three most tired players per lane and counts the rest`);
  }
  await capture(panel, 'weekly-recovery');
}
