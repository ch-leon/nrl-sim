// Four chosen looks in four preview kits. Pass one of the eight kit names as
// a second argument to put the whole group in that kit.
import { resolve, dirname } from 'node:path';
import { mkdirSync, writeFileSync } from 'node:fs';
import art from './art.mjs';
import {
  facings,
  headStyles,
  headSample,
  playerView,
  uniformFrame,
  lineup,
  defaultKits,
  selectedKit,
  slug,
} from './samples.mjs';
import { save } from './png.mjs';
const {
  squad,
  strips,
  drawPlayer,
  frame,
  labels,
  lengths,
  trial,
  PixelBuffer,
  ball,
  portrait,
  shirt,
  icon,
  iconNames,
  palette,
  flipped,
  X,
  Y,
  WIDTH,
  HEIGHT,
  releaseTick,
  caughtTick,
  strikeTick,
  groundTick,
  impactTick,
} = art;
const root = resolve(process.argv[2] ?? 'assets');
const chosen = selectedKit(process.argv[3]);
const json = (path, value) => {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(value, null, 2) + '\n');
};
function sheet(cells, columns, file) {
  const { w, h } = cells[0],
    rows = Math.ceil(cells.length / columns);
  const b = new PixelBuffer(w * columns, h * rows);
  cells.forEach((cell, k) => {
    if (cell.w !== w || cell.h !== h) throw new Error('Cells differ in ' + file);
    b.blit(cell, (k % columns) * w, Math.floor(k / columns) * h);
  });
  save(resolve(root, file), b);
  return { file, cell: [w, h], columns, rows, count: cells.length };
}
const kits = strips.map(s => ({
  name: s.name,
  pattern: s.kit.pattern,
  rgb: Object.fromEntries(
    Object.entries({ shirt: s.kit.jersey, trim: s.kit.trim, piping: s.piping, shorts: s.shorts }).map(([k, c]) => [
      k,
      '#' + c.toString(16).padStart(6, '0'),
    ]),
  ),
}));
const data = {
  version: 1,
  description: 'NRL Sim • original three-quarter movement study',
  unit: 'local source pixels from the top left, positive Y down. Index zero is the first frame.',
  samplesPerSecond: 20,
  scaleToWorld: 0.25,
  events: { releaseTick, caughtTick, strikeTick, groundTick, impactTick },
  stage: { size: [art.SW, art.SH], ground: art.GROUND },
  actors: [],
  kits,
  turns: {
    ...sheet(
      facings.flatMap(f => headStyles.map((_, i) => headSample(i, f))),
      headStyles.length,
      'cards/head-turns.png',
    ),
    byColumn: headStyles,
    byRow: facings,
  },
  lineup: {
    ...sheet(
      strips.map((s, i) => uniformFrame(lineup[i], s)),
      4,
      'cards/kit-lineup.png',
    ),
    anchor: [X, Y],
    labels: strips.map((s, i) => ({ actor: lineup[i].label, kit: s.name })),
  },
  playerViews: {
    ...sheet(
      facings.flatMap(f => squad.map((_, i) => playerView(i, f, chosen))),
      squad.length,
      'cards/player-views.png',
    ),
    byColumn: squad.map((p, i) => ({ actor: p.label, kit: (chosen ?? strips[defaultKits[i]]).name, number: i + 1 })),
    byRow: facings,
    anchor: [X / 2, Y / 2],
    scaleToWorld: 0.5,
  },
  portraits: {
    ...sheet(
      strips.flatMap(s => squad.map(p => portrait(p, s))),
      4,
      'cards/portraits.png',
    ),
    byColumn: squad.map(p => p.label),
    byRow: strips.map(s => s.name),
  },
  shirts: {
    ...sheet(
      strips.map(s => shirt(s, squad[0])),
      4,
      'cards/shirts.png',
    ),
    labels: strips.map(s => s.name),
  },
  icons: {
    ...sheet(
      iconNames.map(name => icon(name, palette(squad[0].look, strips[0]))),
      6,
      'cards/equipment.png',
    ),
    labels: iconNames,
  },
};
// Entries for a flying ball refer to a separate sheet. Its placement can be
// outside the player frame. The hand-held ball is part of the foreground arm.
const balls = [],
  ballIndices = new Map();
function flight({ centre, angle }) {
  const left = Math.floor(centre[0]) - 24,
    top = Math.floor(centre[1]) - 24;
  const local = [centre[0] - left, centre[1] - top];
  const key = [...local, angle].join('|');
  if (!ballIndices.has(key)) {
    const b = new PixelBuffer(48, 48);
    ball(b, local, angle);
    ballIndices.set(key, balls.length);
    balls.push(b);
  }
  return { centre, angle, cell: ballIndices.get(key), topLeft: [left, top] };
}
for (const [i, p] of squad.entries()) {
  const s = chosen ?? strips[defaultKits[i]];
  const folder = slug(p.label) + '-' + slug(s.name);
  const entry = { player: p, kit: s.name, anchor: [X, Y], clips: {}, match: {} };
  const defenderKit = strips[s === strips[1] ? 5 : 1];
  for (const [a, n] of Object.entries(lengths)) {
    const primary = [],
      secondary = [],
      cues = [];
    let otherName;
    for (let k = 0; k < n; k++) {
      const fr = frame(p, a, k),
        pose = fr.pose;
      const cue = {
        beat: fr.beat,
        hip: pose.hip,
        neck: pose.neck,
        nearWrist: pose.a.wrist,
        farWrist: pose.b.wrist,
        nearAnkle: pose.near.ankle,
        farAnkle: pose.far.ankle,
        presentationShift: art.stageShift(a, fr),
      };
      primary.push(drawPlayer(p, s, pose));
      if (pose.grip) cue.held = pose.grip;
      if (fr.air) cue.flight = flight(fr.air);
      if (fr.other) {
        const { player, pose, gap } = fr.other;
        otherName = player.label;
        secondary.push(flipped(drawPlayer(player, defenderKit, pose)));
        cue.defenderOffset = [gap, 0];
      }
      if (fr.fx) cue.effect = fr.fx;
      cues.push(cue);
    }
    const clip = {
      ...sheet(primary, 6, folder + '/' + a + '.png'),
      title: labels[a],
      loop: ['run', 'carry', 'idle'].includes(a),
      cues,
    };
    if (secondary.length)
      clip.defender = {
        ...sheet(secondary, 6, folder + '/wrap-defender.png'),
        anchor: [WIDTH - X, Y],
        player: otherName,
        kit: defenderKit.name,
        facing: 'left',
        drawAfter: 'carrier',
      };
    entry.clips[a] = clip;
    if (a === 'run' || a === 'carry') {
      entry.match[a] = [4, 2].map(divisor => {
        const poses = Array.from({ length: n }, (_, k) => trial(p, s, k, divisor, a === 'carry'));
        return {
          ...sheet(poses, 6, folder + '/' + a + '-' + WIDTH / divisor + '.png'),
          anchor: [X / divisor, Y / divisor],
          scaleToWorld: divisor / 4,
        };
      });
    }
  }
  // Sheet references in every JSON file are relative to the export root.
  json(resolve(root, folder, 'poses.json'), entry);
  data.actors.push({ label: p.label, kit: s.name, file: folder + '/poses.json' });
  console.log(folder);
}
data.flight = sheet(balls, 6, 'cards/ball-flight.png');
json(resolve(root, 'index.json'), data);
console.log('Exported to', root);
