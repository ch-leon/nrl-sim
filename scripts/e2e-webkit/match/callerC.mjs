// Private opt-in pilot. This seed's first league try for our side is scored by squad member zero.
import { deepStrictEqual, equal, ok } from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { checkPhone } from './callerCPhone.mjs';
import { preview } from './callerCPreview.mjs';
import { advanceToMatch, BASE, OUT_ROOT, closeWeekSummary, confirmStartingLeague, IPHONE_UA, leaveFullTimeForClub, log, playPhoneWeek, setupStep, skipFromPill } from '../common.mjs';

async function watch(browser, milestone) {
  const ctx = await browser.newContext({
    viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, userAgent: IPHONE_UA,
  });
  try {
    await ctx.addInitScript(closeWeekSummary);
    await ctx.addInitScript(on => {
      if (on) localStorage.setItem('nrl-sim-labs', JSON.stringify({ visible: true, on: {}, hintsSeen: [], commentary: 'caller-c' }));
    }, milestone !== 'off');
    const page = await ctx.newPage();
    const errors = [], requests = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('request', r => { if (r.url().includes('/audio/caller-c/')) requests.push(r.url()); });
    await page.clock.setFixedTime(new Date(552345057));
    await page.goto(BASE);
    await setupStep(page);
    await page.locator('[data-nrl-start]').tap();
    await confirmStartingLeague(page);
    await page.locator('[data-expansion-work]').tap();
    await page.locator('.nrl-tutorial-skip').tap();
    await page.clock.setSystemTime(Date.now());
    for (let i = 0; i < 4; i++) await playPhoneWeek(page);
    equal(requests.length, 0, 'unexpected request in preseason');
    await page.evaluate(moment => {
      const state = window.__nrlState();
      Object.assign(state.settings, { coachCalls: false, muted: false, volume: .8 });
      const player = state.squad[0];
      player.name = moment === 'hundred' ? 'Mick Barrow' : moment === 'hat' ? 'John Sampson' : 'Finn Marlow';
      if (moment === 'nickname') {
        player.name = 'Leon Baker';
        player.commentaryName = 'barrow';
      }
      delete player.seasonStats;
      player.career = { games: moment === 'hundred' ? 99 : 6, tries: moment === 'hundred' ? 5 : 0, tackles: 0, lineBreaks: 0 };
    }, milestone);
    await advanceToMatch(page);
    await page.waitForSelector('.nrl-mo-controls');
    if (milestone !== 'off') {
      await page.waitForFunction(() => {
        const voice = window.__nrlGame.scene.getScene('Match').playback.opts.voice;
        return voice?.caller?.buffers.size === 10;
      }, null, { timeout: 8000 });
    }

    const fixture = await page.evaluate(moment => {
      const pb = window.__nrlGame.scene.getScene('Match').playback;
      const { seed, voice } = pb.opts;
      const ahead = pb.factory(seed);
      const state = window.__nrlState();
      const side = pb.opts.home.clubId === state.clubId ? 'home' : 'away';
      while (!ahead.finished) {
        ahead.step();
        if (ahead.phaseKind === 'try' && ahead.snapshot().players.some(p => p.side === side && p.tryTick !== undefined)) break;
      }
      if (ahead.finished) throw new Error('No coached try');
      // Watch the real event. Only the hat-trick case primes two earlier scores in commentary memory.
      while (pb.runner.tick < ahead.tick - 20) pb.runner.step();
      if (moment === 'hat') {
        const p = state.squad[0];
        for (const tick of [1, 2]) {
          pb.commentator.said({ kind: 'try', playerId: p.id, player: p.name, side, tick, text: '' }, pb.runner.cur.score);
        }
        if (pb.commentator.triesFor(side, p.id) !== 2) throw new Error('Missing previous tries');
      }
      window.pilotCalls = [];
      if (voice) {
        const audio = voice.audio, play = audio.playCommentaryClip.bind(audio);
        const key = b => [...voice.caller.buffers].find(([, v]) => v === b)?.[0];
        audio.playCommentaryClip = (phrase, end, name, gap) => {
          const stop = play(phrase, end, name, gap);
          if (stop && name) window.pilotCalls.push([key(name), key(phrase), gap]);
          return stop;
        };
      }
      pb.runner.play();
      return { seed, award: ahead.tick };
    }, milestone);
    await page.waitForFunction(t => window.__nrlGame.scene.getScene('Match').playback.runner.tick >= t, fixture.award + 12);
    const { calls, score } = await page.evaluate(() => ({
      calls: window.pilotCalls, score: window.__nrlGame.scene.getScene('Match').playback.runner.cur.score,
    }));
    const expected = { first: ['marlow', 'first', .13], nickname: ['barrow', 'first', .13], hundred: ['barrow', 'hundred', .19], hat: ['sampson', 'hat', .22] };
    deepStrictEqual(errors, []);
    equal(requests.length, milestone === 'off' ? 0 : 10);
    deepStrictEqual(calls, milestone === 'off' ? [] : [expected[milestone]]);
    const award = { ...fixture, score };
    if (milestone === 'nickname') {
      equal(await page.evaluate(() => window.__nrlState().squad[0].name), 'Leon Baker');
    } else if (milestone !== 'off' && milestone !== 'first') return { award };

    let storage;
    if (milestone === 'off') {
      storage = await page.evaluate(award => {
        const live = JSON.parse(localStorage.getItem('nrl-live-match-1'));
        // Seek the disposable save only. Keep this build’s exact engine identity and kickoff choice.
        live.tick = award - 190;
        live.playbackSpeed = 1;
        return {
          'nrl-live-match-1': JSON.stringify(live),
          'nrl-sim-save-slot-1': localStorage.getItem('nrl-sim-save-slot-1'),
          'nrl-sim-save-meta-1': localStorage.getItem('nrl-sim-save-meta-1'),
        };
      }, fixture.award);
    }
    if (storage && !process.env.E2E_URL) {
      const out = join(OUT_ROOT, 'dist-webkit');
      const pageHtml = readFileSync(join(out, 'index.html'), 'utf8');
      const boot = `<script>(${preview})(${JSON.stringify(storage).replaceAll('<', '\\u003c')})</script>`;
      writeFileSync(join(out, 'caller-c.html'), pageHtml.replace('</head>', () => boot + '</head>'));
    }

    // The off, first and nickname runs have identical career tallies. Compare the settled game after Skip too.
    const id = await page.evaluate(() => window.__nrlGame.scene.getScene('Match').fixture.id);
    await skipFromPill(page);
    await leaveFullTimeForClub(page);
    const settled = await page.evaluate(id => {
      const { competitions, week, rngSeed, money, squad } = window.__nrlState();
      const result = competitions.instances.flatMap(c => c.fixtures).find(f => f.id === id)?.result;
      return { result, week, rngSeed, money, squad: squad.map(p => [p.id, p.career, p.seasonStats]) };
    }, id);
    ok(settled.result, 'missing settled fixture');
    deepStrictEqual(errors, []);
    return { award, settled, storage };
  } finally {
    await ctx.close();
  }
}

export async function runCallerC(browser) {
  if (process.env.VITE_CALLER_C !== '1') {
    ok(!process.argv.includes('--caller-c-only'), 'Set VITE_CALLER_C=1 and CALLER_C_DIR to run this private test');
    return 0;
  }
  const baseline = await watch(browser, 'off');
  log('ok Caller C off', baseline.award);
  for (const moment of ['first', 'hundred', 'hat', 'nickname']) {
    const played = await watch(browser, moment);
    deepStrictEqual(played.award, baseline.award);
    if (moment === 'first') deepStrictEqual(played.settled, baseline.settled);
    if (moment === 'nickname') deepStrictEqual(played.settled.squad, baseline.settled.squad);
    log('ok Caller C', moment);
  }
  for (const on of [false, true]) {
    await checkPhone(browser, on, baseline.award, baseline.storage);
    log('ok Caller C full mix and four matches', on ? 'on' : 'off');
  }
  await checkPhone(browser, true, baseline.award, baseline.storage, { nickname: true });
  log('ok Caller C resumed nickname');
  for (const compareSpeed of [1, 2, 4, 8]) {
    const off = await checkPhone(browser, false, baseline.award, baseline.storage, { compareSpeed });
    const on = await checkPhone(browser, true, baseline.award, baseline.storage, { compareSpeed });
    // Do not dump a complete career into the log on a mismatch.
    ok(off && off === on, 'stored career changed with voice at ×' + compareSpeed);
    log('ok Caller C identical save at ×' + compareSpeed);
  }
  return 0;
}
