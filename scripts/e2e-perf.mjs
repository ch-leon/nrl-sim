// scripts/e2e-perf.mjs — phone performance budget (QA loop). Builds the game and
// serves it with `vite preview`, then in Chromium at 844×390 with the CPU throttled
// ×4 (CDP Emulation.setCPUThrottlingRate, a mid-range phone) times the moments that
// make or break play on a phone:
//   load → title screen; Start → grounds (BootScene paints what the first frame needs); a week
//   advance (the hand-off to the match scene, then Skip to full time and Back to
//   Club); the frame rate on the grounds; and the bundle size.
//   Between the hand-off and Skip, the match plays at its default ×4 for MATCH_WATCH_MS
//   and the longest frame is read (N15.3: kicks going wide, the trail, the view's layers;
//   the plan's goal is no frame over 100 ms).
// Clicks are dispatched from inside the page and timed with performance.now(), so
// a synchronous handler (the week tick) is measured on its own, without the test
// driver's overhead. Async moments are timed from the click to the next screen.
// Writes e2e-output/perf/perf.json and prints a markdown table (the budget rows in
// docs/status/2026-10-qa.md come from it).
//
// Each moment also gets its longest main-thread block: the longest Long Task
// (PerformanceObserver 'longtask', installed before the page loads) that started
// inside it, or the click handler's own time if that is longer. A block is how long
// the page could not paint or take a tap.
//
// A Worker's replies are held back so its wall time is ×throttle too (CDP throttling
// never reaches a Worker; QA finding 11).
//
// With --budget (N10 item 1, #219) the moments are checked against
// scripts/perf-budget.json (or the file given) and the run fails when one is over;
// report.json and report.md carry every metric, its budget and the verdict. Exit 1
// if the game broke on the way, or with --budget if a budget was missed. The rows
// under `warn` (the bundle's gzipped size) are reported, and annotated as a GitHub
// warning when over, but never fail the run. (With E2E_URL there is no build to measure.)
//
//   npm run e2e:perf
//   npm run e2e:perf -- --budget              (fail on a missed budget; the nightly QA job)
//   npm run e2e:perf -- --budget my.json      (another budget file)
//   npm run e2e:perf -- --throttle 1          (no throttling, for a baseline)
//   npm run e2e:perf -- --dpr 3               (a 3× screen; the default is a 2× phone, #627)
//   CHROMIUM_PATH=/path/to/chrome npm run e2e:perf
//   E2E_URL=http://localhost:5173/ npm run e2e:perf
import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { bundleSize, reportBundle } from './bundle-size.mjs';
import { ADVANCE_PROMPTS, passAdvancePrompts, reachClubFixture } from './e2e-calendar.mjs';
import { confirmStartingLeague, setupStep } from './e2e-webkit/newClub.mjs';

const argv = process.argv.slice(2);
const flag = (name, dflt) => (argv.includes(`--${name}`) ? argv[argv.indexOf(`--${name}`) + 1] : dflt);
const THROTTLE = Number(flag('throttle', 4));
// The screen's pixel density: the canvas renders at it (#627), so it sets the fill rate.
const DPR = Number(flag('dpr', 2));
// --budget alone means the checked-in file (next to this script); --budget <file> another one.
const budgetArg = argv.includes('--budget') ? argv[argv.indexOf('--budget') + 1] : undefined;
const BUDGET = argv.includes('--budget')
  ? (budgetArg && !budgetArg.startsWith('--') ? budgetArg : fileURLToPath(new URL('./perf-budget.json', import.meta.url)))
  : null;
// Read it now, so a bad path or bad JSON fails before the ten-minute run, not after it.
const budgetFile = BUDGET ? JSON.parse(readFileSync(BUDGET, 'utf8')) : null;
const OUT_ROOT = process.env.E2E_OUT ?? 'e2e-output';
const OUT = join(OUT_ROOT, 'perf');
const DIST = join(OUT_ROOT, 'dist');
const PORT = Number(process.env.E2E_PORT ?? 4198);
const EXTERNAL = process.env.E2E_URL;
const BASE = `${EXTERNAL ?? `http://localhost:${PORT}/`}?e2e`;
const CHROMIUM = process.env.CHROMIUM_PATH ?? '/opt/pw-browsers/chromium';
const W = 844, H = 390;
// Title derives the career seed from Date.now(). Pin Date only; browser timers,
// performance.now() and the simulation run normally.
const CAREER_DATE = Date.parse('2026-11-27T00:00:00Z');
/** The match plays this long between the hand-off and Skip while its frames are read (N15.3). */
const MATCH_WATCH_MS = 15000;
const MATCH_FRAME_MOMENT = `match play at ×4 (${MATCH_WATCH_MS / 1000} s): longest frame`;

mkdirSync(OUT, { recursive: true });
const log = (...a) => console.log(...a);

// ── Server ────────────────────────────────────────────────────────────────────
let server = null;
async function startServer() {
  if (EXTERNAL) return;
  log('building…');
  await new Promise((res, rej) => {
    const b = spawn('npx', ['vite', 'build', '--outDir', DIST, '--emptyOutDir', '--logLevel', 'warn'], { stdio: 'inherit' });
    b.on('exit', (code) => (code === 0 ? res() : rej(new Error(`vite build failed (${code})`))));
  });
  server = spawn('npx', ['vite', 'preview', '--outDir', DIST, '--port', String(PORT), '--strictPort'], { stdio: 'pipe', detached: true });
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(BASE.replace('?e2e', ''))).ok) return; } catch { /* not up yet */ }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('preview server did not start');
}
function stopServer() {
  if (server) try { process.kill(-server.pid); } catch { /* gone */ }
}

// ── Measurements ───────────────────────────────────────────────────────────────
const result = { throttle: THROTTLE, size: `${W}x${H}`, dpr: DPR, timings: {}, errors: [], bundle: null };
let page;
// Return only the fields the driver checks. CDP's serialization of a whole
// career was itself a renderer long task inside the measured advance window.
const state = () => page.evaluate(() => {
  const s = window.__nrlState?.();
  if (!s) return null;
  const { season, week, preseason, money, weather, competitions } = s;
  const league = competitions?.leagueCareer;
  const leagueId = league?.accepted?.quote.definitionInstanceId;
  const instance = competitions?.instances.find(i => i.id === leagueId);
  return { season, week, preseason, money, weather,
    pendingDecisions: s.eventDeck?.pending?.length ?? 0,
    competitions: competitions && {
      calendar: { elapsedIntervals: competitions.calendar?.elapsedIntervals },
      leagueCareer: league && { phase: league.phase, accepted: league.accepted && { quote: { definitionInstanceId: leagueId } } },
      instances: instance ? [{ id: instance.id, definition: { stages: instance.definition.stages.map(({ kind, slotIds }) => ({ kind, slotIds })) } }] : [],
    },
  };
});
const wait = (ms) => page.waitForTimeout(ms);
const toastsGone = () => page.waitForFunction(() => document.querySelectorAll('.nrl-toast').length === 0, null, { timeout: 8000 }).catch(() => {});

/**
 * On a failure: a screenshot and the HTML of every open modal (a dialog-region card,
 * a sheet) into e2e-output/perf, named for the moment, so the next red run says what
 * was on screen. Best effort: never throws.
 */
async function diagnose(tag) {
  if (!page) return;
  const slug = tag.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase() || 'failure';
  try {
    await page.screenshot({ path: join(OUT, `failure-${slug}.png`) });
    const html = await page.evaluate(() => [...document.querySelectorAll('.nrl-modal-backdrop')]
      .map((b) => `<!-- ${b.className}; modal: ${b.querySelector('.nrl-modal')?.className ?? 'none'} -->\n${b.outerHTML}`).join('\n\n'));
    writeFileSync(join(OUT, `failure-${slug}-modals.html`), html || '<!-- no modal open -->\n');
    log(`  diagnostics: ${join(OUT, `failure-${slug}.png`)}, ${join(OUT, `failure-${slug}-modals.html`)}`);
  } catch { /* the page is gone */ }
}

/** The page's clock: [its time origin, ms since then], or null between pages. */
const pageNow = () => page.evaluate(() => [performance.timeOrigin, performance.now()]).catch(() => null);

/**
 * The longest Long Task that started in [from, to] on the page's clock, in ms (0 if
 * none). Entries the observer has not delivered yet are taken first, so a task that
 * ended just before the read still counts.
 */
const longestTask = (from, to) => page.evaluate(([a, b]) => {
  for (const e of window.__nrlLongObs?.takeRecords() ?? []) window.__nrlLongTasks.push([e.startTime, e.duration]);
  return Math.round((window.__nrlLongTasks ?? []).reduce((m, [start, dur]) => (start >= a && start <= b ? Math.max(m, dur) : m), 0));
}, [from, to]);

/** The longest click handler timed by clickTimed during the current moment. */
let handlerMax = 0;

/**
 * Time `fn` (ms, wall clock); record it under `name` with any notes and the moment's
 * longest main-thread block. A number returned by `fn` replaces the wall clock.
 */
async function timed(name, fn) {
  const t0 = Date.now();
  handlerMax = 0;
  const p0 = await pageNow();
  let notes, inPage;
  try {
    const r = await fn();
    if (typeof r === 'number') inPage = r; else if (r && typeof r === 'object') { inPage = r.ms; notes = r.notes; } else notes = r;
  } catch (err) { result.errors.push(`${name}: ${err.message.split('\n')[0]}`); notes = 'FAILED'; await diagnose(name); }
  const ms = inPage ?? Date.now() - t0;
  const p1 = await pageNow();
  // A navigation inside the moment starts a new page clock: count from its start.
  const from = p0 && p1 && p0[0] === p1[0] ? p0[1] : 0;
  const blockMs = Math.max(handlerMax, p1 === null ? 0 : await longestTask(from, p1[1]).catch(() => 0));
  result.timings[name] = { ms, blockMs, ...(notes ? { notes } : {}) };
  log(`${String(ms).padStart(6)} ms  ${name}  [block ${blockMs} ms]${notes ? `  (${notes})` : ''}`);
  return ms;
}

/**
 * Click the nth element matching `selector` (optionally the one whose text is `text`)
 * from inside the page and return how long its handlers ran, in ms: the cost of a
 * synchronous handler such as the week tick, without the driver's own overhead.
 */
const clickTimed = async (selector, { nth = 0, text } = {}) => {
  const ms = await page.evaluate(({ selector, nth, text }) => {
    const all = [...document.querySelectorAll(selector)].filter((e) => !text || e.textContent?.trim() === text);
    const el = all[nth];
    if (!el) throw new Error(`no ${selector}${text ? ` "${text}"` : ''}`);
    const t0 = performance.now();
    el.click();
    return Math.round(performance.now() - t0);
  }, { selector, nth, text });
  handlerMax = Math.max(handlerMax, ms);
  return ms;
};

async function run() {
  const browser = await chromium.launch({ executablePath: CHROMIUM, args: ['--use-gl=swiftshader'] });
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: DPR, hasTouch: true, isMobile: true });
  // CDP throttling does not reach Workers. Delay each reply by (throttle − 1) ×
  // the Worker’s own time to approximate the same throttle.
  await ctx.addInitScript((throttle) => {
    const Base = window.Worker;
    if (!Base || throttle <= 1) return;
    window.Worker = class extends Base {
      postMessage(...args) {
        this.__nrlPosted = performance.now();
        super.postMessage(...args);
      }
      set onmessage(fn) {
        super.onmessage = fn && ((e) => {
          const took = performance.now() - (this.__nrlPosted ?? performance.now());
          setTimeout(() => fn.call(this, e), took * (throttle - 1));
        });
      }
      get onmessage() { return super.onmessage; }
    };
  }, THROTTLE);
  // Every Long Task from the first script on, for the block column.
  await ctx.addInitScript(() => {
    window.__nrlLongTasks = [];
    try {
      window.__nrlLongObs = new PerformanceObserver((list) => { for (const e of list.getEntries()) window.__nrlLongTasks.push([e.startTime, e.duration]); });
      window.__nrlLongObs.observe({ type: 'longtask', buffered: true });
    } catch { /* no Long Tasks API: the handler times still count */ }
  });
  page = await ctx.newPage();
  await page.addInitScript((careerDate) => {
    const now = Date.now;
    Date.now = () => careerDate;
    window.__nrlRestoreClock = () => { Date.now = now; delete window.__nrlRestoreClock; };
  }, CAREER_DATE);
  page.setDefaultTimeout(60000);
  page.on('pageerror', (e) => result.errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') result.errors.push(`console: ${m.text()}`); });
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: THROTTLE });

  await timed('load → title', async () => {
    await page.goto(BASE);
    await page.waitForSelector('[data-nrl-clubname]');
    const t = await page.evaluate(() => Math.round(performance.now()));
    return `${t} ms since navigation start in-page`;
  });
  // The new club's Club and Start steps (SuperCOOKED 13, 14), outside the timings.
  await page.evaluate(() => window.__nrlRestoreClock());
  await setupStep(page, 1);
  await page.fill('[data-nrl-clubname]', 'Budget FC');
  await setupStep(page, 2);
  await timed('Start → grounds (textures painted, HUD up)', async () => {
    await page.waitForFunction(() => !document.querySelector('[data-nrl-start]')?.disabled);
    await clickTimed('[data-nrl-start]');
    await page.locator('[data-nrl-league-selection]').waitFor({ timeout: 60000 });
    await page.locator('[data-nrl-league-confirm]').click();
    await page.locator('[data-nrl-league-selection]').waitFor({ state: 'detached', timeout: 60000 });
    await page.locator('[data-expansion-work]').tap();
    await page.waitForFunction(() => document.querySelector('.nrl-dock') && window.__nrlGame?.scene.isActive('Grounds'));
  });
  if (await page.locator('.nrl-tutorial-skip').count()) await page.locator('.nrl-tutorial-skip').tap();
  await wait(500);
  await timed('grounds frame rate (3 s)', async () => {
    const fps = await page.evaluate(() => new Promise((res) => {
      let n = 0; const t0 = performance.now();
      const tick = () => { n++; if (performance.now() - t0 < 3000) requestAnimationFrame(tick); else res(Math.round(n / ((performance.now() - t0) / 1000))); };
      requestAnimationFrame(tick);
    }));
    result.timings['grounds fps'] = { fps };
    return `${fps} fps`;
  });
  await page.screenshot({ path: join(OUT, 'grounds.png') });

  // Walk to a scheduled club game instead of counting an idle week as a slow handoff.
  const at = await reachClubFixture(page, async () => {
    await answerCards();
    const before = await state();
    await clickTimed('.nrl-dock [data-hud="advance"]');
    await passAdvancePrompts(page, (prompt) => prompt.tap(), before);
    await page.waitForFunction((w) => window.__nrlState()?.week !== w, before.week, { timeout: 15000 });
    summaryDue = true;
    await toastsGone();
  });
  await answerCards();
  result.fixture = { id: at.fixture.id, week: at.week, opponent: at.opponent, weather: at.weather, seed: at.seed };

  let ready = false;
  await timed('Advance Week → match scene (hand-off)', async () => {
    // In-page timing avoids the driver's next polling round trip. If an entry
    // or decision reminder asks first, the commit is its Continue action, not
    // opening the dialog. Measure through the first interactive control frame.
    let selector = '.nrl-dock [data-hud="advance"]';
    for (let i = 0; i < 5; i++) {
      const driverStart = performance.now();
      const read = await page.evaluate(({ selector, prompts }) => {
        const button = document.querySelector(selector);
        if (!button) throw new Error(`no advance control: ${selector}`);
        const start = performance.now();
        button.click();
        const handler = Math.round(performance.now() - start);
        return new Promise((resolve, reject) => {
          const timeout = setTimeout(() => reject(new Error('no interactive match controls after the advance')), 15000);
          function tick() {
            const next = document.querySelector(prompts);
            if (next) {
              clearTimeout(timeout);
              resolve({ handler, prompt: prompts.split(', ').find((s) => next.matches(s)) });
              return;
            }
            const pause = document.querySelector('.nrl-mo-controls [data-pause]');
            const box = pause?.getBoundingClientRect();
            if (box?.width && box.height && pause.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2))) {
              clearTimeout(timeout);
              resolve({ handler, ms: Math.round(performance.now() - start) });
              return;
            }
            requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        });
      }, { selector, prompts: ADVANCE_PROMPTS });
      handlerMax = Math.max(handlerMax, read.handler);
      if (read.prompt) { selector = read.prompt; continue; }
      ready = true;
      const driverReturn = Math.round(performance.now() - driverStart);
      return { ms: read.ms, notes: `committing handler ${read.handler} ms; driver return ${driverReturn} ms` };
    }
    throw new Error('advance prompts did not reach a match');
  });
  if (!ready) throw new Error('first match handoff was not measured');
  result.fixture.weather = (await state()).weather ?? 'clear';
  log(`  (fixture ${at.fixture.id}, S${at.season} W${at.week}, ${at.opponent}, ${result.fixture.weather}, seed ${at.seed})`);
  await page.screenshot({ path: join(OUT, 'match.png') });
  // N15.3: the match as it plays (the default ×4) — the longest gap between two animation
  // frames, and how many went over 100 ms. Before Skip, so Skip now plays the rest from a
  // minute of match later.
  await timed(MATCH_FRAME_MOMENT, async () => {
    const r = await page.evaluate((ms) => new Promise((res) => {
      const t0 = performance.now();
      let last = t0, longest = 0, frames = 0, over = 0;
      const tick = (t) => {
        const d = t - last;
        last = t;
        frames++;
        if (d > longest) longest = d;
        if (d > 100) over++;
        if (t - t0 < ms) requestAnimationFrame(tick);
        else res({ longest: Math.round(longest), frames, over });
      };
      requestAnimationFrame(tick);
    }), MATCH_WATCH_MS);
    return { ms: r.longest, notes: `${r.frames} frames, ${r.over} over 100 ms` };
  });
  await page.screenshot({ path: join(OUT, 'match-play.png') });
  // Skip is in the pause sheet (#348 M3); the timing starts at the sheet's Skip.
  await clickTimed('.nrl-mo-controls [data-pause]');
  await page.waitForSelector('.nrl-mo-sheet [data-skip]');
  await timed('Skip → full time', async () => {
    await clickTimed('.nrl-mo-sheet [data-skip]');
    await page.waitForSelector('[data-back-to-club]');
  });
  // The full-time card (3s) carries Player of the Match and Back to Club; the report stays shut.
  await timed('Back to Club → grounds', async () => {
    await clickTimed('.nrl-mo-ft [data-back-to-club]');
    await page.waitForFunction(() => document.querySelector('body:not(.nrl-match-active) .nrl-dock [data-hud="advance"]') && window.__nrlGame?.scene.isActive('Grounds'));
  });
  await browser.close();
}

try {
  await startServer();
  if (!EXTERNAL) result.bundle = bundleSize(DIST); // after the build
  await run();
} catch (err) {
  result.errors.push(`script: ${err.message}`);
  await diagnose('script');
} finally {
  stopServer();
}
writeFileSync(join(OUT, 'perf.json'), JSON.stringify(result, null, 2));

// ── Metrics: the named numbers the budget file checks ────────────────────────
const t = result.timings;
const pick = (name, key = 'ms') => (t[name] && typeof t[name][key] === 'number' ? t[name][key] : null);
const maxOf = (vals) => { const v = vals.filter((x) => typeof x === 'number'); return v.length ? Math.max(...v) : null; };
const metrics = {
  titleMs: pick('load → title'),
  groundsMs: pick('Start → grounds (textures painted, HUD up)'),
  handoffMs: pick('Advance Week → match scene (hand-off)'),
  handoffBlockMs: pick('Advance Week → match scene (hand-off)', 'blockMs'),
  matchFrameMs: pick(MATCH_FRAME_MOMENT),
  skipMs: pick('Skip → full time'),
  skipBlockMs: pick('Skip → full time', 'blockMs'),
  backToClubMs: pick('Back to Club → grounds'),
  longestBlockMs: maxOf(Object.values(t).map((v) => v.blockMs)),
  bundleGzKb: result.bundle?.gzKb ?? null,
};

// ── Budget ────────────────────────────────────────────────────────────────────
let verdicts = [];
if (budgetFile) {
  if (budgetFile.throttle !== undefined && budgetFile.throttle !== THROTTLE) {
    result.errors.push(`budget: ${relative(process.cwd(), BUDGET)} is for CPU ×${budgetFile.throttle}, this run is ×${THROTTLE}`);
  }
  verdicts = Object.entries(budgetFile.budgets).map(([metric, max]) => {
    const value = metrics[metric] ?? null;
    // A metric the run never reached (the game broke first) fails its budget.
    return { metric, value, max, ok: value !== null && value <= max };
  });
  // Warn rows (the bundle): reported beside the budgets, never failing the run.
  for (const [metric, max] of Object.entries(budgetFile.warn ?? {})) {
    const value = metrics[metric] ?? null;
    verdicts.push({ metric, value, max, ok: value === null || value <= max, warn: true });
  }
}
const missed = verdicts.filter((v) => !v.ok && !v.warn);
const warned = verdicts.filter((v) => !v.ok && v.warn);
const budgetName = BUDGET ? relative(process.cwd(), BUDGET) : null;
const report = { throttle: THROTTLE, size: `${W}x${H}`, dpr: DPR, metrics, budget: budgetName, verdicts, ok: !result.errors.length && !missed.length, errors: result.errors };
writeFileSync(join(OUT, 'report.json'), JSON.stringify(report, null, 2));

// Markdown for the log and the job summary.
const rows = Object.entries(t).map(([k, v]) => `| ${k} | ${v.fps !== undefined ? `${v.fps} fps` : `${v.ms} ms`} | ${v.blockMs ?? ''}${v.blockMs !== undefined ? ' ms' : ''} | ${v.notes ?? ''} |`);
const b = result.bundle;
const md = [`| Moment (CPU ×${THROTTLE}, ${W}×${H} at ${DPR}×) | Time | Longest block | Notes |`, '|---|---|---|---|', ...rows];
if (b) md.push(`| bundle (${b.files} js/css files) | ${b.rawKb} KB raw, ${b.gzKb} KB gzipped | | ${b.biggest.map((x) => `${x.file} ${x.kb} KB`).join(', ')} |`);
if (BUDGET) {
  md.push('', `| Budget (${budgetName}) | Value | Max | |`, '|---|---|---|---|');
  for (const v of verdicts) md.push(`| ${v.metric}${v.warn ? ' (warning)' : ''} | ${v.value ?? 'not reached'} | ${v.max} | ${v.ok ? 'ok' : v.warn ? '**over** (warning only)' : '**over**'} |`);
  md.push('', missed.length ? `**${missed.length} budget(s) missed:** ${missed.map((v) => v.metric).join(', ')}` : 'Every budget met.');
  if (warned.length) md.push('', `Over a warning line (not a failure): ${warned.map((v) => `${v.metric} ${v.value} > ${v.max}`).join(', ')}`);
}
for (const e of result.errors) md.push(`- error: ${e}`);
writeFileSync(join(OUT, 'report.md'), `${md.join('\n')}\n`);
log(`\n${md.join('\n')}`);
// The size line and, over the warn row, a GitHub warning annotation (scripts/bundle-size.mjs).
if (b) reportBundle(b, budgetFile?.warn?.bundleGzKb ?? null);
process.exit(report.ok ? 0 : 1);
