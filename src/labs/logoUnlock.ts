// The way into Developer settings on a testing build (Leon, 8 Dec 2026): five quick taps on the
// title's logo (the wordmark on the save slots) show the Settings entry on this device, with a
// toast. Hide developer settings, on the page, takes it away again. Nothing else changes.
//
// No imports beyond flags and the bus, so the title can wire it without pulling in the page.
import { bus } from '../core/events';
import { devSettingsBuildOn, devSettingsUnlocked, setDevSettingsUnlocked } from './flags';

/** Taps it takes, and the time from the first of them to the last. */
export const LOGO_TAPS = 5;
export const LOGO_TAP_WINDOW_MS = 2000;
export const DEV_UNLOCKED_TEXT = 'Developer settings unlocked';

/**
 * Counts taps: true on a tap that makes LOGO_TAPS within LOGO_TAP_WINDOW_MS of the first of them.
 * A slow tap only slides the window on; after a hit the count starts again.
 */
export function logoTapCounter(): (at: number) => boolean {
  let taps: number[] = [];
  return (at) => {
    taps = [...taps, at].slice(-LOGO_TAPS);
    if (taps.length < LOGO_TAPS || at - taps[0]! > LOGO_TAP_WINDOW_MS) return false;
    taps = [];
    return true;
  };
}

/**
 * Listen for the gesture on `logo`. A plain click listener: no role, no cursor, no focus, so the
 * logo does not look like a control; TITLE_CSS stops text selection, the callout and double-tap
 * zoom on it. Once the entry is unlocked, taps do nothing; with the build switch off
 * (VITE_DEV_SETTINGS=0) they always do nothing, though ?labs=1 still shows the page. A release
 * build (VITE_RELEASE, labs/flags.ts releaseBuild) turns the switch off and shuts ?labs=1 too.
 */
export function watchLogoTaps(logo: HTMLElement, now: () => number = Date.now): void {
  const tap = logoTapCounter();
  logo.addEventListener('click', () => {
    if (!devSettingsBuildOn() || devSettingsUnlocked() || !tap(now())) return;
    setDevSettingsUnlocked(true);
    if (devSettingsUnlocked()) bus.emit('ui:notify', { text: DEV_UNLOCKED_TEXT, kind: 'info' });
  });
}
