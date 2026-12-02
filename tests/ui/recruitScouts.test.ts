// tests/ui/recruitScouts.test.ts — SEND THE SCOUTS on the Recruit screen (#994) on the
// stand-in DOM, on a saved League career: the button only in the club loop, off with its
// reason, a confirm that names no one, Cancel that spends nothing, a confirm that spends
// the Smarts, marks the new faces and survives a reload, and the Build, facility card and
// Guide lines that say what the scouts do.
import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bus, type Events } from '../../src/core/events';
import { __setStorage, __unlockSaves, installImportedSave, loadSlot, setActiveSlot } from '../../src/core/save';
import { getState, loadState, newCardWeek, setState, type GameState } from '../../src/core/state';
import { liveMatchKey, slotKey } from '../../src/core/storageKeys';
import { clearHeldWeek, clearTickHooks } from '../../src/core/time';
import { FACILITY_CATALOG } from '../../src/data/facility';
import { previewRefresh } from '../../src/systems/recruitRefresh';
import { closeModal, closeScreen } from '../../src/ui/dom';
import { CLUB_PAGES, guidePageForCareer } from '../../src/ui/guide/pages';
import { facilityBlurb, openBuildScreen, openFacilityPopup } from '../../src/ui/screens/build';
import { openRecruitScreen, scoutsBackText, scoutsCountText } from '../../src/ui/screens/recruit';
import { StubNode, stubDocument } from './stubDom';

const fixture = (path: string) => readFileSync(new URL(`../fixtures/saves/league-career/${path}`, import.meta.url), 'utf8');
const bytes = new Map<string, string>();
const body = (): StubNode => document.body as unknown as StubNode;
const screen = (): StubNode => body().querySelector('[data-screen-key="recruit"]') ?? body();
const scouts = (): StubNode => body().querySelector('[data-recruit-scouts]')!;
const dialog = (): StubNode | null => body().querySelector('[data-scouts-dialog]');
const amount = (n: StubNode): string | undefined => n.querySelector('[data-currency="smarts"]')?.querySelector('.nrl-num')?.textContent;
const rows = (): string[] => body().querySelectorAll('[data-row-player]').map(r => r.attrs['data-row-player']!);

/** A saved week-6 League career with a Scout Office at `level` (0: none) and `smarts` in the bank. */
function install(level: 0 | 1 | 2 | 3, smarts: number, extra: Partial<GameState> = {}): void {
  const result = installImportedSave(fixture('v32-au-week-6.json'), 1);
  if (!result.ok) throw Error(result.message);
  const s = result.state;
  const others = s.facilities.filter(f => f.defId !== 'scoutOffice');
  const saved: GameState = { ...s, facilities: level ? [...others, { id: 'scouts-office', defId: 'scoutOffice', level, x: 0, y: 0 }] : others,
    clubLoop: { ...s.clubLoop, smarts }, ...extra };
  expect(installImportedSave(JSON.stringify(saved), 1).ok).toBe(true);
  reload();
}

function reload(): void {
  const loaded = loadSlot(1);
  if (loaded.status !== 'ok') throw Error('expected the career');
  loadState(loaded.state);
}

let toasts: Events['ui:notify'][] = [];

beforeEach(() => {
  stubDocument();
  vi.stubGlobal('HTMLElement', StubNode);
  vi.stubGlobal('requestAnimationFrame', () => 1);
  vi.stubGlobal('cancelAnimationFrame', () => {});
  bytes.clear();
  const store = { getItem: (k: string) => bytes.get(k) ?? null, setItem: (k: string, v: string) => { bytes.set(k, v); }, removeItem: (k: string) => { bytes.delete(k); } };
  vi.stubGlobal('localStorage', store);
  __setStorage(store);
  __unlockSaves();
  setActiveSlot(1);
  toasts = [];
  bus.on('ui:notify', n => { toasts.push(n); });
});

afterEach(() => {
  closeModal();
  closeScreen();
  clearHeldWeek();
  clearTickHooks();
  bus.clear();
  __setStorage(null);
  vi.unstubAllGlobals();
});

describe('SEND THE SCOUTS on Recruit', () => {
  it('shows in a League career with Card Week off, beside Sort, with its price; a Card Week career has none', () => {
    install(1, 40);
    openRecruitScreen();
    const head = screen().querySelector('.nrl-screen-tools') ?? body().querySelectorAll('.nrl-screen-tools')[0]!;
    const tools = head.children;
    expect(tools.indexOf(scouts())).toBe(tools.findIndex(n => 'data-sort-menu' in n.attrs) - 1);
    expect(scouts().style.display).toBe('');
    expect(scouts().disabled).toBe(false);
    expect(scouts().words()).toMatch(/Send the scouts/);
    expect(amount(scouts().querySelector('[data-scouts-price]')!)).toBe('40');
    expect(scouts().querySelector('[data-scouts-why]')!.hidden).toBe(true);
    closeScreen();

    setState({ cardWeek: newCardWeek(5) });
    openRecruitScreen();
    expect(scouts().style.display).toBe('none');
  });

  it.each([
    ['no Scout Office', 0, 400, 'Needs a Scout Office'],
    ['too little Smarts', 1, 28, 'Need 12 more Smarts'],
  ] as const)('is off with %s and says why', (_label, level, smarts, why) => {
    install(level, smarts);
    openRecruitScreen();
    expect(scouts().disabled).toBe(true);
    expect(scouts().querySelector('[data-scouts-why]')!.textContent).toBe(why);
    expect(scouts().querySelector('[data-scouts-why]')!.hidden).toBe(false);
    expect(scouts().querySelector('[data-scouts-price]')!.hidden).toBe(true);
  });

  it('is off while a match is parked, and a confirm opened before it spends nothing', () => {
    install(1, 40);
    openRecruitScreen();
    scouts().click();
    expect(dialog()).not.toBeNull();
    bytes.set(liveMatchKey(1), fixture('live-matches/v32-au-week-6.json'));
    const saved = bytes.get(slotKey(1));
    dialog()!.querySelector('[data-scouts-confirm]')!.click();
    expect(dialog()).toBeNull();
    expect(toasts[toasts.length - 1]!.text).toBe('Finish the current match and week before sending the scouts.');
    expect(getState().clubLoop.smarts).toBe(40);
    expect(bytes.get(slotKey(1))).toBe(saved);
    expect(scouts().disabled).toBe(true);
    expect(scouts().querySelector('[data-scouts-why]')!.textContent).toBe('Finish the week first');
  });

  it('the confirm shows the price, the Smarts left and how many, and no one by name; Cancel changes nothing', () => {
    install(2, 52);
    openRecruitScreen();
    const before = getState();
    const saved = bytes.get(slotKey(1));
    const listed = rows();
    const preview = previewRefresh(before);
    if (!preview.ok) throw Error(preview.message);
    scouts().click();
    const d = dialog()!;
    expect(amount(d.querySelector('[data-scouts-cost]')!)).toBe('40');
    expect(amount(d.querySelector('[data-scouts-left]')!)).toBe('12');
    expect(d.querySelector('[data-scouts-faces]')!.querySelector('.nrl-num')!.textContent).toBe('6');
    expect(d.words()).toMatch(/Six new faces for the Recruit list/);
    // No peeking: the new faces are not paid for yet.
    expect(preview.preview.players).toHaveLength(6);
    for (const p of preview.preview.players) {
      expect(d.words()).not.toContain(p.name);
      expect(d.words()).not.toContain(p.name.split(' ').pop()!);
    }
    d.querySelector('[data-scouts-cancel]')!.click();
    expect(dialog()).toBeNull();
    expect(getState()).toBe(before);
    expect(bytes.get(slotKey(1))).toBe(saved);
    expect(rows()).toEqual(listed);
    expect(body().querySelector('[data-recruit-new]')).toBeNull();
  });

  it('a confirm spends the Smarts, lists the new faces first marked New, counts the trip, and a reload keeps both', () => {
    install(2, 52);
    openRecruitScreen();
    const sub = () => body().querySelector('.nrl-recruit-sub')!;
    expect(sub().textContent).toContain('scouts not out this season');
    const preview = previewRefresh(getState());
    if (!preview.ok) throw Error(preview.message);
    const faces = preview.preview.players.map(p => p.id);
    scouts().click();
    dialog()!.querySelector('[data-scouts-confirm]')!.click();
    expect(dialog()).toBeNull();
    expect(getState().clubLoop.smarts).toBe(12);
    expect(getState().clubLoop.recruitRefresh).toEqual({ season: getState().season, used: 1 });
    // The whole list, the new faces first and marked.
    expect(rows().slice(0, 6)).toEqual(expect.arrayContaining(faces));
    expect(body().querySelectorAll('[data-recruit-new]').map(n => n.closest('[data-row-player]')!.attrs['data-row-player']).sort()).toEqual([...faces].sort());
    expect(toasts[toasts.length - 1]).toMatchObject({ text: 'Six new names, coach. One of them can apparently catch.', kind: 'success' });
    expect(sub().textContent).toContain('scouts out once this season');
    // The next trip is dearer, and the bank can't cover it.
    expect(scouts().querySelector('[data-scouts-why]')!.textContent).toBe('Need 68 more Smarts');
    // Reload: the Smarts stay spent and the new faces stay on the list; the New marks go with the screen.
    closeScreen();
    reload();
    expect(getState().clubLoop.smarts).toBe(12);
    openRecruitScreen();
    expect(body().querySelector('[data-recruit-new]')).toBeNull();
    body().querySelector('[data-show-all]')?.click();
    expect(rows()).toEqual(expect.arrayContaining(faces));
    expect(body().querySelector('.nrl-recruit-sub')!.textContent).toContain('scouts out once this season');
  });

  it('when the Smarts moved under the confirm, it shows the new preview and asks again, spending nothing', () => {
    install(1, 40);
    openRecruitScreen();
    scouts().click();
    setState({ clubLoop: { ...getState().clubLoop, smarts: 50 } });
    const saved = bytes.get(slotKey(1));
    dialog()!.querySelector('[data-scouts-confirm]')!.click();
    expect(getState().clubLoop.smarts).toBe(50);
    expect(bytes.get(slotKey(1))).toBe(saved);
    const d = dialog()!;
    expect(d.querySelector('[data-scouts-confirm-status]')!.textContent).toMatch(/changed\. Check the new preview/);
    expect(amount(d.querySelector('[data-scouts-left]')!)).toBe('10');
    d.querySelector('[data-scouts-confirm]')!.click();
    expect(getState().clubLoop.smarts).toBe(10);
  });

  it('counts the trips under the header', () => {
    expect(scoutsCountText(0)).toBe('scouts not out this season');
    expect(scoutsCountText(1)).toBe('scouts out once this season');
    expect(scoutsCountText(2)).toBe('scouts out twice this season');
    expect(scoutsCountText(3)).toBe('scouts out 3 times this season');
    expect(scoutsBackText(4)).toBe('Four new names, coach. One of them can apparently catch.');
    expect(scoutsBackText(8)).toMatch(/^Eight new names/);
  });
});

describe('what the Scout Office and the Guide say about the scouts', () => {
  it('the Build tile and the facility card say it sends the scouts, and how many by level', () => {
    install(1, 0);
    const def = FACILITY_CATALOG.scoutOffice;
    expect(facilityBlurb(def, { level: 2, reputation: 30, loop: true })).toMatch(/^Makes 5 Smarts a week\. Sends the scouts from Recruit: 6 new faces from 40 Smarts\./);
    expect(facilityBlurb(def, { level: 1, reputation: 30 })).not.toMatch(/scouts/);

    openBuildScreen(null);
    expect(body().querySelector('[data-facility="scoutOffice"]')!.words()).toMatch(/3 Smarts a week · the scouts: 4 new faces/);
    closeScreen();

    openFacilityPopup(getState().facilities.find(f => f.defId === 'scoutOffice')!);
    const [now, next] = body().querySelector('[data-facility-popup]')!.querySelectorAll('[data-facility-loop]');
    expect(now!.words()).toMatch(/Sends the scouts from Recruit: 4 new faces/);
    expect(next!.words()).toMatch(/Sends the scouts from Recruit: 6 new faces/);
    closeModal();

    setState({ cardWeek: newCardWeek(5) });
    openFacilityPopup(getState().facilities.find(f => f.defId === 'scoutOffice')!);
    expect(body().querySelector('[data-facility-popup]')!.words()).not.toMatch(/scouts/);
  });

  it('the Guide’s Recruiting and Grounds say what the scouts do; a Card Week career reads as before', () => {
    install(1, 0);
    const words = (id: string, state: GameState) => JSON.stringify(guidePageForCareer(CLUB_PAGES.find(p => p.id === id)!, state).sections);
    const loop = getState();
    const recruiting = guidePageForCareer(CLUB_PAGES.find(p => p.id === 'squad')!, loop).sections.find(s => s.heading === 'Recruiting')!;
    expect(recruiting.bullets![recruiting.bullets!.length - 1]).toMatch(/^Send the scouts \(Recruit, beside Sort\).*needs a Scout Office and costs 40 Smarts.*4 \/ 6 \/ 8 new faces/);
    expect(words('grounds', loop)).toMatch(/Scout Office \(\$25,000\): 3 \/ 5 \/ 7 Smarts a week by level; sends the scouts \(4 \/ 6 \/ 8 new faces by level\)/);
    const cardWeek = { ...loop, cardWeek: newCardWeek(5) };
    expect(words('squad', cardWeek)).not.toMatch(/scouts/i);
  });
});
