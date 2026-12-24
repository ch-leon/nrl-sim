import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { analyticsSetup, type AnalyticsEnv, type AnalyticsPage } from '../../src/analytics/config';
import { shareChoice } from '../../src/analytics/consent';
import { __analyticsStatus, __resetAnalytics, canAskToShare, setShareStats, shareStatsState, startAnalytics, startErrorReporting, track, type ClientLoader } from '../../src/analytics';
import { SHARE_STATS_KEY } from '../../src/core/storageKeys';
import { askToShareStats, shareStatsRow } from '../../src/ui/shareStats';
import { closeModal, getRoot } from '../../src/ui/dom';
import { stubLocalStorage } from '../commercial/memStorage';
import { StubNode, stubDocument } from '../ui/stubDom';

// #455: play stats go only after the player says yes, and stop when they say no.

const PROD: AnalyticsEnv = { DEV: false, MODE: 'production', VITE_POSTHOG_KEY: 'phc_TESTtoken0123456789abcdef' };
const PAGE: AnalyticsPage = { hash: '', search: '', labs: false, automated: false };
const YES: AnalyticsPage = { ...PAGE, consent: true };
const now = (run: () => void): void => run();
let sent: string[];
const load: ClientLoader = async () => ({ createClient: () => ({ capture: (name) => void sent.push(name) }) });

beforeEach(() => {
  sent = [];
  stubLocalStorage();
  __resetAnalytics();
});
afterEach(() => {
  __resetAnalytics();
  vi.unstubAllGlobals();
});

describe('sharing play stats (#455)', () => {
  it('is off without a yes, whether they were never asked or said no', async () => {
    expect(analyticsSetup(PROD, PAGE)).toEqual({ off: 'no-consent' });
    expect(analyticsSetup(PROD, { ...PAGE, consent: false })).toEqual({ off: 'no-consent' });
    const loader = vi.fn(load);
    track('career_started', { difficulty: 'normal' });
    await startErrorReporting({ env: PROD, page: PAGE, load: loader, defer: now });
    await startAnalytics({ env: PROD, page: PAGE, load: loader, defer: now });
    expect(loader).not.toHaveBeenCalled();
    expect(sent).toEqual([]);
  });

  it('asks once, and only where a yes would send something', () => {
    expect(canAskToShare({ env: PROD, page: PAGE })).toBe(true);
    for (const page of [{ ...PAGE, doNotTrack: true }, { ...PAGE, automated: true }, { ...PAGE, labs: true }]) {
      expect(canAskToShare({ env: PROD, page })).toBe(false);
    }
    expect(canAskToShare({ env: { ...PROD, VITE_POSTHOG_KEY: '' }, page: PAGE })).toBe(false);
    setShareStats(false);
    expect(localStorage.getItem(SHARE_STATS_KEY)).toBe('no');
    expect(canAskToShare({ env: PROD, page: PAGE })).toBe(false);
  });

  it('reads anything but a kept answer as not asked', () => {
    localStorage.setItem(SHARE_STATS_KEY, 'true');
    expect(shareChoice()).toBeNull();
  });

  it('a no mid-career stops sending at once', async () => {
    await startAnalytics({ env: PROD, page: YES, load, defer: now });
    track('career_started', { difficulty: 'normal' });
    expect(sent).toEqual(['career_started']);
    setShareStats(false);
    track('season_finished', {});
    expect(sent).toEqual(['career_started']);
    expect(__analyticsStatus().status).toBe('off');
  });

  it('a no that cannot be written leaves no yes behind', () => {
    setShareStats(true);
    const full = vi.spyOn(localStorage, 'setItem').mockImplementation(() => { throw new Error('full'); });
    setShareStats(false);
    expect(shareChoice()).toBe('no');
    expect(localStorage.getItem(SHARE_STATS_KEY)).toBeNull();
    full.mockRestore();
  });

  it('a no in another tab stops this one', async () => {
    await startAnalytics({ env: PROD, page: YES, load, defer: now });
    localStorage.setItem(SHARE_STATS_KEY, 'no');
    track('season_finished', {});
    expect(sent).toEqual([]);
    expect(__analyticsStatus().status).toBe('off');
  });

  it('off then on again on the title starts it again', async () => {
    await startErrorReporting({ env: PROD, page: YES, load, defer: now });
    setShareStats(false);
    expect(__analyticsStatus().status).toBe('idle');
    await startErrorReporting({ env: PROD, page: YES, load, defer: now });
    expect(__analyticsStatus().status).toBe('ready');
  });

  it('tells Settings when the browser has already said no, and when there is nothing to switch', () => {
    expect(shareStatsState({ env: PROD, page: YES })).toBe('on');
    expect(shareStatsState({ env: PROD, page: PAGE })).toBe('off');
    expect(shareStatsState({ env: PROD, page: { ...YES, doNotTrack: true } })).toBe('browser-off');
    expect(shareStatsState({ env: { ...PROD, VITE_POSTHOG_KEY: '' }, page: YES })).toBe('none');
    expect(shareStatsRow()).toBeNull(); // vitest never sends
  });
});

describe('the question', () => {
  beforeEach(() => stubDocument());
  afterEach(() => closeModal());

  it.each([['No thanks', 'no'], ['Share stats', 'yes']])('%s keeps the answer and closes', async (label, kept) => {
    const done = askToShareStats();
    const root = getRoot() as unknown as StubNode;
    const buttons = root.all().filter((n) => n.tagName === 'BUTTON');
    expect(buttons.map((b) => b.textContent)).toEqual(['No thanks', 'Share stats']); // no ✕: closing is not an answer
    buttons.find((b) => b.textContent === label)!.click();
    await done;
    expect(shareChoice()).toBe(kept);
    expect(root.querySelector('[data-share-ask]')).toBeNull();
  });
});
