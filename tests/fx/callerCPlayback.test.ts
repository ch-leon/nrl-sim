import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { bus } from '../../src/core/events';
import { createNewGame } from '../../src/core/state';
import { VoiceCommentary } from '../../src/fx/voiceCommentary';

import manifest from '../../scripts/caller-c-lines.json';
import recorded from '../../src/data/recordedCommentaryNames.json';

const lengths: Record<string, number> = Object.fromEntries(manifest.lines.map(({ key, seconds }) => [key, seconds]));
function buffer(id: string) {
  const duration = lengths[id] ?? 1.1;
  return { id, duration, length: Math.ceil(48000 * duration), numberOfChannels: 1 } as unknown as AudioBuffer;
}
const load = vi.fn(async (url: string, _signal?: AbortSignal): Promise<AudioBuffer | null> =>
  buffer(url.slice(url.lastIndexOf('/') + 1, -4)));
const cancel = vi.fn();
const audio = {
  commentaryVolume: 1, commentarySampleRate: 48000,
  loadCommentaryClip: load,
  playCommentaryClip: vi.fn((_phrase: AudioBuffer, _end: () => void, _name?: AudioBuffer, _gap?: number) => cancel),
  duckCrowdForCommentary: vi.fn(), onStalled: () => () => {},
};
let voice: VoiceCommentary;
beforeEach(() => {
  vi.stubGlobal('document', new EventTarget());
  vi.stubGlobal('window', new EventTarget());
  vi.clearAllMocks();
  audio.commentaryVolume = 1;
});
afterEach(() => { voice?.destroy(); vi.unstubAllGlobals(); });
async function ready() {
  voice = new VoiceCommentary('caller-c', audio, ['marlow', 'sampson', 'barrow', 'barrow']);
  await vi.waitFor(() => expect(load).toHaveBeenCalledTimes(26));
}

it('schedules the tested name gaps, falls back at speed and stops both parts at full time', async () => {
  await ready();
  expect(load.mock.calls.map(([url]) => url)).toContain('/audio/caller-c/marlow.m4a');
  const play = audio.playCommentaryClip;
  voice.offer('try', 'Score', { name: 'marlow', milestone: 'first' });
  voice.flush();
  expect(play).toHaveBeenLastCalledWith(buffer('first'), expect.any(Function), buffer('marlow'), .13);
  voice.setSpeed(8);
  expect(cancel).toHaveBeenCalledOnce();
  voice.offer('try:bonus', 'Score', { name: 'barrow', milestone: 'hundred' });
  voice.flush();
  expect(play.mock.calls[1]?.[0]).toEqual(buffer('hundred'));
  expect(play.mock.calls[1]?.[2]).toBeUndefined();
  voice.offer('full-time:win', 'Full time');
  voice.flush();
  expect(cancel).toHaveBeenCalledTimes(2);
  expect(audio.duckCrowdForCommentary).toHaveBeenLastCalledWith(false);
  voice.setSpeed(1);
  voice.offer('try', 'Score', { name: 'sampson', milestone: 'hat', payoff: true });
  voice.flush();
  expect(play).toHaveBeenLastCalledWith(buffer('hat'), expect.any(Function), buffer('sampson'), .22);
});

it('limits requests across teardown and never plays a stale call or an isolated name', async () => {
  let release!: () => void;
  const held = new Promise<AudioBuffer | null>(resolve => { release = () => resolve(buffer('first')); });
  load.mockReturnValueOnce(held).mockReturnValueOnce(held);
  voice = new VoiceCommentary('caller-c', audio, ['marlow']);
  voice.offer('try', 'Score', { name: 'marlow', milestone: 'first' });
  voice.flush();
  const old = voice;
  old.destroy();
  voice = new VoiceCommentary('caller-c', audio, ['sampson']);
  expect(load).toHaveBeenCalledTimes(2);
  expect(load.mock.calls.every(([, signal]) => signal?.aborted)).toBe(true);
  release();
  await vi.waitFor(() => expect(load).toHaveBeenCalledTimes(26));
  expect(audio.playCommentaryClip).not.toHaveBeenCalled();
  voice.offer('try', 'Score', { name: 'marlow', milestone: 'first' });
  voice.flush();
  expect(audio.playCommentaryClip.mock.calls[0]?.[0]).toEqual(buffer('first'));
  expect(audio.playCommentaryClip.mock.calls[0]?.[2]).toBeUndefined();
});

it('drops a missing phrase, respects the break cooldown and preempts for a score', async () => {
  const original = load.getMockImplementation()!;
  load.mockImplementation(async url => {
    if (url.endsWith('/hat.m4a')) throw new Error('offline');
    return original(url);
  });
  try { await ready(); } finally { load.mockImplementation(original); }
  voice.offer('line-break', 'Break'); voice.flush();
  const play = audio.playCommentaryClip;
  expect(play.mock.calls[0]?.[0]).toEqual(buffer('break'));
  voice.stop();
  voice.offer('line-break', 'Break'); voice.flush();
  expect(play).toHaveBeenCalledOnce();
  voice.offer('try', 'Score', { name: 'sampson', milestone: 'hat' }); voice.flush();
  expect(play.mock.calls[1]?.[0]).toEqual(buffer('try'));
  expect(play.mock.calls[1]?.[2]).toBeUndefined();
});

it('does no work while muted and loads only shared clips if no names apply', async () => {
  audio.commentaryVolume = 0;
  voice = new VoiceCommentary('caller-c', audio);
  expect(load).not.toHaveBeenCalled();
  audio.commentaryVolume = 1;
  bus.emit('state:changed', createNewGame('Test', 41));
  await vi.waitFor(() => expect(load).toHaveBeenCalledTimes(23));
  voice.offer('try', 'Score', { payoff: true }); voice.flush();
  expect(audio.playCommentaryClip.mock.calls[0]?.[0]).toEqual(buffer('payoff'));
  voice.destroy();
  voice.offer('try', 'Score'); voice.flush();
  expect(audio.playCommentaryClip).toHaveBeenCalledOnce();
});

it('fits the longest 26 distinct names and every shared phrase at 48 kHz', async () => {
  const names = (Object.keys(recorded) as (keyof typeof recorded)[]).sort((a, b) => lengths[b]! - lengths[a]!);
  const picked = names.slice(0, 26);
  voice = new VoiceCommentary('caller-c', audio, picked);
  await vi.waitFor(() => expect(load).toHaveBeenCalledTimes(49));
  const requested = load.mock.calls.map(([url]) => url.split('/').pop()!.slice(0, -4));
  expect(requested.filter(key => key in recorded).sort()).toEqual(picked.sort());
  expect(requested.reduce((sum, key) => sum + buffer(key).length * 4, 0)).toBeLessThanOrEqual(12_000_000);
});

it('refuses a second concurrent reservation above the byte limit and releases it on failure', async () => {
  // At this synthetic rate the opening try alone reserves 9.76 MB.
  const loader = { ...audio, commentarySampleRate: 2_000_000 };
  let release!: () => void;
  load.mockReturnValueOnce(new Promise(resolve => { release = () => resolve(null); }));
  voice = new VoiceCommentary('caller-c', loader, ['marlow']);
  await new Promise(resolve => setTimeout(resolve, 10));
  expect(load).toHaveBeenCalledOnce();
  voice.destroy();
  voice.destroy();
  release();
  await new Promise(resolve => setTimeout(resolve, 10));
  voice = new VoiceCommentary('caller-c', loader);
  expect(load).toHaveBeenCalledTimes(2);
});

it('rejects stereo and oversized clips and cannot play without an audio context', async () => {
  voice = new VoiceCommentary('caller-c', { ...audio, commentarySampleRate: 0 });
  expect(load).not.toHaveBeenCalled();
  voice.destroy();
  load.mockResolvedValueOnce({ ...buffer('try'), numberOfChannels: 2 })
    .mockResolvedValueOnce({ ...buffer('first'), length: 48000 * 5 });
  await ready();
  voice.offer('try', 'Score', { name: 'marlow', milestone: 'first' });
  voice.flush();
  expect(audio.playCommentaryClip).not.toHaveBeenCalled();
});

it.each(['last', 'short'])('plays a ready %s and makes way for a named go-ahead try', async id => {
  await ready();
  voice.offer('caller:' + id, ''); voice.flush();
  expect(audio.playCommentaryClip.mock.calls[0]?.[0]).toEqual(buffer(id));
  voice.offer('try', '', { name: 'barrow', front: true }); voice.flush();
  expect(cancel).toHaveBeenCalledOnce();
  expect(audio.playCommentaryClip).toHaveBeenLastCalledWith(buffer('front'), expect.any(Function), buffer('barrow'), .14);
});

it('uses a selected name at normal speed and the short phrase at high speed', async () => {
  await ready();
  voice.offer('try', '', { name: 'barrow' }); voice.flush();
  expect(audio.playCommentaryClip).toHaveBeenLastCalledWith(buffer('try'), expect.any(Function), buffer('barrow'), .12);
  voice.stop();
  voice.setSpeed(4);
  voice.offer('try', '', { name: 'barrow' }); voice.flush();
  expect(audio.playCommentaryClip.mock.calls[1]?.[2]).toBeUndefined();
});

it('cuts a credited break joke short as soon as the try lands', async () => {
  await ready();
  voice.offer('line-break', '', { payoff: true }); voice.flush();
  expect(audio.playCommentaryClip.mock.calls[0]?.[0]).toEqual(buffer('payoff'));
  voice.offer('try', '', { milestone: 'first' }); voice.flush();
  expect(cancel).toHaveBeenCalledOnce();
  expect(audio.playCommentaryClip.mock.calls[1]?.[0]).toEqual(buffer('first'));
});

it('pairs the selected name with the correct break call and lets a score interrupt', async () => {
  await ready();
  voice.offer('line-break', '', { name: 'barrow', one: true }); voice.flush();
  expect(audio.playCommentaryClip).toHaveBeenLastCalledWith(buffer('one'), expect.any(Function), buffer('barrow'), .12);
  voice.offer('try', '', { milestone: 'first' }); voice.flush();
  expect(cancel).toHaveBeenCalledOnce();
  expect(audio.playCommentaryClip.mock.calls[1]?.[0]).toEqual(buffer('first'));
});

it.each(['two', 'twenty'])('plays %s on its own route', async id => {
  await ready();
  voice.offer('caller:' + id, ''); voice.flush();
  expect(audio.playCommentaryClip.mock.calls[0]?.[0]).toEqual(buffer(id));
});

it('only captions an audible scrum joke and removes it on interruption', async () => {
  await ready();
  const remove = vi.fn(), show = vi.fn(() => remove);
  voice.offer('scrum:knock-on', '', { scrumJoke: 'That’s going straight in the group chat.' }, 200); voice.flush(201, show);
  expect(show).not.toHaveBeenCalled();
  voice.offer('scrum:knock-on', '', { scrumJoke: 'That’s going straight in the group chat.' }, 300); voice.flush(300, show);
  expect(show).toHaveBeenCalledWith('That’s going straight in the group chat.');
  expect(audio.playCommentaryClip.mock.calls[0]?.[0]).toEqual(buffer('scrum-joke'));
  voice.offer('injury', ''); voice.flush();
  expect(remove).toHaveBeenCalledOnce();
});

it('avoids repeating a break nickname on the immediate score, without dropping the try call', async () => {
  await ready();
  voice.offer('line-break', '', { name: 'sampson' }); voice.flush();
  expect(audio.playCommentaryClip).toHaveBeenLastCalledWith(buffer('break'), expect.any(Function), buffer('sampson'), .12);
  audio.playCommentaryClip.mock.calls[0]![1]();
  voice.offer('try', '', { name: 'sampson' }); voice.flush();
  expect(audio.playCommentaryClip).toHaveBeenLastCalledWith(buffer('try'), expect.any(Function), undefined, undefined);
  voice.stop();
  voice.offer('try', '', { name: 'barrow' }); voice.flush();
  expect(audio.playCommentaryClip).toHaveBeenLastCalledWith(buffer('try'), expect.any(Function), buffer('barrow'), .12);
});

it('shows a text-only nickname at the break while keeping the real phrase audible', async () => {
  await ready();
  const remove = vi.fn(), show = vi.fn(() => remove);
  voice.offer('line-break', '', { name: 'rocket', one: true }); voice.flush(undefined, show);
  expect(audio.playCommentaryClip).toHaveBeenCalledWith(buffer('one'), expect.any(Function), undefined, undefined);
  expect(show).toHaveBeenCalledWith('Rocket · One to beat!');
  voice.stop();
  expect(remove).toHaveBeenCalledOnce();
});
