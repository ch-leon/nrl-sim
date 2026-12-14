import { back, choose, house, next, start, type Game } from '../domain/fair';
import { isSettled, receipt } from '../domain/ledger';
import { advance, call } from '../events/joust';

export const KEY = 'knights-tourney.v1.slot.1';

// Catch accidental edits, including a changed decision that happened to earn the same stars.
// This checksum is for corruption detection. The rules below independently verify the game.
function checksum(game: Game): number {
  const text = JSON.stringify(game);
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 0x01000193);
  return hash >>> 0;
}

function same(actual: Game, expected: Game): boolean {
  const keys = Object.keys(expected) as (keyof Game)[];
  return Object.keys(actual).length === keys.length
    && keys.every(k => k === 'wins' || actual[k] === expected[k])
    && Array.isArray(actual.wins) && actual.wins.length === expected.wins.length
    && expected.wins.every((won, i) => actual.wins[i] === won);
}

function preparing(g: Game): boolean {
  return g.stage === 'gate' || g.stage === 'courier' || g.stage === 'entry';
}

// Reconstruct a legal route, including Back and changes of mind before the entry is locked.
function setup(from: Game, to: Game): Game {
  // If already at the courier or entry, make any selection before returning to the gate.
  let g = from.stage === 'gate' ? from : choose(from, to);
  if (g.name !== to.name || g.color !== to.color) {
    while (g.stage !== 'gate') g = back(g);
    g = house(g, to.name, to.color);
  }
  if (g.hero !== to.hero || g.plan !== to.plan || g.errand !== to.errand) {
    g = choose(next(g), to);
  }
  if (to.stage === 'gate' || (to.stage === 'courier' && g.stage === 'entry')) {
    while (g.stage !== to.stage) g = back(g);
  }
  while (preparing(g) && g.stage !== to.stage) g = next(g);
  return g;
}

// On load, replay from the original seed. On write, also require a legal continuation
// of the saved checkpoint. A skipped frame may hide advances, never a different call.
function verify(from: Game, to: Game): void {
  if (!Number.isSafeInteger(to.generation) || to.generation < 1 || from.generation !== to.generation) {
    throw new Error('Invalid house generation');
  }
  if (!Number.isSafeInteger(to.revision)) throw new Error('Invalid revision');
  let g = preparing(from) ? setup(from, to) : from;
  let skipped = 0;
  if (g.stage === 'live') {
    const tick = (time: number) => {
      skipped += Math.max(0, time - g.elapsed - 1); // at most one advance per ms
      g = advance(g, time);
    };
    if (g.call === null && to.call !== null) {
      if (to.callAt === null) throw new Error('Missing call time');
      tick(to.callAt);
      g = call(g, to.call);
    }
    tick(to.elapsed);
  }
  if (g.stage === 'result' && (to.stage === 'winter' || to.stage === 'spring')) g = next(g);
  if (g.stage === 'winter' && to.stage === 'spring') g = next(g);
  const extra = to.revision - g.revision;
  // Before entry, a detour can use two or more steps. One extra step needs either
  // an intermediate edit to a changed field or a skipped live frame.
  const edited = from.name !== g.name || from.color !== g.color
    || from.hero !== g.hero || from.plan !== g.plan || from.errand !== g.errand;
  if (extra < 0 || (extra > skipped && (!preparing(from) || (extra === 1 && !edited)))
    || !same(to, { ...g, revision: to.revision })) throw new Error('Invalid fair checkpoint');
}

export function read(storage: Storage): Game | null {
  const encoded = storage.getItem(KEY);
  if (encoded === null) return null;
  const slot = JSON.parse(encoded);
  if (slot?.version !== 1 || !slot.game || Object.keys(slot).length !== 4
    || slot.checksum !== checksum(slot.game)) throw new Error('Unsupported or damaged fair save');
  verify({ ...start(slot.game.seed), generation: slot.game.generation }, slot.game);
  const expected = isSettled(slot.game) ? receipt(slot.game) : null;
  if (JSON.stringify(slot.receipt) !== JSON.stringify(expected)) throw new Error('Invalid fair receipt');
  return slot.game;
}

function current(storage: Storage, prev: Game | null): Game | null {
  const saved = read(storage);
  if (saved === null ? prev !== null : prev === null || !same(prev, saved)) {
    throw new Error('Another session changed this fair');
  }
  return saved;
}

// One setItem replaces the whole slot. Never remove the last good save before a retry.
function replace(storage: Storage, game: Game): void {
  const settled = isSettled(game) ? receipt(game) : null;
  storage.setItem(KEY, JSON.stringify({ version: 1, game, checksum: checksum(game), receipt: settled }));
}

export function write(storage: Storage, prev: Game | null, updated: Game): void {
  const saved = current(storage, prev);
  if (saved && same(updated, saved)) return;
  verify(saved ?? start(updated.seed), updated);
  replace(storage, updated);
}

export function restart(storage: Storage, prev: Game, seed: number): Game {
  const saved = current(storage, prev);
  if (saved?.stage !== 'spring') throw new Error('Finish the fair before starting again');
  const generation = saved.generation + 1;
  if (!Number.isSafeInteger(generation)) throw new Error('House generation exhausted');
  const fresh = { ...start(seed), generation };
  replace(storage, fresh);
  return fresh;
}
