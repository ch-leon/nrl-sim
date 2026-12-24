import { expect, it } from 'vitest';
import { resolveKits } from '../../../src/art/match/kitClash';
import { appearanceFor } from '../../../src/art/prototype/player';
import { bout, readLabel, rivalSkill, spark } from '../../../src/match/biff/fixture';
import { sideSheet } from '../../../src/match/balance/measure';
import type { Scuffle } from '../../../src/match/league/scuffle';

const home = sideSheet('H', {rating:60});
const away = sideSheet('A', {rating:60});
const prompt:Scuffle = {
  tick:50, offender:'home', cause:'ruck', automatic:'home',
  home:{key:'bench', name:'Interchange', strength:50, energy:.8},
  away:{key:'ace', name:'Captain', strength:60, energy:.7},
};

it('puts an away coach on the left with the natural build and correct clash strip', () => {
  const sheets = {
    home:{...home, bench:[{id:'bench', name:'Interchange', position:'prop' as const, appearanceKey:'red'}]},
    away:{...away, colors:home.colors, roster:[{id:'ace', name:'Captain', position:'prop' as const}]},
  };
  const {fight,kits,winner,result} = bout({
    ...sheets, side:'away', prompt,
    club:{clubId:away.clubId, squad:[{id:'ace', name:'Captain', position:'halfback', appearanceKey:'gold'}]},
  });
  const strips = resolveKits(sheets.home,sheets.away);
  expect(kits).toEqual([strips.away,strips.home]);
  expect(fight.you.profile).toMatchObject({...appearanceFor('gold','halfback'), name:'Captain'});
  expect(fight.cpu.profile).toMatchObject({...appearanceFor('red','prop'), name:'Interchange'});
  expect(winner('win')).toBe('away');
  expect(winner('loss')).toBe('home');
  expect(winner('draw')).toBe('draw');
  expect(result(prompt.automatic)).toBe('loss');
});

it('uses the incident identity even on a sheet without a roster', () => {
  const {fight,winner,result} = bout({home,away,side:'home',prompt});
  expect(fight.you.profile.name).toBe('Interchange');
  for (const team of ['home','away','draw'] as const) expect(winner(result(team))).toBe(team);
});

it('tells the coach whose foul set it off, from either side', () => {
  expect(spark(prompt,'home')).toBe('You started it at the ruck');
  expect(spark(prompt,'away')).toBe('They started it at the ruck');
  expect(spark({...prompt, cause:'high'},'home')).toBe('Your high shot set it off');
  expect(spark({...prompt, cause:'big-hit'},'away')).toBe('Their big hit set it off');
});

it('makes a better rival harder to read, and says so on his card', () => {
  const stats = (n:number) => ({speed:n, strength:n, stamina:n, handling:n, kicking:n, footyIQ:n});
  const meet = (n:number, demo = false) => bout({
    home:{...home, roster:[{id:'bench', name:'Interchange', position:'prop', stats:stats(90)}]},
    away:{...away, roster:[{id:'ace', name:'Captain', position:'prop', stats:stats(n)}]}, side:'home', prompt, demo,
  });
  expect([30, 38, 55, 72, 95].map(rivalSkill)).toEqual([0, 0, .5, 1, 1]);
  expect(meet(40).fight.cpu.profile.skill).toBeLessThan(meet(70).fight.cpu.profile.skill);
  expect(meet(55).fight.cpu.profile.skill).toBe(.5);
  expect(meet(40).read).toBe('2★ Easy to read');
  expect(meet(60).read).toBe('3½★ Gives a bit away');
  expect(meet(72).read).toBe(readLabel(72));
  expect(readLabel(72)).toBe('4½★ Hard to read');
  // Your own man's rating is no help or hindrance.
  expect(meet(40).fight.you.profile.skill).toBe(.5);
  // The launch demo, and a lab sheet with only team ratings, keep the middling rival.
  expect(meet(90, true)).toMatchObject({read:'', fight:{cpu:{profile:{skill:.5}}}});
  expect(bout({home, away, side:'home', prompt})).toMatchObject({read:'', fight:{cpu:{profile:{skill:.5}}}});
});
