// Exercise the on-device controls in an isolated browser. The system tests
// prove a real finals starter earns this record. This test supplies it.
import assert from 'node:assert/strict';
import { checkPhone } from './qa-recruitment-browser.mjs';

const note = 'Started a League final for you in a previous career.';
await checkPhone('recruit-memories', async (page, out) => {
  await page.setViewportSize({ width: 568, height: 320 });
  await page.evaluate(async () => {
    history.replaceState({}, '', '?labs=1&memoryTrial=1');
    await import('/src/ui/fonts.ts');
    const { getState, loadState } = await import('/src/core/state.ts');
    const { ROGUELITE_MEMORY_KEY } = await import('/src/core/storageKeys.ts');
    const { prepareLeagueCareer } = await import('/src/systems/leagueCareerSetup.ts');
    const { previewLeagueEntry, acceptLeagueEntry } = await import('/src/systems/leagueEntry.ts');
    const { plantCard, cardOfferView } = await import('/src/systems/cardWeek.ts');
    const { openCardPick } = await import('/src/ui/cardWeek.ts');
    const { openInPlaySheet } = await import('/src/ui/screens/cards.ts');
    const { closeModal } = await import('/src/ui/dom.ts');
    const base = await prepareLeagueCareer({ clubName: 'Harbour', roguelite: true, seed: 575, startingClub: 'academy' });
    base.roguelite.opening.confirmed = true;
    const preview = previewLeagueEntry(base, base.competitions.world.profile.startingDivisionId);
    const started = acceptLeagueEntry(base, preview.preview);
    const offered = plantCard(started.state, 'specialist:sweeper');
    if (typeof offered === 'string') throw Error(offered);
    const person = offered.cardWeek.offers[0].cards[0].player.catalogueId;
    localStorage.setItem(ROGUELITE_MEMORY_KEY, JSON.stringify([{ player: person, career: 574 }]));
    loadState(offered);
    if (!openCardPick()) throw Error('No pick');
    window.memoryFacts = () => ({
      stored: !!localStorage.getItem(ROGUELITE_MEMORY_KEY),
      shown: !!cardOfferView(getState()).cards[0].recruitMemory,
    });
    window.openHistory = () => { closeModal(); openInPlaySheet(); };
    await document.fonts.ready;
  });
  assert.deepEqual(await page.evaluate(() => window.memoryFacts()), { stored: true, shown: true });
  const face = page.locator('[data-card-id="specialist:sweeper"]');
  await face.tap();
  assert.equal((await face.textContent()).split(note).length, 2);
  await page.screenshot({ path: out + '/card.png' });
  await page.evaluate(() => window.openHistory());
  await page.locator('summary').filter({ hasText: 'History' }).tap();
  const clear = page.locator('[data-clear-recruit-memories]');
  await clear.tap();
  assert.deepEqual(await page.evaluate(() => window.memoryFacts()), { stored: true, shown: true });
  assert.match(await clear.textContent(), /all careers/);
  for (const [width, height] of [[568, 320], [320, 568]]) {
    await page.setViewportSize({ width, height });
    await clear.scrollIntoViewIfNeeded();
    const box = await clear.boundingBox();
    assert.ok(box && box.x >= 0 && box.x + box.width <= width + 1 && box.height >= 44);
    await page.screenshot({ path: out + '/confirm-' + width + '.png' });
  }
  await clear.tap();
  assert.match(await page.locator('[data-memory-status]').textContent(), /cleared on this device/);
  assert.deepEqual(await page.evaluate(() => window.memoryFacts()), { stored: false, shown: false });
  console.log('Verified one specialist note, two-step clearing and a missing local record on phones.');
});
