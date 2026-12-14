import assert from 'node:assert/strict';
import test from 'node:test';
import { CALLS, createGame, nextPlay, play } from './rules.mjs';

test('three sets per side alternate and clear winners stop after regulation', () => {
  let found;
  for (let seed = 1; seed < 160 && !found; seed++) {
    let game = createGame('cup', 'speed', seed);
    for (let index = 0; index < 6; index++) {
      assert.equal(nextPlay(game).role, index % 2 === 0 ? 'attack' : 'defend');
      game = play(game, index % 2 === 0 ? 'grubber' : 'rush');
    }
    if (game.score[0] !== game.score[1]) found = game;
  }
  assert.ok(found?.winner);
  assert.equal(nextPlay(found), null);
  assert.equal(found.plays.length, 6);
  assert.ok(found.plays.every(({ points }) => points[0] + points[1] <= 1));
});

test('a level tie gives each side one extra set, then a saved draw order decides another tie', () => {
  let found;
  for (let seed = 1; seed < 260 && !found; seed++) {
    let game = createGame('cup', 'balance', seed);
    for (let index = 0; index < 6; index++) game = play(game, index % 2 === 0 ? 'carry' : 'hold');
    if (game.score[0] !== game.score[1]) continue;
    assert.equal(nextPlay(game).role, 'attack');
    assert.equal(nextPlay(game).extra, true);
    game = play(game, 'carry');
    assert.equal(nextPlay(game).role, 'defend');
    game = play(game, 'hold');
    assert.equal(nextPlay(game), null);
    assert.ok(game.winner);
    if (game.score[0] === game.score[1]) found = game;
  }
  assert.ok(found);
  assert.equal(found.winner, found.drawWinner);
  assert.equal(found.decider, 'draw');
});

test('each counter can turn a set and unsupported choices leave it open', () => {
  let witnessed = false;
  for (let seed = 1; seed <= 100; seed++) {
    const game = createGame('cup', 'speed', seed);
    assert.equal(play(game, 'hold'), game);
    const outcomes = CALLS.attack.map(({ id }) => play(game, id).plays[0]);
    assert.equal(new Set(outcomes.map(result => result.opponentCall)).size, 1);
    if (outcomes.some(x => x.points[0]) && outcomes.some(x => !x.points[0])) witnessed = true;
  }
  assert.ok(witnessed);
});
