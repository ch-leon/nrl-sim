import { expect, it } from 'vitest';
import { importSave } from '../../src/core/save';
import { challengeFixture } from '../../src/data/individualChallenges';
import { changeChallenge } from '../../src/systems/individualChallenges';
import { prepareLeagueCareer } from '../../src/systems/leagueCareerSetup';
import { derbyWarning } from '../../src/systems/silverCityTrial';

const options = { clubName: 'Local', seed: 47, roguelite: true };
const silverCity = (mickPreset: 'thin' | 'ready') => prepareLeagueCareer({ ...options, mickPreset });

it.each([['thin', 'Reg Tie-Up (prop)'], ['ready', 'Clancy Tacklebox (halfback)']] as const)(
  'gives %s a conditional invitation and real halfback cover before any reveal', async (preset, expected) => {
    const state = await silverCity(preset);
    const raw = JSON.stringify(state);
    expect(derbyWarning(state, false)).toBeNull();
    const warning = derbyWarning(state, true)!;
    expect(warning).toContain(expected);
    expect(warning).toMatch(/Week 5.*Finn Marlow.*Round 2.*Broken Hill.*personal invitation.*Invitational/);
    expect(warning).not.toMatch(/card|Bodhi|sign/i);
    expect(changeChallenge(state, 'showground', { kind: 'keep' }).ok).toBe(false);
    expect(JSON.stringify(state)).toBe(raw);
    const restored = importSave(raw);
    if (!restored.ok) throw Error(restored.message);
    expect(derbyWarning(restored.state, true)).toBe(warning);
    restored.state.roguelite!.opening.confirmed = true;
    expect(derbyWarning(restored.state, true)).toBeNull();
  });

it('uses current availability, uncovered slots and a missing fixture instead of hard-coded players', async () => {
  const state = await silverCity('thin');
  const branch = state.roguelite!.mick!;
  const finn = state.squad.find(p => p.id === branch.participantId)!;
  const reserve = state.squad.find(p => p.name === 'Reg Tie-Up')!;
  reserve.name = 'New Name';
  expect(derbyWarning(state, true)).toContain('New Name (prop)');
  reserve.injuredWeeks = 20;
  expect(derbyWarning(state, true)).toContain('No fit, available player');
  finn.injuredWeeks = 5;
  expect(derbyWarning(state, true)).toContain('injured');
  const fixture = challengeFixture(state.competitions!, 1, state.clubId, 'showground')!.fixture;
  fixture.status = 'pending';
  expect(derbyWarning(state, true)).toContain('unconfirmed');
  fixture.status = 'scheduled';
  fixture.homeId = 'someone-else';
  fixture.awayId = state.clubId;
  expect(derbyWarning(state, true)).toContain('unconfirmed');
});

it('ignores the trial outside the pending Silver City opening', async () => {
  for (const state of await Promise.all([
    prepareLeagueCareer(options),
    prepareLeagueCareer({ ...options, startingClub: 'academy' }),
    prepareLeagueCareer({ ...options, roguelite: false, cardWeek: true }),
    prepareLeagueCareer({ ...options, roguelite: false }),
  ])) expect(derbyWarning(state, true)).toBeNull();
  const state = await silverCity('ready');
  expect(derbyWarning({ ...state, season: 2 }, true)).toBeNull();
  expect(derbyWarning({ ...state, week: 6 }, true)).toBeNull();
  state.roguelite!.mick!.decision = 'keep';
  expect(derbyWarning(state, true)).toBeNull();
  delete state.roguelite;
  expect(derbyWarning(state, true)).toBeNull();
});
