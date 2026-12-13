import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { BASE, OUT_ROOT, closeWeekSummary, confirmStartingLeague, IPHONE_UA, log, openNav, reachProblems, setupStep, squadMenu } from '../common.mjs';

// Landscape phones only: upright phones stay on the rotate screen (#690), so the catalogues open from the nav.
const SIZES = [[844, 390], [667, 375]];
const SCREENS = [
  { name: 'missions', screen: '[data-missions-screen]', action: '[data-mission-send]', dialog: '[data-mission-pick]', cancel: '[data-mission-cancel]' },
  { name: 'outreach', screen: '[data-supporters-screen]', action: '[data-supporters-book]', dialog: '[data-outreach-dialog]', cancel: '[data-outreach-cancel]' },
];

async function touchCenter(page, target, label) {
  const box = await target.boundingBox();
  if (!box) throw new Error(`no box for ${label}`);
  await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
}

async function trackTrustedDismissal(notice, key) {
  await notice.evaluate((element, key) => {
    element.addEventListener('click', (event) => {
      window.__nrlToastTapReceipts[key] = event.isTrusted && !element.isConnected;
    }, { once: true });
  }, key);
}

async function assertTrustedDismissal(page, key, tag) {
  const dismissed = await page.evaluate((key) => window.__nrlToastTapReceipts?.[key], key);
  if (dismissed !== true) throw new Error(`${tag}: ${key} notice did not close on a trusted tap`);
}

export async function runClubOfferCards(browser) {
  const out = join(OUT_ROOT, 'webkit', 'club-offer-cards');
  mkdirSync(out, { recursive: true });
  const ctx = await browser.newContext({
    viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true, userAgent: IPHONE_UA,
    reducedMotion: 'reduce', serviceWorkers: 'block',
  });
  await ctx.addInitScript(closeWeekSummary);
  const page = await ctx.newPage();
  const problems = [];
  page.on('pageerror', (error) => problems.push(error.message));
  try {
    await page.goto(BASE);
    await setupStep(page, 1);
    await page.locator('[data-nrl-clubname]').fill('Card Club');
    await setupStep(page, 2);
    await page.locator('[data-nrl-start]').tap();
    await confirmStartingLeague(page);
    await page.locator('[data-expansion-work]').tap();
    await page.locator('.nrl-tutorial-skip').tap();
    await page.evaluate(() => {
      const s = window.__nrlState();
      const now = s.competitions.calendar.elapsedIntervals;
      s.week = 5;
      s.clubLoop.smarts = 10;
      s.clubLoop.snags = 80;
      s.clubLoop.missions.offers = [
        { missionId: 'roundabout', offeredAt: now, lapsesAfter: now + 2, why: 'random' },
        { missionId: 'bushBus', offeredAt: now, lapsesAfter: now, why: 'random' },
      ];
    });

    for (const { name, screen, action, dialog, cancel } of SCREENS) {
      for (const [width, height] of SIZES) {
        await page.setViewportSize({ width, height });
        await page.evaluate(() => {
          for (const [edge, inset] of Object.entries({ t: 0, r: 24, b: 8, l: 24 })) document.documentElement.style.setProperty(`--nrl-safe-${edge}`, `${inset}px`);
        });
        if (name === 'missions') {
          await openNav(page, 'squad');
          await squadMenu(page, '[data-squad-missions]');
        } else {
          await openNav(page, 'supporters');
        }
        const sheet = page.locator(screen);
        await sheet.waitFor();
        if (name === 'outreach') await sheet.locator('[data-outreach-day="chaosHour"]').tap();
        for (const [size, scale] of [['normal', '1'], ['large', '1.15'], ['larger', '1.3']]) {
          await page.evaluate(([size, scale]) => {
            const root = document.documentElement;
            root.setAttribute('data-text-size', size);
            root.style.setProperty('--nrl-text-scale', scale);
          }, [size, scale]);
          const tag = `${name}-${width}x${height}-${size}`;
          await page.evaluate(() => document.fonts.ready);
          const fit = await reachProblems(page, screen, [`${screen} ${action}`]);
          const layout = await page.locator(screen).evaluate((sheet, action) => {
            const problems = [];
            const grid = sheet.querySelector('.nrl-club-offers-grid');
            if ([sheet, grid, grid.parentElement].some((n) => n.scrollWidth > n.clientWidth + 1)) problems.push('horizontal overflow');
            const away = sheet.querySelector('[data-missions-away]');
            if (away && innerWidth < 600 && away.getBoundingClientRect().top < grid.getBoundingClientRect().bottom - 1)
              problems.push('Away now overlaps the mission offers');
            const button = sheet.querySelector(action);
            if (button.getBoundingClientRect().height < 44) problems.push('action is under 44px');
            const dock = document.querySelector('.nrl-dock');
            if (dock && getComputedStyle(dock).visibility !== 'hidden' && button.getBoundingClientRect().bottom > dock.getBoundingClientRect().top + 1) problems.push('action overlaps the dock');
            const safeTop = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nrl-safe-t'));
            const safeBottom = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nrl-safe-b'));
            if (sheet.querySelector('.nrl-screen-head').getBoundingClientRect().top < safeTop ||
                button.getBoundingClientRect().bottom > innerHeight - safeBottom) problems.push('controls enter a safe area');
            return problems;
          }, action);
          problems.push(...[...fit, ...layout].map((p) => `${tag}: ${p}`));
          if ((size === 'normal' && width === 844) || (size === 'larger' && width === 667))
            await page.screenshot({ path: join(out, `${tag}.png`) });

          // A busy run can leave ordinary notices queued over the bottom action bar.
          // Keep them visible while trying the real control, then clear them by tapping.
          await page.waitForFunction(() => !document.querySelector('.nrl-toast-lane')?.children.length, null, { timeout: 8000 });
          await page.evaluate(() => { window.__nrlToastTapReceipts = {}; });
          await page.evaluate(() => {
            window.__nrlNotify({ text: 'Lineup: Rafe Haumate fills in at fullback for the injured Ollie Whakarua.', kind: 'info' });
            window.__nrlNotify({ text: 'New kit note', kind: 'info' });
          });
          const toast = page.locator('.nrl-toast-lane > .nrl-toast').filter({ hasText: 'Lineup: Rafe Haumate fills in at fullback for the injured Ollie Whakarua.' });
          const more = toast.locator('.nrl-toast-more');
          const queuedToast = page.locator('.nrl-toast-lane > .nrl-toast').filter({ hasText: 'New kit note' });
          await toast.waitFor({ state: 'visible', timeout: 5000 });
          await more.waitFor({ state: 'visible', timeout: 5000 });
          if ((await more.textContent()).trim() !== '+1' || await queuedToast.count() !== 1)
            throw new Error(`${tag}: expected the lineup notice with one queued kit notice`);
          await trackTrustedDismissal(toast, 'lineup');
          await trackTrustedDismissal(queuedToast, 'kit');
          const actionBox = await sheet.locator(action).boundingBox();
          if (!actionBox) throw new Error(`${tag}: no box for ${action} with queued notices`);
          const hit = await page.evaluate(({ x, y }) => {
            const hit = document.elementFromPoint(x, y);
            const action = document.elementFromPoint(x, y)?.closest('[data-supporters-book], [data-mission-send]');
            return { cls: hit?.className?.baseVal ?? hit?.className, action: !!action, toast: !!hit?.closest('.nrl-toast') };
          }, { x: actionBox.x + actionBox.width / 2, y: actionBox.y + actionBox.height / 2 });
          if (!hit.action || hit.toast) throw new Error(`${tag}: action hit ${JSON.stringify(hit)}`);
          await page.touchscreen.tap(actionBox.x + actionBox.width / 2, actionBox.y + actionBox.height / 2);
          const preview = page.locator(dialog);
          await preview.waitFor({ state: 'visible', timeout: 5000 });
          await toast.waitFor({ state: 'visible', timeout: 5000 });
          await more.waitFor({ state: 'visible', timeout: 5000 });
          if ((await more.textContent()).trim() !== '+1' || await queuedToast.count() !== 1)
            throw new Error(`${tag}: queued notices did not remain through the preview`);
          await preview.locator(cancel).tap();
          await preview.waitFor({ state: 'detached' });
          await touchCenter(page, toast, 'lineup notice');
          await assertTrustedDismissal(page, 'lineup', tag);
          await queuedToast.waitFor({ state: 'visible', timeout: 3000 });
          await touchCenter(page, queuedToast, 'kit notice');
          await assertTrustedDismissal(page, 'kit', tag);
          if (await page.locator('.nrl-toast-lane > .nrl-toast').count()) throw new Error(`${tag}: queued notice lane is not empty after two taps`);
          const toastSpace = await page.evaluate(() => ({
            lift: document.documentElement.style.getPropertyValue('--nrl-toast-lift'),
            reserve: document.querySelectorAll('.nrl-toast-reserve').length,
          }));
          if (toastSpace.lift || toastSpace.reserve) throw new Error(`${tag}: toast space remains (${toastSpace.lift || toastSpace.reserve})`);
        }
        await sheet.locator(action).tap();
        await page.locator(dialog).waitFor();
        await page.locator(dialog).locator(cancel).tap();
        await page.locator(dialog).waitFor({ state: 'detached' });
        await openNav(page, 'club');
      }
    }
  } catch (error) {
    problems.push(String(error));
  } finally {
    await ctx.close();
  }
  for (const problem of problems) log(`FAIL club offer cards: ${problem}`);
  if (!problems.length) log('ok club offer cards: two landscape phone sizes at Normal, Large and Larger text');
  return problems.length;
}
