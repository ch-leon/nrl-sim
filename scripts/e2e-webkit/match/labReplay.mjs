// #1406: the real seed-1 passage in README, through the same lab and camera as a reviewer.
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { BASE, OUT_ROOT, log } from '../common.mjs';
import { checkPlayerArt } from './playerArt.mjs';

// Keep the one-on-one art reference on its recorded running, cover, gas (pre-rev-41 tank) and line (pre-rev-44, no goal-line hold) rules.
const bookmark = tick => `#lab?${new URLSearchParams({
  seed: '1', home: 'rival-reapers', away: 'rival-wolves', tick: String(tick),
  knobs: 'runningLines.on:0,live.fullbackEarlyPull:0.6,gas.tankBase:0.5,gas.breakRefill:0,live.holdGoalLine:0,touch.autoGround:1',
})}`;

// In the page. Read the just-painted scene and its own snapshot together, before stepping again.
async function capture(count) {
  const { ctrl, game } = window.__lab;
  const scene = game.scene.getScene('Lab');
  const sprite = ({ x, y, depth, flipX, visible }) => ({ x, y, depth, flipX, visible });
  const paint = scene.contact.paint;
  let group;
  scene.contact.paint = function (state, layout, facing) {
    paint.call(this, state, layout, facing);
    group = layout && { tick: state.tick, facing, owner: layout.pose.owner,
      members: [layout.pose.carrier, ...layout.pose.defenders].map(body => body.player) };
  };
  const frames = [], views = [];
  try {
    for (let i = 0; i < count; i++) {
      if (i) ctrl.step();
      await new Promise(resolve => game.events.once('poststep', resolve));
      const { tick, phase, ball, contact, players } = ctrl.runner.cur;
      const actors = players.map(({ side, slot, who, x, y, headX, headY, pose }) => {
        const actor = scene.players[side][slot];
        const { action, facing, possession, frame } = actor.shown;
        // The bookmark uses the default 60 × 68 m pitch.
        const at = scene.fieldToWorld(x / 60 * 100, y / 68 * 100);
        return { side, slot, who, x, y, headX, headY, pose, feet: [Math.round(at.x), Math.round(at.y)],
          drawn: { ...sprite(actor.sprite), who: actor.shown.who, action, facing, possession, frame } };
      });
      const tackle = sprite(scene.contact.sprite), loose = sprite(scene.ball.sprite);
      frames.push({ tick, phase, actors, ball, contact, group, tackle, loose,
        playback: { playing: ctrl.runner.playing, tick: ctrl.runner.tick, alpha: ctrl.runner.alpha } });
      // Camera easing depends on frame rate. Record what is in shot separately from repeatable world positions.
      const inView = s => s.visible && scene.cameras.main.worldView.contains(s.x, s.y);
      const visible = actors.filter(p => inView(p.drawn));
      const playersInShot = [...visible, ...(inView(tackle) ? group.members : [])].map(p => p.who);
      views.push({ tick, playersInShot, ballInShot: inView(loose) || inView(tackle) || visible.some(p => p.drawn.possession) });
    }
  } finally { scene.contact.paint = paint; }
  return { frames, views };
}

const ref = ({ side, slot, who }) => ({ side, slot, who });
function checkFrame({ tick, actors, ball, contact, group, tackle, loose }) {
  const held = ball.holder && actors.find(p => p.side === ball.holder.side && p.slot === ball.holder.slot);
  // The contact record lasts into play-the-ball, when both individual sprites must already be back.
  const shared = !!contact && held?.pose !== 'ptb';
  const members = shared ? [contact.carrier, ...contact.defenders] : [];
  assert.equal(tackle.visible, shared, `t${tick} tackle layer`);
  assert.deepEqual(group?.members ?? [], members, `t${tick} painted participants`);
  assert.deepEqual(actors.filter(p => !p.drawn.visible).map(ref), members, `t${tick} hidden actors`);
  if (shared) {
    assert.equal(group.tick, tick);
    assert.deepEqual([tackle.x, tackle.y], held.feet, `t${tick} wrap follows the carrier`);
  }
  assert.equal(actors.length, 18);
  for (const p of actors) {
    const d = p.drawn;
    assert.equal(d.who, p.who, `t${tick} ${p.side}/${p.slot}`);
    if (d.visible) assert.deepEqual([d.x, d.y], p.feet, `t${tick} ${p.who} placement`);
  }
  const owners = actors.filter(p => p.drawn.visible && p.drawn.possession).map(ref);
  if (tackle.visible) owners.push(group.owner);
  if (loose.visible) owners.push(null);
  assert.deepEqual(owners, [held ? ref(held) : null], `t${tick} one ball, in the right hands or in flight`);
  assert.equal(loose.visible, !!ball.flight, `t${tick} flight`);
  return held ? `${held.who} ${held.drawn.action}` : `${ball.flight.via} to ${ball.flight.receiver.who}`;
}

export async function runLabReplay(browser) {
  const out = join(OUT_ROOT, 'webkit', 'lab-replay');
  await mkdir(out, { recursive: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => {
    window.saveAccess = [];
    for (const op of ['getItem', 'setItem', 'removeItem', 'clear']) {
      const original = Storage.prototype[op];
      Storage.prototype[op] = function (...args) {
        if (op === 'clear' || /nrl-sim-save-|nrl-live-match-/.test(args[0])) window.saveAccess.push([op, args[0]]);
        return original.apply(this, args);
      };
    }
  });
  const open = async (tick, search = '') => {
    const url = new URL(BASE);
    url.search = search;
    url.hash = bookmark(tick);
    await page.goto(url.href);