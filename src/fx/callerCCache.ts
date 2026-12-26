import type { AudioEngine } from './audio';
import type { CallerCue, CallerName } from './callerC';
import type { CallerTitle } from './callerCTitle';
import { awardClips, type CallerRoutine } from './callerCGeneral';
import { callerClipLimit, hasCallerClip } from './callerCAssets';

const routines: readonly CallerRoutine[] = ['last', 'short', 'two', 'twenty', 'bomb', 'intercept', 'held', ...awardClips, 'scrum-joke'];
const shared = ['try', 'first', 'hundred', 'hat', 'break', 'payoff', 'front', 'one'] as const;
type Clip = typeof shared[number] | CallerName | CallerRoutine | CallerTitle | 'former';
type Loader = Pick<AudioEngine, 'loadCommentaryClip' | 'commentarySampleRate'>;
const gapSeconds = { first: .13, hundred: .19, hat: .22, former: .16, front: .14, try: .12 };
const sampleLimit = 12_000_000;
const bytes = (buffer: AudioBuffer) => buffer.length * buffer.numberOfChannels * 4;

// One pool per engine: decodeAudioData may finish after its scene is destroyed.
// Reserve the maximum permitted line length until the decoded size is known.
class Pool {
  used = 0;
  running = 0;
  jobs: { owner: CallerCCache; run: () => Promise<void>; cancel?: () => void }[] = [];

  pump(): void {
    while (this.running < 2 && this.jobs.length) {
      const job = this.jobs.shift()!;
      this.running++;
      void job.run().finally(() => { this.running--; this.pump(); });
    }
  }
}
const pools = new WeakMap<Loader, Pool>();

/** Warm core calls first, then only the names on these sheets and available pickups. */
export class CallerCCache {
  private readonly pool: Pool;
  private readonly buffers = new Map<Clip, AudioBuffer>();
  private readonly controller = new AbortController();
  private started = false;

  constructor(private readonly audio: Loader, private readonly names: readonly CallerName[], private readonly former = false, private readonly finals = false) {
    this.pool = pools.get(audio) ?? new Pool();
    pools.set(audio, this.pool);
  }

  warm(): void {
    if (this.started || this.controller.signal.aborted || !this.audio.commentarySampleRate) return;
    this.started = true;
    const clips = new Set<Clip>([...shared, ...this.names]);
    if (this.former) clips.add('former');
    if (this.finals) {
      clips.add('redemption');
      clips.add('repeat');
    }
    for (const key of routines) clips.add(key);
    for (const key of clips) {
      if (!hasCallerClip(key)) continue;
      this.pool.jobs.push({ owner: this, run: () => this.load(key) });
    }
    this.pool.pump();
  }

  /** A short-lived editor cache uses the match pool, never the whole match pack. */
  async preview(name?: CallerName) {
    if (this.started || this.controller.signal.aborted || !this.audio.commentarySampleRate) return;
    this.started = true;
    const keys: Clip[] = name ? ['hat', name] : ['hat'];
    const jobs = keys.filter(hasCallerClip).map(key => new Promise<void>(resolve => {
      this.pool.jobs.push({ owner: this, run: () => this.load(key).finally(resolve), cancel: resolve });
    }));
    this.pool.pump();
    await Promise.all(jobs);
    if (this.controller.signal.aborted || !this.buffers.has('hat')) return;
    return this.select(false, name ? { milestone: 'hat', name } : { milestone: 'hat' }, 4);
  }

  selectRoutine(key: CallerRoutine | CallerTitle, limit: number) {
    const phrase = this.buffers.get(key);
    return phrase && phrase.duration <= limit ? { phrase, seconds: phrase.duration } : undefined;
  }

  private async load(key: Clip): Promise<void> {
    const signal = this.controller.signal;
    const reserve = Math.ceil(this.audio.commentarySampleRate * callerClipLimit(key)) * 4;
    if (signal.aborted || reserve <= 0 || this.pool.used + reserve > sampleLimit) return;
    this.pool.used += reserve;
    try {
      const url = import.meta.env.BASE_URL + 'audio/caller-c/' + key + '.m4a';
      const clip = await this.audio.loadCommentaryClip(url, signal);
      if (signal.aborted || !clip || clip.numberOfChannels !== 1 || !(clip.duration > 0 && clip.duration <= 4)
        || !(bytes(clip) > 0 && bytes(clip) <= reserve)) return;
      this.buffers.set(key, clip);
      this.pool.used += bytes(clip);
    } catch {
      // An unavailable call must never block play.
    } finally {
      this.pool.used -= reserve;
    }
  }

  /** Keep the milestone if the surname is missing or the combination is too long. */
  select(isBreak: boolean, cue: CallerCue, limit: number) {
    const personal = cue.milestone ?? cue.story ?? (cue.front ? 'front' : undefined);
    const action = isBreak ? (cue.one ? 'one' : 'break') : 'try';
    const key = personal ?? (cue.payoff ? 'payoff' : action);
    const phrase = this.buffers.get(key);
    if (phrase && phrase.duration <= limit) {
      if (key !== 'payoff' && cue.name) {
        const name = this.buffers.get(cue.name);
        const gap = gapSeconds[personal ?? 'try'];
        if (name && name.duration + gap + phrase.duration <= limit) {
          return { phrase, name, gap, seconds: name.duration + gap + phrase.duration };
        }
      }
      return { phrase, seconds: phrase.duration };
    }
    const fallback = this.buffers.get(isBreak ? 'break' : 'try');
    return fallback && fallback.duration <= limit ? { phrase: fallback, seconds: fallback.duration } : undefined;
  }

  destroy(): void {
    this.controller.abort();
    this.pool.jobs = this.pool.jobs.filter(job => {
      if (job.owner !== this) return true;
      job.cancel?.();
      return false;
    });
    for (const clip of this.buffers.values()) this.pool.used -= bytes(clip);
    this.buffers.clear();
  }
}
