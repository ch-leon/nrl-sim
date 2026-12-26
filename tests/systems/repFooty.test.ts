import { expect, it } from 'vitest';
import type { GameState, Player } from '../../src/core/state';
import { REP_SIDES, type RepSide } from '../../src/data/repFooty';
import { ownLeague } from '../../src/systems/sponsorFixture';
import { playRepMatch, repDeparture, repMatchJob, repSide, selectRepTeams, type RepPick } from '../../src/systems/repFooty';
import { acceptLeagueEntry, previewLeagueEntry } from '../../src/systems/leagueEntry';
import { repDuty, withRepDuty } from '../../src/systems/repDuty';
import { awayPlayerIds } from '../../src/systems/playerAvailability';
import { possibleTravellers } from '../helpers/repAllocation';
import { leagueSlotState } from '../helpers/leagueSlot';

async function week() {
  const opening = await leagueSlotState();
  const offer = previewLeagueEntry(opening, opening.competitions!.world!.divisions[0]!.id);
  if (!offer.ok) throw new Error(offer.message);
  const accepted = acceptLeagueEntry(opening, offer.preview);
  if (!accepted.ok) throw new Error(accepted.message);
  const s = accepted.state;
  s.season = 2;
  s.week = 9;
  s.weather = 'rain';
  for (const instance of s.competitions!.instances) instance.season = s.season;
  return s;
}

function clubs(s: GameState) {
  const rivals = ownLeague(s)!.entrantIds.filter(id => id !== s.clubId);
  return [s.clubId, ...rivals].map(id => ({
    id, squad: id === s.clubId ? s.squad : s.league.clubs.find(c => c.id === id)!.squad!,
  }));
}

function legal(s: GameState, picks: RepPick[]) {
  expect(new Set(picks.map(p => p.playerId)).size).toBe(picks.length);
  const division = clubs(s);
  for (const pick of picks) {
    expect(repSide(pick.playerId)).toBe(pick.side);
    expect(division.find(c => c.id === pick.clubId)?.squad.some(p => p.id === pick.playerId)).toBe(true);
  }
  for (const side of REP_SIDES) {
    const n = picks.filter(p => p.side === side).length;
    expect(n).toBeGreaterThanOrEqual(9);
    expect(n).toBeLessThanOrEqual(13);
  }
  for (const { id, squad } of division) {
    const n = picks.filter(p => p.clubId === id).length;
    expect(n).toBeLessThanOrEqual(4);
    if (n) expect(squad.length - n).toBeGreaterThanOrEqual(13);
  }
}

function rate(p: Player, rating: number) {
  for (const key of Object.keys(p.stats) as (keyof Player['stats'])[]) p.stats[key] = rating;
}

/** Make a field with known club allowances, all at the same position. */
function field(s: GameState, sizes: number[], side: (club: number, slot: number) => RepSide) {
  const template = s.squad[0]!;
  let serial = 0;
  clubs(s).forEach(({ squad }, club) => {
    const players = Array.from({ length: sizes[club]! }, (_, slot) => {
      let id: string;
      do { id = 'career-person:' + serial++; } while (repSide(id) !== side(club, slot));
      const p = { ...template, stats: { ...template.stats }, id, injuredWeeks: 0, suspendedWeeks: 0 };
      rate(p, 50);
      return p;
    });
    squad.splice(0, squad.length, ...players);
  });
}

it('pins lifetime sides across opening seeds, twins, later admissions and generated players', () => {
  expect(repSide('opening:1:au-41')).toBe('beach');
  expect(repSide('twin:opening:zz:au-41')).toBe('beach');
  expect(repSide('career-person:20')).toBe('beach');
  expect(repSide('twin:career-person:22')).toBe('bush');
  expect(repSide('generated:5')).toBe('bush');
});

it('uses the eight clubs only, ignoring names, club order, form and live simulation settings', async () => {
  const s = await week();
  const picks = selectRepTeams(s)!;
  expect(picks).toHaveLength(26);
  legal(s, picks);
  s.settings.liveRivals = true;
  s.league.clubs.reverse();
  for (const { squad } of clubs(s)) {
    squad.reverse();
    for (const p of squad) {
      p.name = 'New name';
      p.seasonStats = { season: 2, games: 4, tries: 50, tackles: 10, lineBreaks: 45 };
    }
  }
  expect(selectRepTeams(s)).toEqual(picks);
});

it('projects home recovery only and counts trips and suspensions against the fit floor', async () => {
  const s = await week();
  field(s, [16, 14, 18, 18, 18, 18, 18, 18], (_, i) => i % 2 ? 'bush' : 'beach');
  const [star, banned, away] = s.squad;
  s.facilities = [{ id: 'bay', defId: 'medicalBay', level: 1, x: 0, y: 0 }];
  for (const p of [star!, banned!, away!]) rate(p, 98);
  star!.injuredWeeks = 2;
  banned!.suspendedWeeks = 1;
  s.clubLoop.missions.out = { missionId: 'longLunch', season: 2, playerId: away!.id, playerName: away!.name,
    leftAt: 7, weeksToGo: 1, ask: null, smartsPaid: 0 };
  const rival = clubs(s)[1]!;
  rival.squad[0]!.injuredWeeks = 1;
  rival.squad.forEach(p => rate(p, 99));
  const picks = selectRepTeams(s)!;
  expect(picks.filter(p => p.clubId === s.clubId).map(p => p.playerId)).toEqual([star!.id]);
  expect(picks.some(p => p.clubId === rival.id)).toBe(false);
  expect(star!.injuredWeeks).toBe(2);
});

it('protects the only possible ninth Bush starter when a shared club is over the cap', async () => {
  const s = await week();
  field(s, [17, 17, 14, 17, 17, 17, 13, 13], (c, i) => c < 2 || (c === 2 && i === 0) ? 'bush' : 'beach');
  const shared = clubs(s)[2]!.squad;
  rate(shared[0]!, 5);
  rate(shared[1]!, 99);
  const picks = selectRepTeams(s)!;
  legal(s, picks);
  expect(picks).toHaveLength(21);
  expect(picks.some(p => p.playerId === shared[0]!.id)).toBe(true);
  expect(repMatchJob(s, picks).home.bench ?? []).toHaveLength(0);
  shared[0]!.injuredWeeks = 1;
  expect(selectRepTeams(s)).toBeNull();
});

it('breaks ties by ID and replaces one refusal without calling the coach again', async () => {
  const s = await week();
  field(s, Array(8).fill(18), (c) => c < 4 ? 'bush' : 'beach');
  s.squad.forEach(p => rate(p, 99));
  const picks = selectRepTeams(s)!;
  const ours = picks.filter(p => p.clubId === s.clubId);
  expect(ours.map(p => p.playerId)).toEqual(s.squad.map(p => p.id).sort().slice(0, 4));
  const final = repDeparture(s, picks, ours[0]!.playerId)!;
  legal(s, final);
  expect(final).toHaveLength(26);
  expect(final.filter(p => p.clubId === s.clubId)).toEqual(ours.slice(1));
  const replacement = final.find(p => !picks.includes(p))!;
  expect(replacement.side).toBe('bush');
  expect(replacement.clubId).not.toBe(s.clubId);
  expect(() => repDeparture(s, picks, replacement.playerId)).toThrow();
});

it('rechecks limits at travel, plays short and releases both teams below nine', async () => {
  const s = await week();
  field(s, [17, 17, 15, 13, 17, 17, 14, 13], c => c < 4 ? 'bush' : 'beach');
  const picks = selectRepTeams(s)!;
  const keep = picks.find(p => p.clubId === s.clubId)!.playerId;
  expect(repDeparture(s, picks, keep)).toHaveLength(18);
  const short = clubs(s)[2]!;
  short.squad.find(p => !picks.some(x => x.playerId === p.id))!.injuredWeeks = 2;
  expect(repDeparture(s, picks)!.filter(p => p.clubId === short.id)).toHaveLength(1);
  expect(repDeparture(s, picks, keep)).toBeNull();
});

it('plays a real repeatable headless match with a private seed and leaves the career untouched', async () => {
  const s = await week();
  const before = structuredClone(s);
  const picks = selectRepTeams(s)!;
  const job = repMatchJob(s, picks);
  expect(job.opts).toEqual({ seed: expect.any(Number), weather: 'rain', goldenPoint: true });
  for (const team of [job.home, job.away]) {
    expect(team.roster).toHaveLength(9);
    expect(team.bench).toHaveLength(4);
    expect(team.plays).toBeUndefined();
    expect(team.tactics).toEqual({ attack: 'balanced', defence: 'slide' });
    expect([...team.roster!, ...team.bench!].map(p => p.id).sort())
      .toEqual(picks.filter(p => p.side === team.clubId).map(p => p.playerId).sort());
  }
  const result = playRepMatch(s, picks);
  expect(result.events.length).toBeGreaterThan(0);
  expect(s).toEqual(before);
  const reload = JSON.parse(JSON.stringify(s)) as GameState;
  reload.rngSeed++;
  expect(playRepMatch(reload, selectRepTeams(reload)!)).toEqual(result);
  reload.week = 12;
  expect(repMatchJob(reload, picks).opts.seed).not.toBe(job.opts.seed);
  reload.week = 8;
  expect(() => repMatchJob(reload, picks)).toThrow();
});

it('only selects on the three dates in a supported career from season two', async () => {
  const s = await week();
  for (const week of [9, 12, 15]) expect(selectRepTeams({ ...s, week })).toHaveLength(26);
  expect(selectRepTeams({ ...s, week: 8 })).toBeNull();
  expect(selectRepTeams({ ...s, season: 1 })).toBeNull();
  expect(selectRepTeams({ ...s, pack: 'uk' })).toBeNull();
  s.competitions!.calendar!.slots.pop();
  expect(selectRepTeams(s)).toBeNull();
});

it('rejects duplicate travellers or a player assigned to the wrong side', async () => {
  const s = await week();
  const picks = selectRepTeams(s)!;
  expect(() => repMatchJob(s, [picks[1]!, ...picks.slice(1)])).toThrow('Invalid rep traveller');
  const p = picks[0]!;
  expect(() => repMatchJob(s, [{ ...p, side: 'beach' }, ...picks.slice(1)])).toThrow('Invalid rep traveller');
});

it('can move a replacement when two withdrawals compete for the last club place', async () => {
  const s = await week();
  field(s, [17, 17, 14, 17, 17, 14, 14, 14], (c, i) =>
    c < 3 || c === 7 || (c === 6 && i === 0) ? 'bush' : 'beach');
  const all = clubs(s);
  all[2]!.squad.forEach(p => rate(p, 90));
  all[6]!.squad.forEach(p => rate(p, 80));
  // Two clubs regain a fit player at departure, just as two travellers pull out.
  for (const c of [6, 7]) all[c]!.squad[1]!.injuredWeeks = 2;
  const call = selectRepTeams(s)!;
  expect(call).toHaveLength(18);
  for (const c of [6, 7]) all[c]!.squad[1]!.injuredWeeks = 0;
  for (const c of [2, 5]) {
    const club = all[c]!;
    const id = call.find(p => p.clubId === club.id)!.playerId;
    club.squad.find(p => p.id === id)!.injuredWeeks = 2;
  }
  const final = repDeparture(s, call)!;
  legal(s, final);
  expect(final.find(p => p.clubId === all[6]!.id)?.side).toBe('beach');
  expect(final.find(p => p.clubId === all[7]!.id)?.side).toBe('bush');
});

it('keeps a scarce starter over a higher-rated reserve when a teammate injury reduces the allowance', async () => {
  const s = await week();
  field(s, [17, 17, 15, 17, 17, 14, 13, 13], (c, i) => c < 2 || (c === 2 && i === 0) ? 'bush' : 'beach');
  const shared = clubs(s)[2]!;
  rate(shared.squad[0]!, 5);
  rate(shared.squad[1]!, 99);
  const call = selectRepTeams(s)!;
  expect(call).toHaveLength(19);
  shared.squad[2]!.injuredWeeks = 2;
  const final = repDeparture(s, call)!;
  legal(s, final);
  expect(final).toHaveLength(18);
  expect(final.filter(p => p.clubId === shared.id).map(p => p.playerId)).toEqual([shared.squad[0]!.id]);
  expect(repMatchJob(s, final).home.roster).toHaveLength(9);
});

it.each(REP_SIDES)('can leave a different bench gap to protect the ninth %s starter', async scarce => {
  const other = scarce === 'bush' ? 'beach' : 'bush';
  const s = await week();
  // The only nine on the scarce side have to travel. At the call their
  // opponents get 13, including two from club 1 and four from club 7.
  field(s, [13, 17, 17, 17, 15, 13, 17, 17], (c, i) =>
    c === 2 || c === 4 || (c === 1 && i < 2) || (c === 6 && i === 0) ? scarce : other);
  const all = clubs(s);
  const shared = all[1]!;
  const backup = all[7]!;
  for (const p of shared.squad) rate(p, repSide(p.id) === scarce ? 65 : 90);
  const call = selectRepTeams(s)!;
  expect(call).toHaveLength(22);
  // Three non-travellers get injured. The shared club can now send three,
  // the backup club two. Of the seven fixed picks per side, none can move.
  for (const [club, lost] of [[shared, 1], [backup, 2]] as const) {
    const home = club.squad.filter(p => !call.some(q => q.playerId === p.id));
    for (const player of home.slice(0, lost)) player.injuredWeeks = 2;
  }
  const final = repDeparture(s, call)!;
  expect(final).toHaveLength(19);
  legal(s, final);
  expect(final.filter(p => p.side === scarce)).toHaveLength(9);
  expect(final.filter(p => p.clubId === shared.id && p.side === other)).toHaveLength(1);
  expect(final.filter(p => p.clubId === backup.id)).toHaveLength(2);
  expect(repDeparture(s, call)).toEqual(final);
});

it('matches an independent allocation across uneven clubs, injuries and refusals', async () => {
  const s = await week();
  const cases = Number(process.env.NRL_REP_COVER_CASES ?? 24);
  let seed = 40045572;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const index = (size: number) => Math.floor(random() * size);
  let played = 0, called = 0;
  for (let i = 0; i < cases; i++) {
    const sizes = Array.from({ length: 8 }, () => 13 + index(8));
    // Include clubs with just one player on the other side.
    const beach = sizes.map(n => [0, 1, 1 / n, 1 - 1 / n, random()][index(5)]!);
    field(s, sizes, c => random() < beach[c]! ? 'beach' : 'bush');
    const all = clubs(s);
    for (const club of all) for (const p of club.squad) rate(p, 40 + index(31));
    const call = selectRepTeams(s);
    expect(call?.length ?? 0, 'draw ' + i).toBe(possibleTravellers(s));
    if (!call) continue;
    called++;
    for (const club of all) {
      if (random() < 0.45) continue;
      const injuries = 1 + index(4);
      for (let k = 0; k < injuries; k++) club.squad[index(club.squad.length)]!.injuredWeeks = 4;
    }
    const keep = random() < 0.6 ? call.find(p => p.clubId === s.clubId)?.playerId : undefined;
    const final = repDeparture(s, call, keep);
    expect(final?.length ?? 0, 'departure ' + i).toBe(possibleTravellers(s, call, keep));
    if (final) {
      played++;
      legal(s, final);
      expect(final.some(p => p.playerId === keep)).toBe(false);
    }
  }
  expect(called).toBeGreaterThan(0);
  expect(played).toBeGreaterThan(0);
  if (process.env.NRL_REP_COVER_CASES) console.log({ cases, called, played });
}, process.env.NRL_REP_COVER_CASES ? 900000 : 20000);

it.each(REP_SIDES)('can use an uncalled %s player from an overfull rival to cover a different club', async scarce => {
  const other = scarce === 'bush' ? 'beach' : 'bush';
  const s = await week();
  // Ten plus eight places are safe. Club 5 gets two of the other side's
  // bench spots and club 6 supplies the only remaining starter.
  field(s, [17, 17, 15, 17, 17, 15, 14, 13], (c, i) =>
    c === 3 || c === 4 || c === 6 || (c === 5 && i === 0) ? scarce : other);
  const all = clubs(s);
  const shared = all[5]!;
  const reserve = shared.squad[0]!;
  rate(reserve, 5);
  const call = selectRepTeams(s)!;
  expect(call).toHaveLength(21);
  expect(call.filter(p => p.clubId === shared.id).map(p => p.side)).toEqual([other, other]);
  for (const club of [shared, all[6]!]) {
    const home = club.squad.find(p => p !== reserve && !call.some(q => q.playerId === p.id))!;
    home.injuredWeeks = 2;
  }
  // Club 5 can now spare one, club 6 none. The only legal nine needs
  // that one spare for club 6, even though both original reserves miss out.
  expect(possibleTravellers(s, call)).toBe(19);
  const final = repDeparture(s, call)!;
  expect(final).toHaveLength(19);
  expect(final.filter(p => p.clubId === shared.id).map(p => p.playerId)).toEqual([reserve.id]);
  expect(final.filter(p => p.side === scarce)).toHaveLength(9);
  legal(s, final);
});

it('reserves the final travellers only, without disqualifying them from the rep match', async () => {
  const s = await week();
  field(s, Array(8).fill(18), (_, i) => i % 2 ? 'bush' : 'beach');
  s.squad.forEach(p => rate(p, 99));
  const call = selectRepTeams(s)!;
  const keep = call.find(p => p.clubId === s.clubId)!.playerId;
  const final = repDeparture(s, call, keep)!;
  const travelling = withRepDuty(s, final);
  expect(awayPlayerIds(travelling)).not.toContain(keep);
  for (const { id } of clubs(s)) {
    const selected = final.filter(p => p.clubId === id).map(p => p.playerId);
    expect(repDuty(travelling)?.get(id) ?? new Set()).toEqual(new Set(selected));
  }
  expect(repDeparture(travelling, call, keep)).toEqual(final);
  expect(repMatchJob(travelling, final)).toEqual(repMatchJob(s, final));
});
