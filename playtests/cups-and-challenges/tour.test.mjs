import { test } from 'node:test';
import assert from 'node:assert/strict';
import { RUNNERS, BEACH, STAND, DT, makeRun, update, surface, ledgeX, ghostAt, recordRun, formatTime } from './tour-rules.mjs';

const runSteps = (s, seconds, axis = 0, action = false) => {
  for (let i = 0; i < Math.round(seconds / DT) && !s.done; i++) update(s, axis, action);
};
test('both events use the same two permanent profiles, starting at full legs', () => {
  assert.deepEqual(RUNNERS.map(p => [p.name,p.speed,p.stamina]), [['Darryl Halfstep',85,21],['Archie Brackenby',52,63]]);
  for (const course of ['beach','stand']) {
    for (const player of RUNNERS) {
      const s = makeRun(course, player.id);
      assert.equal(s.player, player);
      assert.equal(s.energy, 100);
    }
  }
});
test('the winger pulls ahead early but the prop sustains a longer burst', () => {
  const [d,a] = RUNNERS.map(p => makeRun('beach', p.id));
  for (const s of [d,a]) runSteps(s, .85, 0, true);
  assert.ok(d.y > a.y && d.energy < a.energy);
  for (const s of [d,a]) runSteps(s, 2, 0, true);
  assert.ok(a.energy > d.energy);
  assert.ok(surface(0, 0) === 'firm');
  assert.equal(surface(BEACH.sand[0].x, BEACH.sand[0].y + 1), 'soft');
});
test('the magpie commits to a lane that you can escape', () => {
  const s = makeRun('beach', 'archie');
  s.y = BEACH.swoops[0];
  runSteps(s, .05);
  assert.ok(s.bird && s.bird.time > .9);
  const target = s.bird.x;
  runSteps(s,.45,1);
  assert.equal(s.bird.x, target);
  runSteps(s,1);
  assert.equal(s.dodged, 1);
  assert.equal(s.swooped, 0);
  const idle = makeRun('beach','darryl');
  runSteps(idle, 65);
  assert.equal(idle.swooped, BEACH.swoops.length);
  assert.ok(idle.crashes >= 3);
  assert.equal(idle.gold, false);
});
test('catch lower seats when falling, and allow jumps just after stepping off an edge', () => {
  const s = makeRun('stand', 'darryl');
  const ledge = STAND.ledges.find(p => p.row === 1 && p.kind === 'seat');
  s.x = ledgeX(ledge, 0);
  s.y = ledge.y + 16;
  s.ground = null;
  s.vy = -25;
  runSteps(s, .3);
  assert.equal(s.ground, ledge);
  s.x = ledgeX(ledge, s.t) + ledge.width/2;
  runSteps(s, .09, 1);
  assert.equal(s.ground, null);
  runSteps(s, .05, 1, true);
  assert.ok(s.vy > 0);
});
test('gold awnings launch higher than two rows, seats reach one row', () => {
  for (const p of RUNNERS) for (const kind of ['awning','seat']) {
    const s = makeRun('stand',p.id);
    const ledge = STAND.ledges.find(l => l.row===1 && l.kind===kind);
    s.x = ledgeX(ledge, 0); s.y = ledge.y; s.ground = ledge;
    runSteps(s,.46,0,true);
    assert.ok(s.y - ledge.y > STAND.rise);
    assert.equal(s.y - ledge.y > STAND.rise * 2, kind === 'awning');
  }
});
test('a finish freezes time, and the record keeps only the quickest replay per athlete', () => {
  const s = makeRun('beach','darryl');
  assert.equal(recordRun({},s),false);
  runSteps(s,65);
  assert.ok(s.done);
  const elapsed = s.t;
  update(s,1,true);
  assert.equal(s.t,elapsed);
  assert.equal(s.y, BEACH.length);
  const book = {};
  assert.equal(recordRun(book,s), true);
  assert.equal(recordRun(book,s), false);
  const item = book.beach.darryl;
  assert.equal(item.time,elapsed);
  assert.equal(ghostAt(item,0).y,0);
  assert.ok(ghostAt(item,elapsed/2).y>0);
  assert.equal(ghostAt(item,elapsed+1),null);
  assert.equal(formatTime(15.536),'15.54');
});
