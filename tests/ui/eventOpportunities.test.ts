import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { getState, loadState, setState, type GameState } from '../../src/core/state';
import { closeModal, dialogOpen, openScreen, closeScreen } from '../../src/ui/dom';
import { askBeforeAdvance, advanceUntilAsked } from '../../src/ui/decisions';
import { createHud } from '../../src/ui/hud';
import { openIndividualChallenge } from '../../src/ui/screens/individualChallenges';
import { openEvents } from '../../src/ui/eventOpportunities';
import { asCurrent } from '../helpers/clubLoop';
import { StubNode, stubDocument } from './stubDom';

function state(): GameState {
  return asCurrent(JSON.parse(readFileSync(new URL('../fixtures/saves/v34-challenges/v34-au-week-5.json', import.meta.url), 'utf8')));
}
const body = () => document.body as unknown as StubNode;
beforeEach(() => { stubDocument(); loadState(state()); });
afterEach(() => { closeModal(); vi.unstubAllGlobals(); });
it('Review opens only the current offer without entering or advancing', () => {
  const original = JSON.stringify(getState()); const proceed = vi.fn();
  askBeforeAdvance(1, proceed);
  expect(body().querySelector('[data-event-reminder]')!.words()).toContain('Closes this week');
  body().querySelector('[data-review-events]')!.click();
  expect(body().querySelector('[data-events-list]')!.words()).toContain("Big Mick's Break the Line");
  expect(body().querySelectorAll('[data-opportunity]').map(row => row.getAttribute('data-opportunity'))).toEqual(['showground']);
  expect(proceed).not.toHaveBeenCalled();
  expect(JSON.stringify(getState())).toBe(original);
});
it('intentional skip advances once and only acknowledges the rows shown for that run', () => {
  const proceed = vi.fn(); askBeforeAdvance(1, proceed);
  body().querySelector('[data-skip-events]')!.click();
  expect(proceed).toHaveBeenCalledOnce();
  expect([...proceed.mock.calls[0]![0]]).toEqual(['1:player:showground']);
  expect(dialogOpen()).toBe(false);
  askBeforeAdvance(1, proceed);
  expect(body().querySelector('[data-event-reminder]')).not.toBeNull();
});
it('rejects callbacks after a week change or career installation', () => {
  const proceed = vi.fn(); askBeforeAdvance(1, proceed);
  const old = body().querySelector('[data-skip-events]')!;
  setState({week:6}); old.click(); expect(proceed).not.toHaveBeenCalled();
  loadState(state()); askBeforeAdvance(1, proceed);
  const review = body().querySelector('[data-review-events]')!;
  loadState(state()); review.click();
  expect(body().querySelector('[data-events-list]')).toBeNull();
});
it('refreshes the list on state changes and closes when the career is replaced', () => {
  openEvents();
  expect(body().querySelector('[data-opportunity="showground"]')!.words()).toContain('Closes this week');
  setState({week:6});
  expect(body().querySelector('[data-opportunity="showground"]')).toBeNull();
  expect(body().querySelector('[data-opportunity="open-cup"]')!.words()).toContain('Closes this week');
  loadState(state());
  expect(dialogOpen()).toBe(false);
});
it('carries the acknowledged keys into a multi-week run without repeating the reminder', async () => {
  const run = vi.fn(async () => ({weeksPlayed: 4, stop: {kind:'target' as const, text:'Done'}}));
  advanceUntilAsked({kind:'weeks',weeks:4}, run);
  body().querySelector('[data-skip-events]')!.click();
  expect(run).toHaveBeenCalledOnce();
  expect([...(run.mock.calls[0] as unknown as [unknown, Set<string>])[1]]).toEqual(['1:player:showground']);
  await Promise.resolve();
  expect(dialogOpen()).toBe(false);
});

it('returns focus to the actual contest opener even when a hidden home Events button exists', () => {
  const play = document.createElement('button');
  const events = document.createElement('button');
  events.setAttribute('data-open-events', ''); events.hidden = true;
  document.body.append(play, events);
  Object.defineProperty(document, 'activeElement', {value:play, configurable:true});
  const playFocus = vi.spyOn(play, 'focus'); const eventsFocus = vi.spyOn(events, 'focus');
  openIndividualChallenge('showground'); closeModal();
  expect(playFocus).toHaveBeenCalledOnce();
  expect(eventsFocus).not.toHaveBeenCalled();
});

it('shows current entry names on the club home and hides them on a nav screen', () => {
  const hud = createHud({onEvents:()=>{}});
  const events = body().querySelector('[data-home-events]')!;
  expect(events.words()).not.toContain('Invitational');
  expect(events.words()).toContain('Big Mick');
  const next = state(); next.week = 6;
  setState(next);
  expect(events.words()).toContain('Open Cup');
  expect(events.words()).not.toContain('Big Mick');
  expect(events.words()).not.toContain('Skills Camp');
  openScreen(document.createElement('div'), undefined, 'fixtures');
  expect(events.hidden).toBe(true);
  expect(body().querySelector('.nrl-hub-chips')!.hidden).toBe(true);
  closeScreen(); expect(events.hidden).toBe(false);
  const competitions = getState().competitions!;
  setState({competitions:{...competitions, leagueCareer:{...competitions.leagueCareer!, phase:'initial-choice'}}});
  expect(body().querySelector('.nrl-hub-chips')!.hidden).toBe(true);
  hud.destroy();
});
