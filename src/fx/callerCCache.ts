import type { AudioEngine } from './audio';
import type { CallerCue, CallerName } from './callerC';

const shared = ['try', 'first', 'hundred', 'hat', 'break', 'payoff'] as const;
type Clip = typeof shared[number] | CallerName;
type Loader = Pick<AudioEngine, 'loadCommentaryClip' | 'commentarySampleRate'>;
const gapSeconds = { first: .13, hundred: .19, hat: .22 };
const sampleLimit = 12_000_000;
const bytes = (buffer: AudioBuffer) => buffer.length * buffer.numberOfChannels * 4;

// One pool per engine: decodeAudioData may finish after its scene is destroyed.
// Reserve the maximum permitted line length until the decoded size is known.
class Pool {
  used = 0;
  running = 0;
  jobs: { owner: CallerCCache; run: () => Promise<void> }[] = [];

  pump(): void {
    while (this.running < 2 && this.jobs.length) {
      const job = this.jobs.shift()!;
      this.running++;
      void job.run().finally(() => { this.running--; this.pump(); });
    }
  }
}
const pools = new WeakMap<Loader, Pool>();

/** Nine possible recordings. Keep the six shared phrases and only the names on these sheets. */
export class CallerCCache {
  private readonly pool: Pool;
  private readonly buffers = new Map<Clip, AudioBuffer>();
  private readonly controller = new AbortController();
  private started = false;

  constructor(private readonly audio: Loader, private readonly names: readonly CallerName[]) {
    this.pool = pools.get(audio) ?? new Pool();
    pools.set(audio, this.pool);
  }

  warm(): void {
    if (this.started || this.controller.signal.aborted || !this.audio.commentarySampleRate) return;
    this.started = true;
    for (const key of new Set<Clip>([...shared, ...this.names])) {
      this.pool.jobs.push({ owner: this, run: () => this.load(key) });
    }
    this.pool.pump();
  }

  private async load(key: Clip): Promise<void> {
    const signal = this.controller.signal;
    const reserve = this.audio.commentarySampleRate * 4 * 4;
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
    const key = isBreak ? 'break' : cue.milestone ?? (cue.payoff ? 'payoff' : 'try');
    const phrase = this.buffers.get(key);
    if (phrase && phrase.duration <= limit) {
      if (!isBreak && cue.milestone && cue.name) {
        const name = this.buffers.get(cue.name);
        const gap = gapSeconds[cue.milestone];
        if (name && name.duration + gap + phrase.duration <= limit) {
          return { phrase, name, gap, seconds: name.duration + gap + phrase.duration };
        }
      }
      return { phrase, seconds: phrase.duration };
    }
    const fallback = !isBreak && this.buffers.get('try');
    return fallback && fallback.duration <= limit ? { phrase: fallback, seconds: fallback.duration } : undefined;
  }

  destroy(): void {
    this.controller.abort();
    this.pool.jobs = this.pool.jobs.filter(job => job.owner !== this);
    for (const clip of this.buffers.values()) this.pool.used -= bytes(clip);
    this.buffers.clear();
  }
}
