import { bus } from '../core/events';
import type { CallerCue, CallerName } from './callerC';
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
type Call = { priority: number; seconds: number; play: (end: () => void) => (() => void) | null };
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
  private nextBreak = 0;

  constructor(private readonly mode: Exclude<CommentaryMode, 'off'>, private readonly audio: VoiceAudio, names: readonly CallerName[] = []) {
    this.volume = audio.commentaryVolume;
    const offState = bus.on('state:changed', () => this.syncVolume());
    const offStalled = audio.onStalled(() => this.stop());
    document.addEventListener('visibilitychange', this.onVisibility);
    window.addEventListener('pagehide', this.stop);
    this.unsubscribe = () => {
      offState();
      offStalled();
      document.removeEventListener('visibilitychange', this.onVisibility);
      window.removeEventListener('pagehide', this.stop);
    };
    if (mode === 'caller-c') {
      this.caller = new CallerCCache(audio, names);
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
    this.speed = speed;
    if (this.pending && this.pending.seconds > durationLimit(this.pending.priority, speed)) this.pending = undefined;
    if (this.active && this.active.call.seconds > durationLimit(this.active.call.priority, speed)) this.stop();
  }

  offer(key: string, text: string, cue: CallerCue = {}): void {
    if (this.loading.signal.aborted || !text || document.hidden || this.audio.commentaryVolume === 0) return;
    const clip = commentaryClipFor(key);
    if (!clip || (this.pending && this.pending.priority > clip.priority)) return;
    if (this.caller) {
      if (clip.priority >= 3) { this.stop(); return; }
      const isBreak = clip.id === 'line-break';
      if (isBreak ? performance.now() < this.nextBreak : clip.id !== 'try' && clip.id !== 'bonus-try') return;
      const selection = this.caller.select(isBreak, cue, durationLimit(clip.priority, this.speed));
      if (!selection) return;
      this.pending = {
        priority: clip.priority, seconds: selection.seconds,
        play: end => {
          const cancel = this.audio.playCommentaryClip(selection.phrase, end, selection.name, selection.gap);
          if (cancel && isBreak) this.nextBreak = performance.now() + 8000;
          return cancel;
        },
      };
      return;
    }
    const buffer = this.buffers.get(clip.id);
    const call = this.mode === 'phone' ? this.phoneCall(clip.priority, text) : buffer && {
      priority: clip.priority,
      seconds: buffer.duration,
      play: (end: () => void) => this.audio.playCommentaryClip(buffer, end),
    };
    if (call && call.seconds <= durationLimit(call.priority, this.speed)) this.pending = call;
  }

  flush(): void {
    const call = this.pending;
    this.pending = undefined;
    if (!call || document.hidden || this.audio.commentaryVolume === 0) return;
    if (this.active && this.active.call.priority >= call.priority) return;
    this.stop();
    const end = (): void => {
      if (this.active?.call === call) this.stop();
    };
    const cancel = call.play(end);
    if (!cancel) return;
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
    const active = this.active;
    this.active = undefined;
    if (!active) return;
    clearTimeout(active.timeout);
    active.cancel();
    this.audio.duckCrowdForCommentary(false);
  };

  destroy(): void {
    this.stop();
    this.loading.abort();
    this.caller?.destroy();
    this.unsubscribe();
  }
}
