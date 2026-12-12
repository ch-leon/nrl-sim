// After qa-silver-city.ts and qa-winger-fixture.ts, run with CHROMIUM_PATH.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkPhone } from './qa-recruitment-browser.mjs';

await checkPhone('recruitment-reports', async (page, out) => {
  const bytes = name => readFileSync(out + '/' + name + '.json', 'utf8');
  await page.setViewportSize({ width: 375, height: 667 });
  await page.evaluate(async () => {
    await import('/src/ui/fonts.ts');
    const { bus } = await import('/src/core/events.ts');
    const { getState, loadState, setState } = await import('/src/core/state.ts');
    const { acquireSlotWriterSession, withSlotWriter } = await import('/src/core/storage/writerSession.ts');
    const { installImportedSaveForPlayer, setActiveSlot, loadCareer } = await import('/src/core/save.ts');
    const { openCardPick } = await import('/src/ui/cardWeek.ts');
    const { closeModal } = await import('/src/ui/dom.ts');
    const { initMatchReport } = await import('/src/ui/screens/matchReport.ts');
    const { MATCH_ACTIVE_CLASS } = await import('/src/ui/screens/matchOverlay.ts');
    initMatchReport();
    window.importTestSave = async (text, slot) => {
      const lock = await withSlotWriter(slot, null, owns => installImportedSaveForPlayer(text, slot, owns));
      if (!lock.value) throw Error('No write lock for Local slot');
      if (!lock.value.ok || lock.value.repairs.length) throw Error(lock.value.message ?? 'Save repaired');
    };
    window.viewPick = async slot => {
      closeModal();
      if (await acquireSlotWriterSession(slot, null) !== 'acquired') throw Error('No slot lease');
      setActiveSlot(slot);
      const result = loadCareer();
      if (result.status !== 'ok') throw Error('Local slot must load');
      loadState(result.state);
      if (!openCardPick()) throw Error('Missing ordinary offer');
    };
    window.signed = () => {
      const live = getState();
      const saved = loadCareer();
      const checked = state => state.money === 35_300 && !state.cardWeek.offers.length
        && state.squad.find(p => p.id === state.lineup.starters[5])?.name === 'Dane Fenceline';
      return checked(live) && saved.status === 'ok' && checked(saved.state);
    };
    window.viewResult = async ({ kickoff, state, result }, active) => {
      closeModal();
      document.body.classList.toggle(MATCH_ACTIVE_CLASS, active);
      document.querySelector('.nrl-mo-ft')?.remove();
      history.replaceState({}, '', '?derbyTrial=recap');
      loadState(kickoff.state);
      const { fixture, home, away } = kickoff;
      bus.emit('match:started', { fixture, home, away });
      setState(state);
      bus.emit('match:committed', { fixture, result });
      await document.fonts.ready;
    };
  });
  for (const [slot, label] of [[1, 'A'], [2, 'B']]) {
    await page.evaluate(([text, slot]) => window.importTestSave(text, slot), [bytes('Local-' + label), slot]);
  }
  for (const [slot, confirm] of [[1, false], [2, true], [1, true]]) {
    await page.evaluate(slot => window.viewPick(slot), slot);
    assert.equal(await page.locator('[data-card-keeps]').getAttribute('data-card-keeps'), '1');
    const half = page.locator('[data-card-id="halfbackSigning"]');
    const lock = page.locator('[data-card-id="rare-signing:lock"]');
    assert.match(await lock.textContent(), /Flynn Tryhorn/);
    await half.tap();
    assert.match(await half.textContent(), /Dane Fenceline/);
    assert.equal((await half.textContent()).includes('Nash Binnington (Finisher)'), slot === 1);
    const play = page.locator('[data-card-play-now]');
    assert.equal(await play.isEnabled(), true);
    await play.tap();
    await page.locator('[data-card-confirm]').waitFor();
    await page.screenshot({ path: out + '/offer-' + slot + '.png' });
    if (confirm) {
      await page.locator('[data-card-confirm]').tap();
      assert.equal(await page.evaluate(() => window.signed()), true);
    } else await page.getByRole('button', { name: 'Cancel', exact: true }).tap();
  }
  for (const [name, active] of [['derby-thin', true], ['derby-ready', false], ['winger-A', true], ['winger-B', true]]) {
    const record = JSON.parse(bytes(name));
    await page.evaluate(([record, active]) => window.viewResult(record, active), [record, active]);
    if (active) await page.locator('[data-report]').tap();
    let target;
    if (name.startsWith('derby')) {
      target = page.locator('[data-derby-recap]');
      assert.equal(await target.textContent(), record.recap);
    } else {
      assert.equal(await page.locator('[data-derby-recap]').count(), 0);
      const plays = page.locator('details').filter({ hasText: 'Card Week plays' });
      await plays.locator('summary').tap();
      const lines = plays.locator('.nrl-report-change');
      const actual = record.result.events.filter(e => e.cardWeekPlay?.play === 'cut-out-winger');
      const first = actual[0].cardWeekPlay;
      target = lines.first();
      assert.ok((await target.textContent()).endsWith(record.recap));
      assert.equal(first.passer.key, record.kickoff.home.roster[first.passer.slot].id);
      assert.equal(first.receiver.key, record.kickoff.home.roster[first.receiver.slot].id);
      assert.ok(record.recap.includes(first.passer.name) && record.recap.includes(first.receiver.name));
      assert.ok(record.recap.includes(first.metres + ' m'));
      for (const event of actual) {
        const play = event.cardWeekPlay;
        if (play.outcome === 'intercept') assert.ok((await plays.textContent()).includes(play.receiver.name + ' intercepts'));
        if (play.outcome === 'breakdown') assert.ok((await plays.textContent()).includes(play.passer.name + ' cannot complete'));
      }
    }
    for (const [width, height, larger] of [[375, 667], [667, 375], [320, 568, true], [568, 320, true]]) {
      await page.setViewportSize({ width, height });
      await page.evaluate(large => {
        document.documentElement.dataset.textSize = large ? 'larger' : 'normal';
        document.documentElement.style.setProperty('--nrl-text-scale', large ? '1.3' : '1');
      }, !!larger);
      const fits = await page.locator('.nrl-rp-head').evaluate(header => {
        const column = header.parentElement.getBoundingClientRect();
        const pill = header.querySelector('.nrl-rp-tag');
        const bounds = pill.getBoundingClientRect();
        return header.scrollWidth <= header.clientWidth + 1 && bounds.right <= column.right + 1
          && bounds.left >= column.left - 1 && pill.scrollWidth <= pill.clientWidth + 1;
      });
      assert.ok(fits, name + ' ' + width + ' result and round must fit');
      await target.evaluate(node => node.scrollIntoView({ block: 'center' }));
      const visible = await target.evaluate(node => {
        const scroll = node.closest('.nrl-rp-scroll');
        const pane = scroll.getBoundingClientRect();
        const box = node.getBoundingClientRect();
        const exit = document.querySelector('.nrl-rp-back').getBoundingClientRect();
        return exit.height >= 44 && exit.bottom <= innerHeight && exit.top >= pane.bottom - 1
          && box.top >= pane.top - 1 && box.bottom <= pane.bottom + 1
          && box.left >= 0 && box.right <= innerWidth && node.scrollWidth <= node.clientWidth + 1;
      });
      assert.equal(visible, true, name + ' ' + width + ' report line must fit');
      await page.screenshot({ path: out + '/' + name + '-' + width + '.png' });
    }
    await page.evaluate(() => {
      document.documentElement.removeAttribute('data-text-size');
      document.documentElement.style.removeProperty('--nrl-text-scale');
    });
    console.log('Verified', name, record.recap);
  }
  // Keep the trial query and Card Week, switch away from the Roguelite career.
  const control = JSON.parse(bytes('derby-ready'));
  delete control.state.roguelite;
  delete control.kickoff.state.roguelite;
  await page.evaluate(record => window.viewResult(record, false), control);
  assert.equal(await page.locator('.nrl-rp-head').count(), 1);
  assert.equal(await page.locator('[data-roguelite-report], [data-derby-recap]').count(), 0);
});
