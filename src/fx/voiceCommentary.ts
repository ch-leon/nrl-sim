import { bus } from '../core/events';
import type { AudioEngine } from './audio';
import { commentaryClipFor, commentaryClips, type CommentaryClipId } from './commentaryClips';

export type CommentaryMode = 'off' | 'stock' | 'phone';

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

type VoiceAudio = Pick<AudioEngine, 'commentaryVolume' | 'loadCommentaryClip' | 'playCommentaryClip' | 'duckCrowdForCommentary' | 'onStalled'>;
type Call = { priority: number; seconds: number; play: (end: () => void) => (() => void) | null };
type ActiveCall = { call: Call; cancel: () => void; timeout: ReturnType<typeof setTimeout> };

function commentaryFits(priority: number, seconds: number, speed: number): boolean {
  if (speed < 4) return seconds <= 4;
  // Whistles can run over the break or final card. Open play gets shorter as the match speeds up.
  if (priority >= 3) return seconds <= 4;
  return priority === 2 && seconds <= (speed >= 8 ? 2.5 : 3);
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

  constructor(private readonly mode: Exclude<CommentaryMode, 'off'>, private readonly audio: VoiceAudio) {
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
    this.volume = volume;
  }

  setSpeed(speed: number): void {
    this.speed = speed;
    if (this.active && !commentaryFits(this.active.call.priority, this.active.call.seconds, speed)) this.stop();
  }

  offer(key: string, text: string): void {
    if (!text || document.hidden || this.audio.commentaryVolume === 0) return;
    const clip = commentaryClipFor(key);
    if (!clip || (this.pending && this.pending.priority > clip.priority)) return;
    const buffer = this.buffers.get(clip.id);
    const call = this.mode === 'phone' ? this.phoneCall(clip.priority, text) : buffer && {
      priority: clip.priority,
      seconds: buffer.duration,
      play: (end: () => void) => this.audio.playCommentaryClip(buffer, end),
    };
    if (call && commentaryFits(call.priority, call.seconds, this.speed)) this.pending = call;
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
    this.unsubscribe();
  }
}
