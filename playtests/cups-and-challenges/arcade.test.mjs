import assert from 'node:assert/strict';
import test from 'node:test';
import { PUBS, aimCatch, callBack, createCatch, createCrawl, nextKick, startKick, takeCatch, tickCatch, tickCrawl, walkTo } from './arcade.mjs';

function lineUp(entrant) {
  let game = startKick(createCatch(entrant, 42));
  game = aimCatch(game, game.kick.drop);
  return tickCatch(game, game.kick.duration - .1);
}

test('a well-positioned receiver can catch, while early hands or standing wide fail', () => {
  const ready = lineUp('ned');
  assert.equal(takeCatch(ready).last.caught, true);
  assert.equal(takeCatch(startKick(createCatch('ned', 42))).last.reason, 'early');
  const started = startKick(createCatch('ned', 42));
  const wide = tickCatch(aimCatch(started, started.kick.drop + 65), started.kick.duration - .1);
  assert.equal(takeCatch(wide).last.reason, 'position');
});

test('speed closes space faster and hands allow a wider timing window', () => {
  const ned = startKick(createCatch('ned', 42));
  const taz = startKick(createCatch('taz', 42));
  assert.ok(tickCatch(aimCatch(taz, 560), .5).receiver > tickCatch(aimCatch(ned, 560), .5).receiver);
  const early = game => tickCatch(aimCatch(game, game.kick.drop), game.kick.duration - .33);
  assert.equal(takeCatch(early(ned)).last.caught, true);
  assert.equal(takeCatch(early(taz)).last.reason, 'early');
});

test('five kicked balls settle once each and playing again reproduces the kicks', () => {
  const run = () => {
    let game = createCatch('finn', 77);
    for (let index = 0; index < 5; index++) {
      game = startKick(game);
      game = tickCatch(game, game.kick.duration + 1);
      assert.equal(game.results.length, index + 1);
      assert.equal(takeCatch(game), game);
      game = nextKick(game);
    }
    return game;
  };
  assert.equal(run().phase, 'finished');
  assert.equal(run().results.filter(result => result.caught).length, 0);
  assert.deepEqual(run().results, run().results);
});

test('a straggler stops while the rest keep walking, then can rejoin individually', () => {
  let crawl = walkTo(createCrawl(), PUBS[1].id);
  for (let tick = 0; tick < 60 && !crawl.crew.some(member => member.snag); tick++) crawl = tickCrawl(crawl, .1);
  const straggler = crawl.crew.find(member => member.snag);
  assert.ok(straggler);
  const other = crawl.crew.find(member => member.id !== straggler.id && !member.snag);
  const later = tickCrawl(crawl, .18);
  assert.equal(later.crew.find(member => member.id === straggler.id).x, straggler.x);
  assert.ok(later.crew.find(member => member.id === other.id).x > other.x);
  assert.equal(callBack(later, straggler.id).crew.find(member => member.id === straggler.id).snag, null);
});

test('the four-stop route and all six aboard win, a deadline reports partial progress', () => {
  let crawl = createCrawl();
  assert.equal(walkTo(crawl, 'bus'), crawl);
  for (const stop of [...PUBS, { id: 'bus' }]) {
    crawl = walkTo(crawl, stop.id);
    for (let tick = 0; tick < 100; tick++) {
      const straggler = crawl.crew.find(member => member.snag);
      if (straggler) crawl = callBack(crawl, straggler.id);
      crawl = tickCrawl(crawl, .1);
      if (crawl.stamps.includes(stop.id) || crawl.outcome) break;
    }
  }
  assert.equal(crawl.outcome, 'won');
  assert.equal(crawl.crew.filter(member => member.aboard).length, 6);
  assert.equal(crawl.stamps.length, 4);
  const late = tickCrawl(walkTo(createCrawl(), PUBS[0].id), 100);
  assert.equal(late.outcome, 'late');
  assert.equal(late.crew.filter(member => member.aboard).length, 0);
  assert.equal(tickCrawl(late, 1), late);
});
