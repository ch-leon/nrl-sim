import { ENTRANTS } from './rules.mjs';

const move = (from, to, distance) => from < to ? Math.min(to, from + distance) : Math.max(to, from - distance);
const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
const KICKS = [
  { name: 'Hanging bomb', drop: 422, duration: 3.6, bend: 16, arc: 136, pressure: .13 },
  { name: 'Crosswind bomb', drop: 546, duration: 3.35, bend: -89, arc: 125, pressure: .19 },
  { name: 'Spiral bomb', drop: 216, duration: 3.7, bend: 82, arc: 138, pressure: .14 },
  { name: 'Short chip', drop: 326, duration: 2.9, bend: -13, arc: 87, pressure: -.04 },
  { name: 'End over end', drop: 473, duration: 3.25, bend: 60, arc: 117, pressure: .06 },
];
const KICK_COUNT = KICKS.length;
const START_X = 355;

export function createCatch(option, seed) {
  const entrant = ENTRANTS.find(player => player.id === option) ?? ENTRANTS[0];
  return { entrant, seed: seed >>> 0, phase: 'ready', results: [], last: null, kick: null, elapsed: 0, receiver: START_X, target: START_X };
}

export function startKick(game) {
  if (game.phase !== 'ready') return game;
  const index = game.results.length;
  const order = game.seed % 2 ? 2 : 3;
  const kick = KICKS[((game.seed >>> 1) % KICK_COUNT + index * order) % KICK_COUNT];
  return { ...game, phase: 'live', kick, elapsed: 0, receiver: START_X, target: START_X };
}

export function aimCatch(game, x) {
  return game.phase === 'live' && Number.isFinite(x) ? { ...game, target: clamp(x, 72, 573) } : game;
}

export function handWindow(game) {
  return .17 + game.entrant.hands * .002;
}

export function catchCue(game) {
  if (game.phase !== 'live') return { landing: false, now: false, aligned: false };
  return {
    landing: game.elapsed >= Math.max(.55, 3.4 - game.entrant.read * .029),
    now: game.elapsed >= game.kick.duration - handWindow(game),
    aligned: Math.abs(game.receiver - game.kick.drop) <= 10 + game.entrant.hands * .18,
  };
}

function settleCatch(game, reason) {
  const last = { caught: reason === 'clean', reason, name: game.kick.name, kick: game.kick, receiver: game.receiver, elapsed: game.elapsed };
  const results = [...game.results, last];
  return { ...game, phase: results.length === KICK_COUNT ? 'finished' : 'result', results, last };
}

export function takeCatch(game) {
  if (game.phase !== 'live') return game;
  const cue = catchCue(game);
  if (!cue.now) return settleCatch(game, 'early');
  if (!cue.aligned) return settleCatch(game, 'position');
  if (game.elapsed > game.kick.duration + game.kick.pressure) return settleCatch(game, 'chaser');
  return settleCatch(game, 'clean');
}

export function tickCatch(game, delta) {
  if (game.phase !== 'live' || delta <= 0) return game;
  const receiver = move(game.receiver, game.target, delta * (52 + 1.37 * game.entrant.speed));
  const elapsed = game.elapsed + delta;
  const updated = { ...game, elapsed, receiver };
  return elapsed >= game.kick.duration + .24 ? settleCatch(updated, 'late') : updated;
}

export function nextKick(game) {
  return game.phase === 'result' ? { ...game, phase: 'ready', kick: null, elapsed: 0, receiver: START_X, target: START_X } : game;
}

export const PUBS = [
  { id: 'royal', name: 'The Royal', sign: 'ROYAL', x: 120, shirt: '#a87853' },
  { id: 'railway', name: 'Railway Arms', sign: 'RAILWAY', x: 238, shirt: '#557b79' },
  { id: 'club', name: 'Club Hotel', sign: 'CLUB HOTEL', x: 367, shirt: '#a35f52' },
  { id: 'crown', name: 'The Crown', sign: 'THE CROWN', x: 500, shirt: '#817195' },
];
export const BUS = { id: 'bus', name: 'Club bus', x: 585 };

const SQUAD = [
  { id: 'finn', name: 'Finn', color: '#c48b62', speed: 66, traps: [{ x: 307, title: 'Holding the door', notice: 'Finn got stuck holding the door for half the town.' }] },
  { id: 'taz', name: 'Taz', color: '#df8151', speed: 83, traps: [{ x: 159, title: 'Karaoke', notice: 'Taz heard karaoke and grabbed the mic.' }, { x: 463, title: 'Karaoke again', notice: 'Taz found a second karaoke machine.' }] },
  { id: 'ned', name: 'Ned', color: '#71a5b0', speed: 59, traps: [{ x: 271, title: 'Pub dog', notice: 'Ned stopped to pat a very good pub dog.' }] },
  { id: 'lenny', name: 'Lenny', color: '#c58aaf', speed: 57, traps: [{ x: 197, title: 'Free chips', notice: 'Lenny spotted someone handing out free chips.' }] },
  { id: 'gaz', name: 'Gaz', color: '#95a260', speed: 62, traps: [{ x: 396, title: 'Arm wrestle', notice: 'Gaz got talked into an arm wrestle.' }] },
  { id: 'mick', name: 'Big Mick', color: '#d6ab51', speed: 54, traps: [{ x: 536, title: 'Meat raffle', notice: 'Big Mick went back inside to call the meat raffle.' }] },
];

export function createCrawl() {
  return {
    clock: 44, destination: null, stamps: [], outcome: null, cooldown: 0,
    notice: 'Pick the first pub to get everyone moving.',
    crew: SQUAD.map((member, index) => ({ ...member, x: 41 - index * 3, snag: null, nextTrap: 0, aboard: false })),
  };
}

export function walkTo(crawl, destination) {
  const stop = destination === 'bus' && crawl.stamps.length === PUBS.length ? BUS : PUBS.find(pub => pub.id === destination);
  if (crawl.outcome || !stop || crawl.destination?.id === stop.id) return crawl;
  return { ...crawl, destination: stop, notice: `Heading to ${stop.name}.` };
}

export function callBack(crawl, memberId) {
  const member = crawl.crew.find(person => person.id === memberId);
  if (crawl.outcome || crawl.cooldown > 0 || !member?.snag) return crawl;
  const crew = crawl.crew.map(person => person === member ? { ...member, snag: null } : person);
  return { ...crawl, crew, cooldown: .7, notice: `${member.name} heard you and is catching up.` };
}

export function tickCrawl(crawl, delta) {
  if (crawl.outcome || !crawl.destination || delta <= 0) return crawl;
  const time = Math.min(delta, crawl.clock);
  const clock = Math.max(0, crawl.clock - delta);
  const cooldown = Math.max(0, crawl.cooldown - delta);
  const { destination } = crawl;
  let notice = crawl.notice;
  const crew = crawl.crew.map(person => {
    if (person.aboard || person.snag) return person;
    const x = move(person.x, destination.x, time * person.speed);
    const trap = person.traps[person.nextTrap];
    if (trap && person.x < trap.x && x >= trap.x) {
      notice = trap.notice;
      return { ...person, x: trap.x, snag: trap.title, nextTrap: person.nextTrap + 1 };
    }
    return { ...person, x, aboard: destination.id === 'bus' && x === destination.x };
  });
  const stamped = destination.id !== 'bus' && !crawl.stamps.includes(destination.id) && crew.filter(person => !person.snag && Math.abs(person.x - destination.x) <= 5).length >= 3;
  const stamps = stamped ? [...crawl.stamps, destination.id] : crawl.stamps;
  if (stamped) notice = stamps.length === PUBS.length ? 'Four stamps! Get the squad to the club bus.' : `Stamped at ${destination.name}.`;
  const outcome = crew.every(person => person.aboard) ? 'won' : clock <= 0 ? 'late' : null;
  return { ...crawl, clock, cooldown, crew, stamps, outcome, notice };
}
