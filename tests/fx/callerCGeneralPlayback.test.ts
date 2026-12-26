import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { VoiceCommentary } from '../../src/fx/voiceCommentary';

// Exercise the proposed takes without shipping or fetching any extra audio.
vi.mock('../../src/fx/callerCAssets', () => ({ callerClipLimit: () => 4, hasCallerClip: () => true }));

const cancel = vi.fn();
const play = vi.fn((_phrase: AudioBuffer, _end: () => void) => cancel);
let voice: VoiceCommentary;
let now = 0;
beforeEach(async () => {
  vi.stubGlobal('document', new EventTarget());
  vi.stubGlobal('window', new EventTarget());
  vi.clearAllMocks();
  now = 0;
  const load = vi.fn(async (url: string) => {
    const id = url.split('/').pop()!.slice(0, -4);
    if (id === 'held') return null;
    return { id, duration: 1, length: 48000, numberOfChannels: 1 } as unknown as AudioBuffer;
  });
  voice = new VoiceCommentary('caller-c', {
    commentaryVolume: 1, commentarySampleRate: 48000,
    loadCommentaryClip: load, playCommentaryClip: play,
    duckCrowdForCommentary() {}, onStalled: () => () => {},
  });
  await vi.waitFor(() => expect(load.mock.calls.some(([url]) => url.endsWith('/scrum-joke.m4a'))).toBe(true));
  vi.spyOn(performance, 'now').mockImplementation(() => now);
});
afterEach(() => {
  voice.destroy();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function spoken() {
  return play.mock.calls.map(([buffer]) => (buffer as AudioBuffer & { id: string }).id);
}

it.each([1, 2])('shares eight real seconds across breaks and routine calls at ×%i', speed => {
  voice.setSpeed(speed);
  voice.offer('unknown', 'Something');
  voice.offer('held-up', 'Missing');
  voice.flush();
  expect(spoken()).toEqual([]);
  voice.offer('kick:bomb', 'Up it goes'); voice.flush();
  voice.stop();
  now = 7999;
  voice.offer('line-break', 'Through'); voice.flush();
  expect(spoken()).toEqual(['bomb']);
  now++;
  voice.offer('line-break', 'Through'); voice.flush();
  voice.stop();
  now = 15999;
  voice.offer('intercept', 'Picked off'); voice.flush();
  expect(spoken()).toEqual(['bomb', 'break']);
  now++;
  voice.offer('scrum:knock-on', 'Knock-on', { scrumJoke: 'That’s going straight in the group chat.' }); voice.flush();
  expect(spoken()).toEqual(['bomb', 'break', 'scrum-joke']);
});

it('lets a milestone interrupt an intercept with no queued or trailing joke', () => {
  voice.offer('intercept', 'Picked off'); voice.flush();
  voice.offer('try:bonus', 'Score', { milestone: 'hat' });
  voice.offer('scrum:knock-on', 'Knock-on', { scrumJoke: 'That’s going straight in the group chat.' }); voice.flush();
  expect(cancel).toHaveBeenCalledOnce();
  expect(spoken()).toEqual(['intercept', 'hat']);
  voice.stop();
  now = 9000;
  voice.flush();
  expect(spoken()).toEqual(['intercept', 'hat']);
});

it('drops a pending call from a past phase and gives way to a score even without a take', () => {
  voice.offer('intercept', 'Picked off', undefined, 210);
  voice.flush(211);
  expect(spoken()).toEqual([]);
  voice.offer('scrum:knock-on', 'Knock-on', undefined, 300);
  voice.flush(300);
  expect(spoken()).toEqual(['scrum']);
  voice.offer('field-goal:good', 'One point'); voice.flush();
  expect(cancel).toHaveBeenCalledOnce();
  expect(spoken()).toEqual(['scrum']);
});

it.each([4, 8])('drops routine calls and banter but keeps a short score at ×%i', speed => {
  voice.offer('try', 'Coach', { payoff: true }); voice.flush();
  expect(spoken()).toEqual(['payoff']);
  voice.setSpeed(speed);
  expect(cancel).toHaveBeenCalledOnce();
  voice.offer('kick:bomb', 'Up'); voice.flush();
  voice.offer('line-break', 'Through'); voice.flush();
  voice.offer('scrum:knock-on', 'Knock-on', { scrumJoke: 'That’s going straight in the group chat.' }); voice.flush();
  voice.offer('try', 'Coach', { payoff: true }); voice.flush();
  expect(spoken()).toEqual(['payoff', 'try']);
});

it('drops a pending joke for a try in the same frame and stops a playing joke on an injury', () => {
  voice.offer('scrum:knock-on', 'Knock-on', { scrumJoke: 'That’s going straight in the group chat.' });
  voice.offer('try', 'Score');
  voice.offer('intercept', 'Picked off');
  voice.flush();
  expect(spoken()).toEqual(['try']);
  voice.stop();
  voice.offer('scrum:knock-on', 'Knock-on', { scrumJoke: 'That’s going straight in the group chat.' }); voice.flush();
  voice.offer('injury', 'Down hurt'); voice.flush();
  expect(cancel).toHaveBeenCalledTimes(2);
  expect(spoken()).toEqual(['try', 'scrum-joke']);
});

it.each([
  ['strip', 'strip'], ['penalty:high', 'high'], ['penalty:recalled', 'recall'], ['penalty:offside', 'offside'],
  ['penalty:scuffle', 'penalty'], ['penalty', 'penalty'], ['scrum:knock-on', 'scrum'],
  ['scrum:forward-pass', 'forward'], ['handover', 'handover'],
])('explains %s even just after a routine call and yields to a score', (key, clip) => {
  const remove = vi.fn(), show = vi.fn(() => remove);
  voice.offer('caller:short', ''); voice.flush();
  now += 1600;
  voice.offer(key, '', { award: 'Award' });
  voice.offer('caller:two', '');
  voice.flush(undefined, show);
  expect(spoken()).toEqual(['short', clip]);
  expect(show).toHaveBeenCalledWith('Award');
  voice.offer('try', 'Score'); voice.flush();
  expect(remove).toHaveBeenCalledOnce();
  expect(spoken()).toEqual(['short', clip, 'try']);
});

it('keeps the score ahead of an award and drops explanations at fast speeds', () => {
  voice.offer('try', ''); voice.offer('strip', ''); voice.flush();
  voice.setSpeed(4); voice.offer('penalty:offside', ''); voice.flush();
  expect(spoken()).toEqual(['try']);
});

it('keeps the whistle when a bin follows in the same frame and supersedes the handover', () => {
  voice.offer('handover', '', undefined, 120);
  voice.offer('penalty:offside', '', undefined, 120);
  voice.offer('sin-bin:offside', '', undefined, 120);
  voice.flush(120);
  expect(spoken()).toEqual(['offside']);
});

it('drops the feed explanation immediately when the other side steals the scrum', () => {
  const remove = vi.fn();
  voice.offer('scrum:knock-on', '', { award: 'Knock-on · Your feed' });
  voice.flush(undefined, () => remove);
  voice.offer('scrum-win:steal', '');
  expect(remove).toHaveBeenCalledOnce();
});
