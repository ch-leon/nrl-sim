import assert from 'node:assert/strict';
import { checkRogueliteSpecialists } from './rogueliteSpecialists.mjs';
import { checkRogueliteScouting } from './rogueliteScouting.mjs';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { BASE, IPHONE_UA, OUT_ROOT, setupStep } from '../common.mjs';

export async function skipOpeningReveal(page) {
  await page.locator('[data-roguelite-opening]').getByRole('button', { name: 'Skip', exact: true }).tap();
}

export async function showOpeningLibrary(page) {
  await page.locator('[data-opening-library]').tap();
}

export async function runRogueliteOpening(browser) {
  const out = join(OUT_ROOT, 'webkit', 'roguelite-opening');
  mkdirSync(out, { recursive: true });
  await checkRogueliteSpecialists(browser, out);
  await checkRogueliteScouting(browser, out);
  const context = await browser.newContext({
    viewport: { width: 844, height: 390 }, deviceScaleFactor: 2,
    reducedMotion: 'reduce', hasTouch: true, isMobile: true, userAgent: IPHONE_UA,
  });
  await context.addInitScript(() => {
    localStorage.setItem('nrl-sim-labs', JSON.stringify({ visible: true, on: { 'card-week': true }, hintsSeen: [] }));
    localStorage.setItem('nrlsim.iosInstallHintShown', '1');
    for (const id of ['finnMarlow', 'assistantCoach', 'analyst', 'welfareManager', 'directAttackCoach', 'cashInjection',
      'playmaker', 'finisher', 'lastLine', 'wreckingBall', 'capBoost', 'training:strength', 'training:stamina']) {
      localStorage.setItem('nrl-sim-roguelite-card:' + id, '1');
    }
  });
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  const opening = page.locator('[data-roguelite-opening]');
  const packRows = opening.locator('[data-opening-pack-card]');
  const next = opening.locator('[data-opening-reveal-next]');
  const pick = opening.locator('[data-opening-library-card]');
  const confirm = opening.locator('[data-opening-confirm]');
  const back = opening.getByRole('button', { name: 'Back', exact: true });
  const readPack = () => packRows.evaluateAll(rows => rows.map(row => row.dataset.openingPackCard));
  const shot = name => page.screenshot({ path: join(out, name + '.png'), animations: 'disabled' });

  async function checkLayout() {
    const problems = await opening.evaluate(screen => {
      const pane = screen.querySelector('.nrl-opening-scroll');
      const rect = screen.getBoundingClientRect();
      const errors = [];
      if (pane.scrollWidth > pane.clientWidth || screen.scrollWidth > screen.clientWidth) errors.push('horizontal overflow');
      const minHeight = screen.dataset.openingStep === 'library' ? 86 : 44;
      if (pane.clientHeight < minHeight) errors.push('no room to scroll');
      if (screen.querySelector('.nrl-screen-x')) errors.push('opening can be closed');
      for (const control of screen.querySelectorAll('button')) {
        const box = control.getBoundingClientRect();
        if (box.width < 44 || box.height < 44) errors.push('small target: ' + control.textContent);
        if (!pane.contains(control) && (box.left < rect.left || box.right > rect.right || box.bottom > rect.bottom)) {
          errors.push('clipped control: ' + control.textContent);
        }
      }
      return errors;
    });
    assert.deepEqual(problems, []);
  }

  try {
    await page.goto(BASE);
    await setupStep(page);
    await page.locator('[data-nrl-roguelite]').check();
    await page.locator('[data-nrl-mick-preset]').selectOption('ready');
    await page.locator('[data-nrl-start]').tap();
    await opening.waitFor();
    const savedPack = await page.evaluate(() => window.__nrlState().roguelite.opening.pack.map(card => card.cardId));
    await page.keyboard.press('Escape');
    assert.equal(await opening.isVisible(), true);
    await opening.getByRole('button', { name: 'Turn the first card' }).tap();
    assert.equal(await opening.locator('.nrl-opening-count').textContent(), '1 of 8');
    assert.equal(await opening.locator('.nrl-opening-minis .nrl-cardpart-back').count(), 7);
    await shot('landscape-reveal');
    // Two quick presses turn two cards, never the whole pack: a press mid-turn only finishes that turn.
    await next.tap();
    await next.tap();
    assert.equal(await opening.locator('.nrl-opening-count').textContent(), '3 of 8');
    await opening.locator('.nrl-opening-stage').tap();
    assert.equal(await opening.locator('.nrl-opening-count').textContent(), '3 of 8');
    await opening.getByRole('button', { name: 'Reveal all' }).tap();
    assert.equal(await opening.locator('.nrl-opening-minis .nrl-cardpart-back').count(), 0);
    const revealed = await opening.locator('.nrl-opening-minis .nrl-cardpart').evaluateAll(cards => cards.map(card => card.getAttribute('aria-label')));
    await next.tap();
    assert.deepEqual(await readPack(), savedPack);
    assert.deepEqual(await packRows.locator('.nrl-cardpart').evaluateAll(cards => cards.map(card => card.getAttribute('aria-label'))), revealed);
    assert.equal(await packRows.locator('[data-price-form="long"]').count(), savedPack.length);
    await shot('landscape-pack');
    await back.tap();
    await skipOpeningReveal(page);
    assert.deepEqual(await readPack(), savedPack);
    await showOpeningLibrary(page);

    const finn = opening.locator('[data-opening-library-select="finnMarlow"]');
    assert.equal(await finn.getAttribute('aria-disabled'), 'true');
    await finn.focus();
    await page.keyboard.press('Enter');
    assert.equal(await pick.isDisabled(), true);
    assert.match(await opening.locator('footer').textContent(), /Finn Marlow is already in your squad/);
    const eligible = opening.locator('[data-opening-library-select]:not([aria-disabled])');
    const choices = await eligible.evaluateAll(cards => cards.slice(0, 4).map(card => card.dataset.openingLibrarySelect));
    assert.equal(choices.length, 4);
    const choose = id => opening.locator(`[data-opening-library-select="${id}"]`);
    for (const id of choices.slice(0, 3)) {
      await choose(id).tap();
      await pick.tap();
    }
    assert.match(await opening.locator('.nrl-opening-picks').textContent(), /3 of 3 picked/);
    await choose(choices[3]).focus();
    await page.keyboard.press('Enter');
    assert.equal(await pick.isDisabled(), true);
    assert.match(await opening.locator('footer').textContent(), /Remove a pick to bring a different card/);
    await choose(choices[0]).tap();
    assert.equal(await pick.textContent(), 'Remove pick');
    await pick.tap();
    assert.match(await opening.locator('.nrl-opening-picks').textContent(), /2 of 3 picked/);

    for (const [width, height] of [[390, 844], [375, 667], [844, 390], [667, 375]]) {
      await page.setViewportSize({ width, height });
      await page.addStyleTag({ content: width > height
        ? ':root { --nrl-safe-t: 0px; --nrl-safe-l: 44px; --nrl-safe-r: 44px; --nrl-safe-b: 21px; }'
        : ':root { --nrl-safe-t: 47px; --nrl-safe-l: 0px; --nrl-safe-r: 0px; --nrl-safe-b: 34px; }' });
      for (const [size, scale] of [['normal', 1], ['large', 1.15], ['larger', 1.3]]) {
        await page.evaluate(({ size, scale }) => {
          document.documentElement.dataset.textSize = size;
          document.documentElement.style.setProperty('--nrl-text-scale', String(scale));
        }, { size, scale });
        await checkLayout();
        if (width === 390 && size === 'normal') await shot('portrait-library');
        if (width === 667 && size === 'larger') await shot('larger-library');
        await back.tap();
        await checkLayout();
        await back.tap();
        await checkLayout();
        await skipOpeningReveal(page);
        await showOpeningLibrary(page);
      }
    }
    await confirm.tap();
    await opening.waitFor({ state: 'detached' });
    assert.deepEqual(await page.evaluate(() => window.__nrlState().roguelite.opening.remaining),
      [...savedPack, ...choices.slice(1, 3)]);
    console.log('ok Card Week opening reveal, pack, library and phone layouts');
    return 0;
  } finally {
    await context.close();
  }
}
