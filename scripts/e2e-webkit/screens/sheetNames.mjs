import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { BASE, IPHONE_UA, OUT_ROOT, confirmStartingLeague, holdDate, log, openNav, setupStep, toGrounds } from '../common.mjs';

/**
 * Phones on their side, by the room the rail and the notch leave the sheet: an iPhone 17e, an 18 Pro Max,
 * an SE and a small Android. The notched two are wider than the SE but had less room for a name, because
 * the layouts went by the screen's width.
 */
const RUNS = [
  { w: 844, h: 390, side: 47, foot: 21 },
  { w: 956, h: 440, side: 62, foot: 20 },
  { w: 667, h: 375, side: 0, foot: 0 },
  { w: 640, h: 360, side: 0, foot: 0 },
];
const SCALE = { normal: 1, larger: 1.3 };
const CLUB = 'Wollongong Thunderbirds';

/** What is cut on the open sheet: names, stars, column heads, header buttons, the club name's box. */
function cutProblems(screen) {
  const sheet = document.querySelector('.nrl-screen-region');
  const shown = (sel) => [...sheet.querySelectorAll(sel)].filter((e) => e.getClientRects().length);
  const box = (e) => e.getBoundingClientRect();
  const ink = (e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); };
  const out = [];
  const whole = (sel, least) => {
    const names = shown(sel);
    if (names.length < least) out.push(`${names.length} of ${sel}, want at least ${least}`);
    for (const e of names) if (e.scrollWidth > e.clientWidth + 1) out.push(`"${e.textContent}" is cut (${e.clientWidth} of ${e.scrollWidth}px)`);
  };
  const within = (sel, frame) => {
    for (const e of shown(sel)) {
      const r = box(e), f = box(e.closest(frame));
      if (r.left < f.left - 1 || r.right > f.right + 1) out.push(`"${e.textContent.trim() || e.getAttribute('aria-label')}" runs out of its ${frame}`);
    }
  };
  within('.nrl-screen-head button', '.nrl-screen-head');
  if (screen === 'lineup') {
    whole('.nrl-lineup-field .nrl-pcard-name', 9);
    within('.nrl-pcard-foot > *', '.nrl-pcard-body');
  } else if (screen === 'squad') {
    whole('.nrl-squad-list .nrl-row-name', 9);
    within('.nrl-squad-list > .nrl-row > *', '.nrl-row');
    for (const group of shown('.nrl-squad-group')) {
      const heads = [...group.children].filter((e) => e.textContent && e.getClientRects().length);
      heads.slice(1).forEach((e, i) => {
        if (ink(e).left < ink(heads[i]).right + 2) out.push(`the heads ${heads[i].textContent} and ${e.textContent} run together`);
      });
    }
  } else {
    const input = sheet.querySelector('[data-club-rename]');
    // A 23-letter name shows whole at Normal; at Larger an SE's box is the whole column and still a little short.
    const need = document.documentElement.hasAttribute('data-text-size') ? 0.7 : 0.99;
    if (input.clientWidth < input.scrollWidth * need) out.push(`the club name box shows ${input.clientWidth} of ${input.scrollWidth}px`);
    within('.nrl-rename-save', '.nrl-kit-controls');
    within('.nrl-kit-pattern', '.nrl-kit-controls');
  }
  return out;
}

/** Names stay whole on Lineup, the Squad list and Kit & colours in the room beside the rail and the notch. */
export async function runSheetNames(browser) {
  const out = join(OUT_ROOT, 'webkit', 'sheet-names');
  mkdirSync(out, { recursive: true });
  const ctx = await browser.newContext({ viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true, userAgent: IPHONE_UA });
  await ctx.addInitScript(() => {
    localStorage.setItem('nrlsim.iosInstallHintShown', '1');
    localStorage.setItem('nrlsim.squadView', 'list');
  });
  const page = await ctx.newPage();
  page.setDefaultTimeout(20000);
  await holdDate(page, Date.UTC(2026, 11, 24));
  let failed = 0;
  try {
    await page.goto(BASE);
    await setupStep(page, 1);
    await page.fill('[data-nrl-clubname]', CLUB);
    await setupStep(page, 2);
    await page.locator('[data-nrl-open-all]').check();
    await page.locator('[data-nrl-start]').tap();
    await confirmStartingLeague(page);
    await page.locator('[data-expansion-work]').tap();
    await page.locator('.nrl-tutorial-skip').tap();
    await page.waitForSelector('.nrl-tutorial', { state: 'detached' });
    // Points to spend put a badge on a card and a row, which takes room from the name.
    await page.evaluate(() => { for (const p of window.__nrlState().squad.slice(0, 4)) p.unspentPoints = 2; });
    for (const { w, h, side, foot } of RUNS) {
      for (const [size, scale] of Object.entries(SCALE)) {
        await toGrounds(page);
        await page.setViewportSize({ width: w, height: h });
        await page.evaluate(([side, foot, size, scale]) => {
          const root = document.documentElement;
          for (const [k, v] of [['l', side], ['r', side], ['t', 0], ['b', foot]]) root.style.setProperty(`--nrl-safe-${k}`, `${v}px`);
          window.__nrlState().settings.textSize = size;
          if (size === 'normal') root.removeAttribute('data-text-size'); else root.setAttribute('data-text-size', size);
          root.style.setProperty('--nrl-text-scale', String(scale));
        }, [side, foot, size, scale]);
        for (const screen of ['lineup', 'squad', 'kit']) {
          await toGrounds(page);
          await openNav(page, screen);
          const hint = page.locator('.nrl-screen-region .nrl-hint-x');
          if (await hint.count()) await hint.first().tap();
          await page.evaluate(async () => {
            await document.fonts.ready;
            await Promise.all(document.getAnimations().filter((a) => a.effect.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {})));
          });
          const name = `${w}x${h}-${size}-${screen}`;
          await page.screenshot({ path: join(out, `${name}.png`) });
          const problems = await page.evaluate(cutProblems, screen);
          if (problems.length) failed++;
          log(`${problems.length ? 'FAIL' : 'ok '} sheet names ${name}${problems.length ? ` — ${problems.join('; ')}` : ''}`);
        }
      }
    }
  } catch (err) {
    failed++;
    log(`FAIL sheet names threw: ${err.message.split('\n')[0]}`);
  } finally {
    await ctx.close();
  }
  return failed;
}
