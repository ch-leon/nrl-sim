import { bus } from '../core/events';
import { getState, type Fixture } from '../core/state';
import { watchTitle, type CallerTitle } from './callerCTitle';
import { hasCallerClip } from './callerCAssets';
import type { CallerName } from './callerC';
import { commentaryNicknames } from '../data/commentaryNames';
import { awardClip, callerInterruption, callerRoutine, type CallerLine } from './callerCGeneral';
import { CallerCCache } from './callerCCache';
import type { AudioEngine } from './audio';
import { commentaryClipFor, commentaryClips, type CommentaryClipId } from './commentaryClips';

export type CommentaryMode = 'off' | 'stock' | 'phone' | 'caller-c';

const PHONE_RATE = 1.14;
let phoneUnlocked = false;
let phoneUnlockPending = false;

function phoneSpeech(): SpeechSynthesis | undefined {
  return typeof SpeechSynthesisUtterance === 'undefined' ? undefined : globalThis.speechSynthesis;
}

/** iOS needs the first speak() in the gesture itself, even if Web Audio is already running. */
export function unlockPhoneVoice(): void {
  const speech = phoneSpeech();
  if (!speech || phoneUnlocked || phoneUnlockPending) return;
  speech.getVoices(); // Start loading the voice list. Each call reads it again when it needs a voice.
  const primer = new SpeechSynthesisUtterance('Footy');
  primer.volume = 0;
  phoneUnlockPending = true;
  primer.onstart = primer.onend = () => { phoneUnlocked = true; phoneUnlockPending = false; };
  primer.onerror = () => { phoneUnlocked = phoneUnlockPending = false; };
  speech.speak(primer);
}

type VoiceAudio = Pick<AudioEngine, 'commentarySampleRate' | 'commentaryVolume' | 'loadCommentaryClip' | 'playCommentaryClip' | 'duckCrowdForCommentary' | 'onStalled'>;
type Call = {
  priority: number;
  seconds: number;
  /** A slow frame can leave a routine call behind the current phase. */
  phaseStart?: number;
  joke?: boolean;
  award?: 'penalty' | 'turnover';
  aside?: string;
  play: (end: () => void) => (() => void) | null;
};
type ActiveCall = { call: Call; cancel: () => void; timeout: ReturnType<typeof setTimeout> };

function durationLimit(priority: number, speed: number): number {
  if (speed < 4) return 4;
  // Whistles can run over the break or final card. Open play gets shorter as the match speeds up.
  if (priority >= 3) return 4;
  if (priority !== 2) return 0;
  return speed >= 8 ? 2.5 : 3;
}

/** One match's voice. Keep one candidate per frame and never queue speech behind the picture. */
export class VoiceCommentary {
  private readonly buffers = new Map<CommentaryClipId, AudioBuffer>();
  private readonly loading = new AbortController();
  private readonly unsubscribe: () => void;
  private pending: Call | undefined;
  private active: ActiveCall | undefined;
  private speed = 1;
  private volume: number;

  private readonly caller?: CallerCCache;
  private nextRoutine = 0;
  private breakName: CallerName | undefined;
  private clearAside: (() => void) | undefined;

  constructor(private readonly mode: Exclude<CommentaryMode, 'off'>, private readonly audio: VoiceAudio, names: readonly CallerName[] = [], former = false, final?: Fixture) {
    this.volume = audio.commentaryVolume;
    const offState = bus.on('state:changed', () => this.syncVolume());
    const offStalled = audio.onStalled(() => this.stop());
    document.addEventListener('visibilitychange', this.onVisibility);
    window.addEventListener('pagehide', this.stop);
    const watch = mode === 'caller-c' && final && (hasCallerClip('repeat') || hasCallerClip('redemption'))
      ? watchTitle(final, getState(), getState, key => this.title(key)) : undefined;
    this.unsubscribe = () => {
      watch?.();
      offState();
      offStalled();
      document.removeEventListener('visibilitychange', this.onVisibility);
      window.removeEventListener('pagehide', this.stop);
    };
    if (mode === 'caller-c') {
      this.caller = new CallerCCache(audio, names, former, !!watch);
      if (this.volume > 0) this.caller.warm();
    }
    if (mode === 'stock') {
      const { signal } = this.loading;
      for (const { id } of commentaryClips) {
        void audio.loadCommentaryClip(`${import.meta.env.BASE_URL}audio/commentary/${id}.m4a`, signal)
          .then(buffer => { if (buffer && !signal.aborted) this.buffers.set(id, buffer); });
      }
    }
  }

  private title(key: CallerTitle): void {
    if (this.pending || this.active || this.loading.signal.aborted || document.hidden || !this.audio.commentaryVolume) return;
    const clip = this.caller?.selectRoutine(key, 4);
    if (!clip) return;
    this.pending = { priority: 4, seconds: clip.seconds, play: end => this.audio.playCommentaryClip(clip.phrase, end) };
    this.flush();
  }

  private onVisibility = (): void => {
    if (document.hidden) this.stop();
  };

  private syncVolume(): void {
    const volume = this.audio.commentaryVolume;
    // An utterance's volume is fixed once it starts. Drop it if the listener changes it.
    if (volume === 0 || (this.mode === 'phone' && volume !== this.volume)) this.stop();
    if (volume > 0) this.caller?.warm();
    this.volume = volume;
  }

  setSpeed(speed: number): void {
    if (this.caller && this.speed !== speed) this.stop();
    this.speed = speed;
    if (this.pending && this.pending.seconds > durationLimit(this.pending.priority, speed)) this.pending = undefined;
    if (this.active && this.active.call.seconds > durationLimit(this.active.call.priority, speed)) this.stop();
  }

  private offerCaller(cache: CallerCCache, key: string, cue: CallerLine, phaseStart?: number): void {
    if (key.startsWith('half-time:') || key.startsWith('full-time:') || key === 'golden-point') {
      this.stop();
      return;
    }
    const score = key === 'try' || key === 'try:bonus';
    const award = awardClip(key);
    // A bin can be announced in the same frame as the whistle that caused it.
    if (key.split(':', 1)[0] === 'sin-bin' && this.pending?.award === 'penalty') return;
    // Even without an available recording, don't talk over a score or an injury.
    if (score || award || key === 'scrum-win:steal' || key === 'conversion:good' || key === 'penalty-goal:good' || key === 'field-goal:good'
      || callerInterruption(key.split(':', 1)[0]!)) {
      this.clearAside?.();
      if (this.active?.call.priority === 1 || this.active?.call.joke) this.stop();
      if (this.pending?.priority === 1 || this.pending?.joke) this.pending = undefined;
    }
    const isBreak = key === 'line-break';
    const routine = callerRoutine(key, cue);
    if (!score && !isBreak && !routine) return;
    const priority = score ? 2 : 1;
    if (!score && (this.speed >= 4 || this.pending?.priority === 2)) return;
    // Explain a referee's decision before more chatter, even just after a routine call.
    if (!score && !award && (this.pending?.award || performance.now() < this.nextRoutine)) return;
    const limit = durationLimit(priority, this.speed);
    // Keep the score at fast speeds, even if a short joke would also fit.
    const payoff = cue.payoff && !cue.milestone && !cue.story;
    const repeated = score && cue.name && cue.name === this.breakName && performance.now() < this.nextRoutine;
    const brief = (this.speed >= 4 || repeated) && !cue.milestone && !cue.story;
    const line = brief ? (cue.front ? { front: true } : {}) : cue;
    const selection: ReturnType<CallerCCache['select']> = routine
      ? cache.selectRoutine(routine, limit)
      : cache.select(isBreak, line, limit);
    if (!selection) return;
    let aside = cue.award;
    if (routine === 'scrum-joke' && cue.scrumJoke) aside = aside ? aside + '\n' + cue.scrumJoke : cue.scrumJoke;
    if (isBreak && cue.name && !hasCallerClip(cue.name)) {
      aside = commentaryNicknames[cue.name] + (cue.one ? ' · One to beat!' : ' · Straight through!');
    }
    this.pending = {
      priority, seconds: selection.seconds,
      ...(award ? { award: key.startsWith('penalty') ? 'penalty' as const : 'turnover' as const } : {}),
      joke: routine === 'scrum-joke' || (!!payoff && this.speed < 4),
      ...(aside ? { aside } : {}),
      ...(!score && phaseStart !== undefined ? { phaseStart } : {}),
      play: end => {
        const cancel = this.audio.playCommentaryClip(selection.phrase, end, selection.name, selection.gap);
        if (cancel && !score) {
          this.nextRoutine = performance.now() + 8000;
          this.breakName = isBreak && selection.name ? cue.name : undefined;
        }
        return cancel;
      },
    };
  }

  offer(key: string, text: string, cue: CallerLine = {}, phaseStart?: number): void {
    if (this.loading.signal.aborted || document.hidden || this.audio.commentaryVolume === 0) return;
    if (this.caller) return this.offerCaller(this.caller, key, cue, phaseStart);
    if (!text) return;
    const clip = commentaryClipFor(key);
    if (!clip || (this.pending && this.pending.priority > clip.priority)) return;
    const buffer = this.buffers.get(clip.id);
    const call = this.mode === 'phone' ? this.phoneCall(clip.priority, text) : buffer && {
      priority: clip.priority,
      seconds: buffer.duration,
      play: (end: () => void) => this.audio.playCommentaryClip(buffer, end),
    };
    if (call && call.seconds <= durationLimit(call.priority, this.speed)) this.pending = call;
  }

  flush(phaseStart?: number, showAside?: (line: string) => () => void): void {
    const call = this.pending;
    this.pending = undefined;
    if (!call || document.hidden || this.audio.commentaryVolume === 0) return;
    if (call.phaseStart !== undefined && call.phaseStart !== phaseStart) return;
    if (this.active && this.active.call.priority >= call.priority) return;
    this.stop();
    const end = (): void => {
      if (this.active?.call === call) this.finishAudio();
    };
    const cancel = call.play(end);
    if (!cancel) return;
    if (call.aside && showAside) {
      const remove = showAside(call.aside);
      const clear = () => {
        clearTimeout(timer);
        remove();
        this.clearAside = undefined;
      };
      const timer = setTimeout(clear, 2400);
      this.clearAside = clear;
    }
    // Cap even a phone voice that never fires its end/error callback or starts late.
    this.active = { call, cancel, timeout: setTimeout(end, (call.seconds + 0.2) * 1000) };
    this.audio.duckCrowdForCommentary(true);
  }

  private phoneCall(priority: number, text: string): Call | undefined {
    const speech = phoneSpeech();
    if (!speech || !phoneUnlocked) return undefined;
    return {
      priority,
      seconds: Math.max(1.5, 0.5 + text.trim().split(/\s+/).length * 0.34),
      play: end => {
        const words = new SpeechSynthesisUtterance(text);
        const voices = speech.getVoices();
        words.voice = voices.find(v => v.lang.toLowerCase() === 'en-au')
          ?? voices.find(v => v.lang.toLowerCase().startsWith('en-')) ?? null;
        words.lang = words.voice?.lang ?? 'en-AU';
        words.volume = this.audio.commentaryVolume;
        words.rate = PHONE_RATE;
        words.pitch = 1.08;
        words.onend = end;
        words.onerror = event => {
          if (event.error === 'not-allowed') phoneUnlocked = false;
          end();
        };
        speech.speak(words);
        return () => {
          words.onend = words.onerror = null;
          if (speech.speaking || speech.pending) speech.cancel();
        };
      },
    };
  }

  stop = (): void => {
    this.pending = undefined;
    this.clearAside?.();
    this.finishAudio();
  };

  // The short chuckle ends before the listener has finished reading the caption.
  private finishAudio(): void {
    const active = this.active;
    this.active = undefined;
    if (!active) return;
    clearTimeout(active.timeout);
    active.cancel();
    this.audio.duckCrowdForCommentary(false);
  }

  destroy(): void {
    this.stop();
    this.loading.abort();
    this.caller?.destroy();
    this.unsubscribe();
  }
}
