export const ENTRANTS = [
  { id: 'ned', name: 'Ned Glover', position: 'Fullback', hands: 88, speed: 58, read: 76, description: 'Safe hands. Can get caught chasing a kick that skips away.' },
  { id: 'taz', name: 'Taz Bell', position: 'Winger', hands: 55, speed: 92, read: 65, description: 'Quick off the mark. Give him room to run when the ball gets awkward.' },
  { id: 'finn', name: 'Finn Marlow', position: 'Halfback', hands: 73, speed: 70, read: 89, description: 'Reads the flight early. Good at getting a hand to a difficult ball.' },
];

export const LINEUPS = [
  { id: 'balance', name: 'Balanced side', feature: 'Finn Marlow at first receiver', attack: { carry: 63, cutout: 74, grubber: 71 }, defend: { rush: 65, drift: 69, hold: 70 } },
  { id: 'speed', name: 'Fast edges', feature: 'Taz Bell on the wing', attack: { carry: 58, cutout: 69, grubber: 80 }, defend: { rush: 63, drift: 79, hold: 59 } },
  { id: 'power', name: 'Big middle', feature: 'Lenny Rourke leads the pack', attack: { carry: 83, cutout: 62, grubber: 61 }, defend: { rush: 80, drift: 61, hold: 73 } },
];

export const CALLS = {
  attack: [
    { id: 'grubber', name: 'Grubber behind', hint: 'Kick into the space a rush leaves' },
    { id: 'cutout', name: 'Cut-out pass', hint: 'Go wide when they hold the middle' },
    { id: 'carry', name: 'Straight carry', hint: 'Punch inside a drifting edge' },
  ],
  defend: [
    { id: 'hold', name: 'Hold and cover', hint: 'Leave a player back for the grubber' },
    { id: 'rush', name: 'Rush up', hint: 'Cut off a wide pass or jam the carry' },
    { id: 'drift', name: 'Drift wide', hint: 'Stay with their outside runners' },
  ],
};

// Each row gives the attacking advantage or penalty against the defence shown.
const MATCHUPS = {
  grubber: { rush: [25, 'The rush left space behind.'], drift: [0, 'The ball had to beat the sliding edge.'], hold: [-24, 'The cover stayed back for the kick.'] },
  cutout: { rush: [-24, 'The rush shut the passing lane.'], drift: [-7, 'The drifting edge stayed with the winger.'], hold: [24, 'The middle held and left the outside open.'] },
  carry: { rush: [-19, 'The rush met the runner early.'], drift: [24, 'The edge slid off and left a gap inside.'], hold: [-4, 'The middle held its line.'] },
};

const CUP_LOOKS = {
  attack: [
    { cue: 'Their winger starts high. There’s grass behind him.', likely: 'rush', disguise: 'hold' },
    { cue: 'Their middle bunches up. Your winger has room out wide.', likely: 'hold', disguise: 'rush' },
    { cue: 'Their edge starts sliding towards touch.', likely: 'drift', disguise: 'hold' },
  ],
  defend: [
    { cue: 'Their half is deep and glances behind your line.', likely: 'grubber', disguise: 'cutout' },
    { cue: 'Their winger holds the touchline and calls for it.', likely: 'cutout', disguise: 'carry' },
    { cue: 'Their prop squares up just outside the ruck.', likely: 'carry', disguise: 'grubber' },
  ],
};

function roll(seed, slot) {
  let value = (seed ^ Math.imul(slot + 1, 0x9e3779b9)) >>> 0;
  value = Math.imul(value ^ (value >>> 16), 0x21f0aaad);
  value = Math.imul(value ^ (value >>> 15), 0x735a2d97);
  return ((value ^ (value >>> 15)) >>> 0) / 4294967296;
}

export function createGame(mode, option, seed) {
  const unsignedSeed = seed >>> 0;
  const options = LINEUPS;
  return {
    mode, option: options.some(item => item.id === option) ? option : options[0].id,
    seed: unsignedSeed, plays: [], score: [0, 0], winner: null,
    drawWinner: roll(unsignedSeed, 90) < .5 ? 'home' : 'away', decider: null,
  };
}

export function nextPlay(game) {
  if (game.winner) return null;
  const index = game.plays.length;
  const role = index % 2 === 0 ? 'attack' : 'defend';
  const looks = CUP_LOOKS[role];
  const look = looks[Math.floor(roll(game.seed, index * 4 + 10) * looks.length)];
  return { ...look, index, role, extra: index >= 6 };
}

function resolveCup(game, round, call) {
  const onAttack = round.role === 'attack';
  const opponentCall = roll(game.seed, round.index * 4 + 11) < .78 ? round.likely : round.disguise;
  const attack = onAttack ? call : opponentCall;
  const defence = onAttack ? opponentCall : call;
  const [advantage, reason] = MATCHUPS[attack][defence];
  const lineup = LINEUPS.find(item => item.id === game.option);
  const attackRating = onAttack ? lineup.attack[attack] : 75;
  const defenceRating = onAttack ? 73 : lineup.defend[defence];
  const execution = Math.floor(roll(game.seed, round.index * 4 + 12) * 17) - 8;
  const margin = attackRating - defenceRating + advantage + execution;
  const tryScored = margin >= 0;
  const success = onAttack === tryScored;
  const tail = advantage > 12 && tryScored || advantage < -12 && !tryScored ? '' :
    ` On that play the attacking execution was ${tryScored ? 'good enough to finish it' : 'short of what it needed'}.`;
  return {
    role: round.role, call, round, opponentCall, success, attack, defence, tryScored,
    title: tryScored ? (onAttack ? 'Brollys try!' : 'Redcliffe try') : (onAttack ? 'Redcliffe held on' : 'Try saved!'),
    points: tryScored ? (onAttack ? [1, 0] : [0, 1]) : [0, 0], detail: reason + tail,
  };
}

export function play(game, call) {
  const round = nextPlay(game);
  if (!round || !CALLS[round.role].some(action => action.id === call)) return game;
  const result = resolveCup(game, round, call);
  const plays = [...game.plays, result];
  const score = game.score.map((points, index) => points + result.points[index]);
  const level = score[0] === score[1];
  const finished = plays.length === 8 || (plays.length === 6 && !level);
  const winner = finished ? level ? game.drawWinner : score[0] > score[1] ? 'home' : 'away' : null;
  const decider = !finished ? null : level ? 'draw' : plays.length === 8 ? 'extra' : 'score';
  return { ...game, plays, score, winner, decider };
}
