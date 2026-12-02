import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { BASE, IPHONE_UA, OUT_ROOT, log } from '../common.mjs';

// A first-time visitor rotates the phone and uses only the buttons on the page.
async function checkReplay(browser, seed, width, height) {
  const out = join(OUT_ROOT, 'webkit', 'corner-scrum-lab');
  mkdirSync(out, { recursive: true });
  const ctx = await browser.newContext({
    viewport: { width: height, height: width }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, userAgent: IPHONE_UA,
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const photo = name => page.screenshot({ path: join(out, `seed-${seed}-${name}-${width}x${height}.png`) });
  const visiblePlayers = group => page.evaluate(group => {
    const { ctrl, game } = window.__lab;
    const scene = game.scene.getScene('Lab'), cam = scene.cameras.main, canvas = game.canvas.getBoundingClientRect();
    const snap = ctrl.runner.cur;
    const players = group === 'carrier' ? [snap.ball.holder] : snap.players.filter(p => p.pose === 'scrumBind');
    return players.map(p => {
      const sprite = scene.players[p.side][p.slot].sprite;
      const x = canvas.left + (sprite.x - cam.worldView.x) * cam.zoom * canvas.width / cam.width;
      const y = canvas.top + (sprite.y - cam.worldView.y) * cam.zoom * canvas.height / cam.height;
      const hit = document.elementFromPoint(x, y);
      return { side: p.side, slot: p.slot, visible: hit === game.canvas, x, y };
    });
  }, group);
  try {
    const url = new URL(BASE);
    url.search = '';
    url.hash = `lab?scrum=corner&seed=${seed}&home=rival-reapers&away=rival-crocs`;
    await page.goto(url.href);
    await page.waitForFunction(() => window.__lab?.game.scene.getScene('Lab')?.view);
    await page.locator('.nrl-rotate').waitFor();
    await page.setViewportSize({ width, height });
    await page.locator('.nrl-rotate').waitFor({ state: 'hidden' });
    await page.waitForFunction(() => {
      const { game } = window.__lab;
      const cam = game.scene.getScene('Lab').cameras.main;
      return cam.width > cam.height && game.loop.frame > 1;
    });
    const carrier = await visiblePlayers('carrier');
    assert.ok(carrier[0]?.visible, `Corner carrier off screen or covered on first rotation: ${JSON.stringify(carrier)}`);
    const play = page.getByRole('button', { name: 'Play', exact: true });
    const restart = page.getByRole('button', { name: 'Restart', exact: true });
    for (const control of [play, restart]) {
      const box = await control.boundingBox();
      assert.ok(box && box.width >= 44 && box.height >= 44, 'Play and Restart must be visible, phone-sized buttons');
    }
    await photo('opening');
    await play.tap();
    await page.waitForFunction(() => window.__lab.ctrl.runner.cur.players.filter(p => p.pose === 'scrumBind').length === 6);
    const pack = await visiblePlayers('pack');
    assert.equal(pack.length, 6);
    assert.ok(pack.every(p => p.visible), `Bound player off screen or covered: ${JSON.stringify(pack)}`);
    await photo('bound');
    const verdict = seed === 2 ? 'Redcliffe Reapers win their feed' : 'Katherine Crocs steal the feed';
    const status = page.getByRole('status').filter({ hasText: verdict });
    const [breakout] = await Promise.all([page.waitForFunction(seed => {
      const { cur, history } = window.__lab.ctrl.runner;
      const win = history.find(e => e.kind === 'scrum-win');
      if (!win || cur.phase?.kind !== 'play') return;
      const { holder, flight } = cur.ball;
      const target = flight?.receiver;
      const reached = seed === 2 ? flight?.via === 'pass' && target?.side === 'home' && target?.slot === 2
        : (holder?.side ?? flight?.source?.player.side) === 'away';
      if (reached) return { tick: cur.tick, win, holder, flight };
    }, seed, { polling: 12 }), status.waitFor()]);
    if (seed === 2) assert.match(await status.textContent(), /the long ball/i);
    await page.getByRole('button', { name: 'Pause', exact: true }).tap();
    await photo('outcome');
    const evidence = { url: url.href, width, height, carrier, pack, caption: await status.textContent(), breakout: await breakout.jsonValue() };
    writeFileSync(join(out, `seed-${seed}-${width}x${height}.json`), JSON.stringify(evidence, null, 2));
    await restart.tap();
    await play.waitFor();
    assert.equal(await page.evaluate(() => window.__lab.ctrl.tick), 0);
    assert.deepEqual(errors, []);
    log(`ok  corner scrum lab — seed ${seed}, ${width}×${height}: ${verdict}`);
    return 0;
  } catch (error) {
    await photo('failure').catch(() => {});
    log(`FAIL corner scrum lab — seed ${seed}: ${error.message}`);
    return 1;
  } finally { await ctx.close(); }
}

export async function runCornerScrumLab(browser) {
  return (await checkReplay(browser, 2, 844, 390)) + (await checkReplay(browser, 1, 568, 320));
}
