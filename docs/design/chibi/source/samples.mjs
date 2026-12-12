// Shared sample choices for the art board, brief, sheets and editable timelines.
import art from './art.mjs';
const { strips, squad, drawPlayer, viewHead, palette, pitchPose, pitchPlayer } = art;
export const facings = ['front', 'side', 'back'];
export const headStyles = [
  'short',
  'buzz',
  'mullet',
  'headgear',
  'headband',
  'curls',
  'braids',
  'mohawk',
  'bald',
  'ponytail',
  'flatTop',
];
export const defaultKits = [0, 1, 2, 5];
export const lineup = [0, 1, 2, 3, 1, 0, 3, 2].map(i => squad[i]);
export function selectedKit(name) {
  if (!name) return;
  const kit = strips.find(s => s.name.toLowerCase() === name.toLowerCase());
  if (!kit) throw new Error('Kit must be one of ' + strips.map(s => s.name).join(', '));
  return kit;
}
export const slug = s => s.toLowerCase().replaceAll(' ', '-');
export function headSample(i, facing) {
  const look = { ...squad[[0, 1, 0, 3, 2, 1, 2, 3, 0, 1, 0][i]].look, head: headStyles[i] };
  return viewHead(look, palette(look, strips[0]), 'drive', 0, facing);
}
export function uniformFrame(player, strip) {
  const pose = pitchPose(player, {
    who: player.id,
    action: 'idle',
    frame: 0,
    strideFrame: -1,
    facing: 'front',
    left: false,
    possession: false,
  });
  pose.expression = player.look.beard ? 'set' : 'smile';
  return drawPlayer(player, strip, pose);
}
export function playerView(i, facing, strip = strips[defaultKits[i]]) {
  const player = { ...squad[i], look: { ...squad[i].look, number: i + 1 } };
  return pitchPlayer(player, strip, {
    who: player.id,
    action: 'carry',
    frame: 0,
    strideFrame: 0,
    facing,
    left: false,
    possession: true,
  });
}
