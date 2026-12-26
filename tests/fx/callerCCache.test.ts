import { expect, it, vi } from 'vitest';
import { CallerCCache } from '../../src/fx/callerCCache';
import { hasCallerClip } from '../../src/fx/callerCAssets';

vi.mock('../../src/fx/callerCAssets', () => ({ callerClipLimit: () => 4, hasCallerClip: vi.fn(() => true) }));

function sample(id: string) {
  return { id, length: 48000, duration: 1, numberOfChannels: 1 } as unknown as AudioBuffer;
}
function testAudio() {
  const loadCommentaryClip = vi.fn(async (url: string) => sample(url.split('/').pop()!.split('.')[0]!));
  return { commentarySampleRate: 48000, loadCommentaryClip };
}

it('previews only the selected name with the same hat-trick join as a match', async () => {
  const audio = testAudio();
  const cache = new CallerCCache(audio, []);
  const clip = await cache.preview('rocket');
  expect(clip).toEqual({ name: sample('rocket'), phrase: sample('hat'), gap: .22, seconds: expect.closeTo(2.22) });
  expect(audio.loadCommentaryClip).toHaveBeenCalledTimes(2);
  cache.destroy();
});

it('cancels a queued preview if the editor closes during decode', async () => {
  const audio = testAudio();
  let release!: () => void;
  const pending = new Promise<void>(resolve => { release = resolve; });
  audio.loadCommentaryClip.mockImplementation(async () => { await pending; return sample('hat'); });
  const a = new CallerCCache(audio, []), b = new CallerCCache(audio, []);
  const first = a.preview('chook');
  const second = b.preview('barrow');
  b.destroy();
  a.destroy();
  release();
  expect(await Promise.all([first, second])).toEqual([undefined, undefined]);
  expect(audio.loadCommentaryClip).toHaveBeenCalledTimes(2);
});

it('keeps routine keys separate from scores and only warms relevant phrases', async () => {
  const audio = testAudio();
  const cache = new CallerCCache(audio, ['rocket'], true);
  cache.warm();
  await vi.waitFor(() => expect(cache.selectRoutine('bomb', 2)?.phrase).toEqual(sample('bomb')));
  expect(cache.selectRoutine('bomb', .5)).toBeUndefined();
  expect(cache.select(false, { name: 'rocket', story: 'former' }, 3)?.name).toEqual(sample('rocket'));
  expect(cache.select(false, { name: 'rocket', story: 'former' }, 1)?.phrase).toEqual(sample('former'));
  cache.destroy();
  const plain = testAudio();
  const other = new CallerCCache(plain, []);
  other.warm();
  await vi.waitFor(() => expect(other.selectRoutine('scrum-joke', 4)).toBeDefined());
  expect(plain.loadCommentaryClip.mock.calls.some(([url]) => url.includes('former'))).toBe(false);
  other.destroy();
});

it('does not fetch unrecorded names or phrases, and preserves the current event', async () => {
  vi.mocked(hasCallerClip).mockImplementation(k => k === 'try' || k === 'first');
  try {
    const audio = testAudio();
    const cache = new CallerCCache(audio, ['chook'], true);
    cache.warm();
    await vi.waitFor(() => expect(cache.select(false, { milestone: 'first', name: 'chook' }, 4)?.phrase).toEqual(sample('first')));
    expect(cache.selectRoutine('held', 4)).toBeUndefined();
    expect(cache.select(false, { story: 'former' }, 4)?.phrase).toEqual(sample('try'));
    expect(audio.loadCommentaryClip).toHaveBeenCalledTimes(2);
    cache.destroy();
  } finally { vi.mocked(hasCallerClip).mockImplementation(() => true); }
});
