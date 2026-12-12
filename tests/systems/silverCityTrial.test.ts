import { expect, it } from 'vitest';
import { importSave } from '../../src/core/save';
import { challengeFixture } from '../../src/data/individualChallenges';
import { commitment, publishedCap } from '../../src/systems/cap';
import { changeChallenge, challengeCover } from '../../src/systems/individualChallenges';
import { prepareLeagueCareer } from '../../src/systems/leagueCareerSetup';
import { openingCardAction, openingCardView } from '../../src/systems/cardWeek';
import { confirmFoundingCards } from '../helpers/foundingCards';
import { derbySigning, derbyWarning } from '../../src/systems/silverCityTrial';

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

it.each(['thin', 'ready'] as const)('checks each revealed %s recruit against actually playing it on a copy', async preset => {
  const state = await silverCity(preset);
  const original = JSON.stringify(state);
  const loaded = importSave(original);
  if (!loaded.ok) throw Error(loaded.message);
  const finn = state.roguelite!.mick!.participantId;
  const current = challengeCover(state, 'showground', finn).starters[5]!;
  for (const [index, card] of state.roguelite!.opening.pack.entries()) {
    const { cardId } = card;
    expect(derbySigning(state, cardId, index, true)).toBeNull();
    expect(derbySigning(state, cardId, 8, false)).toBeNull();
    const line = derbySigning(state, cardId, index + 1, true);
    expect(derbySigning(loaded.state, cardId, 8, true)).toBe(line);
    if (card.kind !== 'player') {
      expect(line).toBeNull();
      continue;
    }
    const confirmed = confirmFoundingCards(state);
    expect(derbySigning(confirmed, cardId, 8, true)).toBe(line);
    const signed = openingCardAction(confirmed, cardId, 'play');
    if (typeof signed === 'string') throw Error(signed);
    const projected = challengeCover(signed.state, 'showground', finn).starters[5]!;
    expect(signed.state.roguelite!.mick!.decision).toBe('pending');
    if (current.id === projected.id) expect(line).toBeNull();
    else expect(line).toContain(projected.name);
    if (cardId === 'hookerSigning') {
      expect(openingCardView(state, card, index).price).toBe(8_000);
      expect(signed.state.money).toBe(state.money - 8_000);
      if (preset === 'thin') expect(line).toMatch(/Bodhi Stampton.*Hayden Paewai.*Reg Tie-Up/);
      else expect(line).toBeNull();
    }
    expect(derbySigning(signed.state, cardId, 8, true)).toBeNull();
  }
  expect(JSON.stringify(state)).toBe(original);
});

it('updates cover for availability, an edited nine, a release, exhausted cash and the final decision', async () => {
  const state = await silverCity('thin');
  const line = () => derbySigning(state, 'hookerSigning', 8, true);
  const hooker = state.squad.find(p => p.name === 'Hayden Paewai')!;
  const finn = state.roguelite!.mick!.participantId;
  expect(line()).toContain('Hayden');
  hooker.injuredWeeks = 15;
  expect(line()).toBeNull();
  hooker.injuredWeeks = 0;
  const lineup = structuredClone(state.lineup);
  [state.lineup.starters[5], state.lineup.starters[6]] = [state.lineup.starters[6]!, state.lineup.starters[5]!];
  expect(line()).toBeNull();
  state.lineup = lineup;
  state.money = 7_999;
  expect(line()).toBeNull();
  state.money = 100_000;
  const card = state.roguelite!.opening.pack.find(c => c.cardId === 'hookerSigning')!;
  if (card.kind !== 'player') throw Error('Expected the hooker');
  const salary = card.salary;
  card.salary = 600_000;
  expect(line()).toBeNull();
  card.salary = publishedCap(state.capAccount) - commitment(state.squad, state.season) + 1;
  const result = openingCardAction(confirmFoundingCards(state), card.cardId, 'play');
  if (typeof result === 'string') throw Error(result);
  expect(result.state.squad.some(p => p.id === finn)).toBe(true);
  expect(result.money.some(m => m.reason.startsWith('release:'))).toBe(true);
  const cover = challengeCover(result.state, 'showground', finn).starters[5];
  const previous = challengeCover(state, 'showground', finn).starters[5];
  if (previous?.id === cover?.id) expect(line()).toBeNull();
  else expect(line()).toContain(cover?.name ?? 'no halfback');
  card.salary = salary;
  expect(line()).toContain('Hayden');
  state.roguelite!.mick!.decision = 'send';
  expect(line()).toBeNull();
});
