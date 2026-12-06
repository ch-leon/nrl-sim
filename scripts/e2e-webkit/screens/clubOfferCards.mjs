import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { BASE, OUT_ROOT, closeWeekSummary, confirmStartingLeague, IPHONE_UA, log, openNav, reachProblems, setupStep, squadMenu } from '../common.mjs';

const SIZES = [[390, 844], [375, 667], [844, 390], [667, 375]];
const SCREENS = [
  { name: 'missions', screen: '[data-missions-screen]', action: '[data-mission-send]', dialog: '[data-mission-pick]', cancel: '[data-mission-cancel]' },
  { name: 'outreach', screen: '[data-supporters-screen]', action: '[data-supporters-book]', dialog: '[data-outreach-dialog]', cancel: '[data-outreach-cancel]' },
];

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
    await setupStep(page, 2);
    await page.locator('[data-nrl-clubname]').fill('Card Club');
    await setupStep(page, 3);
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
        const portrait = width < height;
        await page.setViewportSize({ width, height });
        await page.evaluate((portrait) => {
          const insets = portrait ? { t: 36, r: 0, b: 24, l: 0 } : { t: 0, r: 24, b: 8, l: 24 };
          for (const [edge, inset] of Object.entries(insets)) document.documentElement.style.setProperty(`--nrl-safe-${edge}`, `${inset}px`);
        }, portrait);
        if (portrait) {
          await page.locator(`[data-portrait-${name}]`).tap();
        } else if (name === 'missions') {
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
            const toast = document.querySelector('.nrl-toast-lane .nrl-toast');
            if (innerWidth < innerHeight && toast?.getBoundingClientRect().height &&
                button.closest('.nrl-club-offers-bar').getBoundingClientRect().bottom > toast.getBoundingClientRect().top + 1)
              problems.push('an upright toast overlaps the action bar');
            const safeTop = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nrl-safe-t'));
            const safeBottom = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nrl-safe-b'));
            if (sheet.querySelector('.nrl-screen-head').getBoundingClientRect().top < safeTop ||
                button.getBoundingClientRect().bottom > innerHeight - safeBottom) problems.push('controls enter a safe area');
            return problems;
          }, action);
          problems.push(...[...fit, ...layout].map((p) => `${tag}: ${p}`));
          if ((size === 'normal' && (width === 390 || width === 844)) || (size === 'larger' && width === 667))
            await page.screenshot({ path: join(out, `${tag}.png`) });
        }
        if (portrait) {
          await sheet.locator(action).tap();
          await page.locator(dialog).waitFor();
          await page.locator(dialog).locator(cancel).tap();
          await page.locator(dialog).waitFor({ state: 'detached' });
          await sheet.locator('.nrl-screen-x').tap();
          await page.locator('.nrl-rotate').waitFor();
        } else {
          await openNav(page, 'club');
        }
      }
    }
  } catch (error) {
    problems.push(String(error));
  } finally {
    await ctx.close();
  }
  for (const problem of problems) log(`FAIL club offer cards: ${problem}`);
  if (!problems.length) log('ok club offer cards: four phone sizes at Normal, Large and Larger text');
  return problems.length;
}
