// The title's layout is checked in WebKit by scripts/e2e-webkit.mjs (runFlow's T1 at 568×320);
// this pins the CSS, since vitest has no layout.
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { stubLocalStorage } from '../commercial/memStorage';
import { StubNode, stubDocument } from './stubDom';
import { DIFFICULTY_BLURB, TITLE_CSS, loadingTip, showLeagueLoading, showTitleFlow, type TitleChoice } from '../../src/ui/title';
import { GROUND_MAX, NAME_MAX } from '../../src/data/names';
import { DEFAULT_DIFFICULTY, DIFFICULTIES, DIFFICULTY } from '../../src/config';
import { deleteSlot, slotKey, writeSlot } from '../../src/core/save';
import { createNewGame, type GameState } from '../../src/core/state';
import { initLeague } from '../../src/systems/fixtures';

function classicCareer(name: string, seed: number): GameState {
  const state = createNewGame(name, seed);
  state.league = initLeague(state);
  return state;
}
import { bus } from '../../src/core/events';
import { CLASSIC_RETIRED_TEXT } from '../../src/core/classicSave';
import { leagueSlotState } from '../helpers/leagueSlot';
import { __setLabs, setExperiment } from '../../src/labs/flags';
import { closeModal, getRoot } from '../../src/ui/dom';
import { startLeagueCareer } from '../../src/systems/leagueCareerSetup';

describe('the build label (#350 T1)', () => {
  it('sits in the corner, and after the setup on an iPhone SE on its side, never over the panel', () => {
    expect(TITLE_CSS).toMatch(/\.nrl-title-build \{ position: fixed;/);
    const i = TITLE_CSS.indexOf('@media (max-width: 600px) and (orientation: landscape)');
    expect(i).toBeGreaterThan(0);
    expect(TITLE_CSS.slice(i, TITLE_CSS.indexOf('\n}', i))).toContain('.nrl-title-build { position: static;');
  });
});

describe('difficulty guidance at setup (#480)', () => {
  beforeEach(() => { stubLocalStorage(); stubDocument(); });
  afterEach(() => vi.unstubAllGlobals());

  it('the blurb follows the selection and Start uses the selected difficulty', async () => {
    const root = new StubNode('div');
    const result = showTitleFlow(root as unknown as HTMLElement);
    for (const d of ['hard', 'easy', 'normal', 'hard'] as const) {
      root.querySelector(`[data-nrl-difficulty-${d}]`)!.click();
      expect(root.querySelector('[data-nrl-difficulty-blurb]')!.textContent).toBe(DIFFICULTY_BLURB[d]);
      for (const other of DIFFICULTIES) {
        expect(root.querySelector(`[data-nrl-difficulty-${other}]`)!.getAttribute('aria-pressed')).toBe(String(other === d));
      }
    }
    await vi.dynamicImportSettled();
    root.querySelector('[data-nrl-start]')!.click();
    expect((await result).difficulty).toBe('hard');
  });

  it('shows the first-career hint with no saves, while an untouched Start is still Normal', async () => {
    const root = new StubNode('div');
    const result = showTitleFlow(root as unknown as HTMLElement);
    expect(root.querySelector('[data-nrl-difficulty-hint]')!.textContent).toBe('First career? Start on Easy.');
    expect(DEFAULT_DIFFICULTY).toBe('normal');
    expect(root.querySelector('[data-nrl-difficulty-normal]')!.getAttribute('aria-pressed')).toBe('true');
    expect(root.querySelector('[data-nrl-difficulty-blurb]')!.textContent).toBe(DIFFICULTY_BLURB.normal);
    await vi.dynamicImportSettled();
    root.querySelector('[data-nrl-start]')!.click();
    expect((await result).difficulty).toBe('normal');
  });

  it.each([1, 2, 3])('hides the hint when slot %s has a career, then shows it after deletion', async (slot) => {
    writeSlot(slot, await leagueSlotState('Test club'));
    const root = new StubNode('div');
    void showTitleFlow(root as unknown as HTMLElement);
    const empty = slot === 1 ? 2 : 1;
    root.querySelector(`[data-nrl-new-${empty}]`)!.click();
    expect(root.querySelector('[data-nrl-difficulty-hint]')).toBeNull();
    root.querySelector('[data-nrl-back]')!.click();
    root.querySelector(`[data-nrl-new-${slot}]`)!.click();
    expect(root.querySelector('[data-nrl-difficulty-hint]')).toBeNull();
    deleteSlot(slot);
    root.querySelector('[data-nrl-back]')!.click();
    root.querySelector(`[data-nrl-new-${empty}]`)!.click();
    expect(root.querySelector('[data-nrl-difficulty-hint]')!.textContent).toBe('First career? Start on Easy.');
  });

  it('pins the blurb wording to the direction of the difficulty numbers', () => {
    expect(DIFFICULTY_BLURB).toEqual({
      easy: 'More money, cheaper wages, rivals a step slower.',
      normal: "The game as it's meant to be played.",
      hard: 'Less money, dearer wages, sharper rivals.',
    });
    expect(DIFFICULTY.easy.startingMoney).toBeGreaterThan(1);
    expect(DIFFICULTY.easy.wages).toBeLessThan(1);
    expect(DIFFICULTY.easy.rivalEdge).toBeLessThan(0);
    expect(DIFFICULTY.normal.startingMoney).toBe(1);
    expect(DIFFICULTY.normal.wages).toBe(1);
    expect(DIFFICULTY.normal.rivalEdge).toBe(0);
    expect(DIFFICULTY.hard.startingMoney).toBeLessThan(1);
    expect(DIFFICULTY.hard.wages).toBeGreaterThan(1);
    expect(DIFFICULTY.hard.rivalEdge).toBeGreaterThan(0);
  });
});


describe('optional coach name at setup (#475)', () => {
  beforeEach(() => { stubLocalStorage(); stubDocument(); });
  afterEach(() => vi.unstubAllGlobals());

  it.each([
    ['', undefined],
    ['   ', undefined],
    ['  Sam   Hale  ', 'Sam Hale'],
    ['S'.repeat(24), 'S'.repeat(24)],
  ])('starts with %j cleaned to %j', async (raw, expected) => {
    const root = new StubNode('div');
    const result = showTitleFlow(root as unknown as HTMLElement);
    const name = root.querySelector('[data-nrl-coachname]')!;
    expect(name).not.toBeNull();
    expect(name.getAttribute('placeholder')).toBe('Coach');
    expect(name.getAttribute('aria-label')).toBe('Your name');
    expect(name.className).toBe(root.querySelector('[data-nrl-clubname]')!.className);
    name.value = raw;
    await vi.dynamicImportSettled();
    root.querySelector('[data-nrl-start]')!.click();
    const choice = await result;
    expect(choice.mode).toBe('new');
    expect(choice.coachName).toBe(expected);
    if (expected === undefined) expect(choice).not.toHaveProperty('coachName');
  });
});

describe('one name limit at setup (#616)', () => {
  beforeEach(() => { stubLocalStorage(); stubDocument(); });
  afterEach(() => vi.unstubAllGlobals());

  /** Type into a name box, tap Start, and say whether the career started. */
  const tryStart = async (field: string, raw: string): Promise<{ root: StubNode; started: boolean; choice: Promise<TitleChoice> }> => {
    const root = new StubNode('div');
    const choice = showTitleFlow(root as unknown as HTMLElement);
    let started = false;
    void choice.then(() => { started = true; });
    await vi.dynamicImportSettled();
    root.querySelector(`[data-nrl-${field}]`)!.value = raw;
    root.querySelector('[data-nrl-start]')!.click();
    await Promise.resolve();
    await Promise.resolve();
    return { root, started, choice };
  };

  it('gives each name box room past the limit, so the reason shows instead of a silent cut', () => {
    const root = new StubNode('div');
    void showTitleFlow(root as unknown as HTMLElement);
    expect(root.querySelector('[data-nrl-clubname]')!.getAttribute('maxlength')).toBe(String(NAME_MAX * 2));
    expect(root.querySelector('[data-nrl-coachname]')!.getAttribute('maxlength')).toBe(String(NAME_MAX * 2));
    expect(root.querySelector('[data-nrl-groundname]')!.getAttribute('maxlength')).toBe(String(GROUND_MAX * 2));
  });

  it.each([
    ['clubname', 'W'.repeat(25), 'At most 24 characters'],
    ['clubname', 'W', 'At least 2 characters'],
    ['clubname', 'Bad\u0000Name', 'Letters, numbers and punctuation only'],
    ['coachname', "Sione Taumalolo-Fa'asavalu", 'At most 24 characters'],
    ['coachname', 'S', 'At least 2 characters'],
    ['coachname', 'Sam\u0085Hale', 'Letters, numbers and punctuation only'],
    ['groundname', 'G'.repeat(49), 'At most 48 characters'],
  ])('%s %j holds Start and says why', async (field, raw, why) => {
    const { root, started } = await tryStart(field, raw);
    expect(started).toBe(false);
    expect(root.querySelector(`[data-nrl-${field}]`)!.getAttribute('aria-invalid')).toBe('true');
    expect(root.querySelector(`[data-nrl-${field}-why]`)!.textContent).toBe(why);
    expect(root.querySelector(`[data-nrl-${field}]`)!.value).toBe(raw); // never cut
  });

  it('24 exactly starts, stored as typed (cleaned)', async () => {
    const { started, choice } = await tryStart('clubname', `  ${'W'.repeat(12)}   ${'W'.repeat(11)} `);
    expect(started).toBe(true);
    expect((await choice).clubName).toBe(`${'W'.repeat(12)} ${'W'.repeat(11)}`);
  });

  it('a name fixed after a refused Start clears its reason and starts', async () => {
    const { root, started, choice } = await tryStart('clubname', 'W'.repeat(25));
    expect(started).toBe(false);
    const box = root.querySelector('[data-nrl-clubname]')!;
    const why = root.querySelector('[data-nrl-clubname-why]')!;
    expect(why.textContent).toBe('At most 24 characters');
    box.value = 'W'.repeat(24);
    root.querySelector('[data-nrl-start]')!.click();
    expect(why.textContent).toBe('');
    expect(box.getAttribute('aria-invalid')).toBe('false');
    expect((await choice).clubName).toBe('W'.repeat(24));
  });

  it('an empty club or ground name starts on the default', async () => {
    const { started, choice } = await tryStart('clubname', '   ');
    expect(started).toBe(true);
    expect((await choice).clubName).toBe('Cavehole Crushers');
  });

  it('pins the reason line: the rename field\'s colour for a fault, gone while the name will do', () => {
    expect(TITLE_CSS).toContain('.nrl-title-why:empty { display: none; }');
    expect(TITLE_CSS).toContain('.nrl-title-input[aria-invalid="true"]');
  });
});

describe('veteran skip (#481)', () => {
  beforeEach(() => { stubLocalStorage(); stubDocument(); });
  afterEach(() => vi.unstubAllGlobals());
  it.each([false, true])('passes openAll only when the toggle is checked (%s)', async (checked) => {
    const root = new StubNode('div');
    const result = showTitleFlow(root as unknown as HTMLElement);
    const toggle = root.querySelector('[data-nrl-open-all]')! as unknown as HTMLInputElement;
    expect(toggle.type).toBe('checkbox');
    toggle.checked = checked;
    await vi.dynamicImportSettled();
    root.querySelector('[data-nrl-start]')!.click();
    const choice = await result;
    expect(choice.openAll).toBe(checked ? true : undefined);
  });
});

import { groundForTown } from '../../src/data/townSetup';

const fixture = vi.hoisted(() => [
  { id: '1', name: 'Exampleton', region: '01', country: 'AU', lat: -30, lon: 150, population: 6000, nickname: 'Wombats' },
  { id: '2', name: 'Sample Bay', region: '02', country: 'NZ', lat: -40, lon: 175, population: 7000, nickname: 'Otters' },
]);
vi.mock('../../src/data/towns.json', () => ({ default: fixture }));

/** The field the keyboard is on, as the stand-in DOM knows it. */
let focused: StubNode | null = null;
class InputNode extends StubNode {
  events: Record<string, (() => void)[]> = {};
  override addEventListener(event: string, fn: () => void): void {
    super.addEventListener(event, fn);
    (this.events[event] ??= []).push(fn);
  }
  enter(value: string): void {
    this.value = value;
    for (const fn of this.events.input ?? []) fn();
  }
  /** The keyboard's return key: true when the field took it (no line break, no form submit). */
  pressEnter(composing = false): boolean {
    let taken = false;
    const e = { key: 'Enter', isComposing: composing, preventDefault: () => { taken = true; } };
    for (const fn of this.events.keydown ?? []) (fn as unknown as (e: object) => void)(e);
    return taken;
  }
  override focus(): void { focused = this; }
  blur(): void { if (focused === this) focused = null; }
}
const settleTowns = async (): Promise<void> => { await vi.dynamicImportSettled(); };
beforeEach(() => {
  stubLocalStorage();
  stubDocument();
  // Native input events, on top of the same tiny DOM the other title tests use.
  document.createElement = ((tag: string) => new InputNode(tag)) as typeof document.createElement;
});
afterEach(() => vi.unstubAllGlobals());

describe('offline town setup (#485)', () => {
  it('keeps names edited while the offline catalogue is loading', async () => {
    const root = new StubNode('div');
    const choice = showTitleFlow(root as unknown as HTMLElement);
    (root.querySelector('[data-nrl-clubname]')! as InputNode).enter('My Early Club');
    (root.querySelector('[data-nrl-groundname]')! as InputNode).enter('My Early Ground');
    await settleTowns();
    root.querySelector('[data-nrl-start]')!.click();
    expect(await choice).toMatchObject({ clubName: 'My Early Club', groundName: 'My Early Ground' });
  });

  it('preselects a listed town and starts with one tap and both names', async () => {
    const root = new StubNode('div');
    const choice = showTitleFlow(root as unknown as HTMLElement);
    await settleTowns();
    const town = root.querySelector('[data-nrl-town]')!;
    expect(town.value).toMatch(/Exampleton|Sample Bay/);
    const club = root.querySelector('[data-nrl-clubname]')!.value;
    const ground = root.querySelector('[data-nrl-groundname]')!.value;
    root.querySelector('[data-nrl-start]')!.click();
    const result = await choice;
    expect(result).toMatchObject({ mode: 'new', clubName: club, groundName: ground });
    expect(result.home?.lat).toBeDefined();
    expect(result.home?.lon).toBeDefined();
  });
  it('picking a town fills both names; edits survive Start', async () => {
    const root = new StubNode('div');
    const choice = showTitleFlow(root as unknown as HTMLElement);
    await settleTowns();
    (root.querySelector('[data-nrl-town]')! as InputNode).enter('Sample Bay, 02, NZ');
    expect(root.querySelector('[data-nrl-clubname]')!.value).toBe('Sample Bay Otters');
    expect(root.querySelector('[data-nrl-groundname]')!.value).toBe(groundForTown('Sample Bay', '2'));
    root.querySelector('[data-nrl-clubname]')!.value = 'My Club';
    root.querySelector('[data-nrl-groundname]')!.value = 'My Ground';
    root.querySelector('[data-nrl-start]')!.click();
    expect(await choice).toMatchObject({ clubName: 'My Club', groundName: 'My Ground', home: { town: 'Sample Bay', country: 'NZ', lat: -40, lon: 175 } });
  });
  it('a long town\'s default club name keeps inside the name limit, and starts (#616)', async () => {
    const root = new StubNode('div');
    const choice = showTitleFlow(root as unknown as HTMLElement);
    await settleTowns();
    (root.querySelector('[data-nrl-town]')! as InputNode).enter('Sydney Central Business District');
    const club = root.querySelector('[data-nrl-clubname]')!.value;
    expect(club).toMatch(/^Sydney (Wombats|Kestrels|Otters|Ironworkers)$/);
    expect(root.querySelector('[data-nrl-clubname]')!.getAttribute('aria-invalid')).toBe('false');
    root.querySelector('[data-nrl-start]')!.click();
    expect((await choice).clubName).toBe(club);
  });
  it('typing an unlisted town starts without stale coordinates, region or country', async () => {
    const root = new StubNode('div');
    const choice = showTitleFlow(root as unknown as HTMLElement);
    await settleTowns();
    (root.querySelector('[data-nrl-town]')! as InputNode).enter('A New Place');
    expect(root.querySelector('[data-nrl-clubname]')!.value).toContain('A New Place');
    root.querySelector('[data-nrl-start]')!.click();
    expect((await choice).home).toEqual({ town: 'A New Place' });
  });
});

describe('one yellow button on the slots screen (#613)', () => {
  /** The hooks of every button in the primary yellow. */
  const yellow = (root: StubNode): string[] =>
    root.querySelectorAll('.nrl-title-btn-go').map((b) => Object.keys(b.attrs).find((k) => k.startsWith('data-nrl-'))!);
  /** Write a League career to `slot` as if at `at` (ms): SaveMeta.updatedAt is what orders the saves. */
  const saveAt = async (slot: number, at: number): Promise<void> => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(at);
    writeSlot(slot, await leagueSlotState(`Club ${slot}`));
    now.mockRestore();
  };
  const slotsScreen = (): StubNode => {
    const root = new StubNode('div');
    void showTitleFlow(root as unknown as HTMLElement);
    return root;
  };

  it('with no saves it is slot 1\'s New game', () => {
    const root = slotsScreen();
    root.querySelector('[data-nrl-back]')!.click(); // a fresh install opens on the setup
    expect(yellow(root)).toEqual(['data-nrl-new-1']);
    // The other slots keep their own button, as an outline (SuperCOOKED 11).
    expect(root.querySelector('[data-nrl-new-2]')!.className).toBe('nrl-title-btn nrl-title-btn-row');
    expect(root.querySelector('[data-nrl-new-3]')!.className).toBe('nrl-title-btn nrl-title-btn-row');
    expect(TITLE_CSS).toContain('.nrl-title-btn-row, .nrl-title-btn-row:hover { background: transparent; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.3);');
  });

  it.each([1, 2, 3])('with one save, in slot %s, it is that Continue and no New game', async (slot) => {
    await saveAt(slot, 1000);
    expect(yellow(slotsScreen())).toEqual([`data-nrl-continue-${slot}`]);
  });

  it('with several saves it is Continue on the one written last', async () => {
    await saveAt(1, 2000);
    await saveAt(3, 1000);
    const two = slotsScreen();
    expect(yellow(two)).toEqual(['data-nrl-continue-1']);
    expect(two.querySelector('[data-nrl-continue-3]')!.className).toBe('nrl-title-btn nrl-title-btn-row');
    await saveAt(2, 3000);
    expect(yellow(slotsScreen())).toEqual(['data-nrl-continue-2']);
    await saveAt(3, 4000);
    expect(yellow(slotsScreen())).toEqual(['data-nrl-continue-3']);
  });

  it('saves with no time kept (from before meta) fall to the first filled slot', async () => {
    for (const slot of [2, 3]) localStorage.setItem(`nrl-sim-save-slot-${slot}`, JSON.stringify(await leagueSlotState(`Club ${slot}`)));
    expect(yellow(slotsScreen())).toEqual(['data-nrl-continue-2']);
  });

  it('with only an unreadable save it is New game on the first empty slot, never the one that replaces it', () => {
    localStorage.setItem('nrl-sim-save-slot-1', '{not a save');
    const root = slotsScreen();
    expect(root.querySelector('[data-nrl-continue-1]')).toBeNull();
    expect(yellow(root)).toEqual(['data-nrl-new-2']);
  });
});

describe('Start while the town list loads (#613)', () => {
  it('is disabled and says why, then reads Start season and starts', async () => {
    const root = new StubNode('div');
    const choice = showTitleFlow(root as unknown as HTMLElement);
    const start = root.querySelector('[data-nrl-start]')!;
    expect(start.disabled).toBe(true);
    expect(start.textContent).toBe('Loading towns…');
    await settleTowns();
    expect(start.disabled).toBe(false);
    expect(start.textContent).toBe('Start season ▸');
    start.click();
    expect((await choice).mode).toBe('new');
  });

  it('a town list that fails to load still leaves Start ready', async () => {
    const towns = fixture.splice(0); // an empty catalogue is refused, like a chunk that never arrived
    try {
      const root = new StubNode('div');
      const choice = showTitleFlow(root as unknown as HTMLElement);
      await settleTowns();
      const start = root.querySelector('[data-nrl-start]')!;
      expect(root.querySelector('[data-nrl-town-status]')!.textContent).toBe('Town list unavailable. Type your own town to start.');
      expect(start.disabled).toBe(false);
      expect(start.textContent).toBe('Start season ▸');
      (root.querySelector('[data-nrl-town]')! as InputNode).enter('A New Place');
      start.click();
      expect((await choice).home).toEqual({ town: 'A New Place' });
    } finally {
      fixture.push(...towns);
    }
  });

  it('a disabled title button takes the raised fill, muted text and no pointer, over the orange', () => {
    const rule = '.nrl-title-btn:disabled, .nrl-title-btn:disabled:hover { background: #1a2540; color: #8f98ab; cursor: default;';
    expect(TITLE_CSS).toContain(rule);
    // Later in the sheet than the yellow rule of equal weight (.nrl-title-btn-go:hover), so it wins.
    expect(TITLE_CSS.indexOf(rule)).toBeGreaterThan(TITLE_CSS.indexOf('.nrl-title-btn-go, .nrl-title-btn-go:hover {'));
  });
});

describe('the phone keyboard on the name fields (#609)', () => {
  const FIELDS = ['[data-nrl-town]', '[data-nrl-clubname]', '[data-nrl-coachname]', '[data-nrl-groundname]'];
  const setup = (): InputNode[] => {
    focused = null;
    const root = new StubNode('div');
    void showTitleFlow(root as unknown as HTMLElement);
    return FIELDS.map((sel) => root.querySelector(sel)! as InputNode);
  };

  it('starts each word with a capital, corrects nothing, and words the return key: next, then done', () => {
    const boxes = setup();
    boxes.forEach((box, i) => {
      expect(box.type).toBe('text');
      expect(box.getAttribute('autocapitalize')).toBe('words');
      expect(box.getAttribute('autocorrect')).toBe('off');
      expect(box.getAttribute('spellcheck')).toBe('false');
      expect(box.getAttribute('enterkeyhint')).toBe(i === boxes.length - 1 ? 'done' : 'next');
    });
  });

  it('the return key does what it says: on to the next name, and off the last one', () => {
    const boxes = setup();
    boxes.forEach((box, i) => {
      box.focus();
      expect(box.pressEnter()).toBe(true);
      expect(focused).toBe(boxes[i + 1] ?? null);
    });
  });

  it('leaves the return key to a keyboard that is still composing a word', () => {
    const [town] = setup();
    town!.focus();
    expect(town!.pressEnter(true)).toBe(false);
    expect(focused).toBe(town);
  });

  it('keeps a drag past the end of the details list in the list', () => {
    const i = TITLE_CSS.indexOf('.nrl-title-details {');
    expect(i).toBeGreaterThanOrEqual(0);
    const details = TITLE_CSS.slice(i, TITLE_CSS.indexOf('}', i));
    expect(details).toContain('overflow-y: auto');
    expect(details).toContain('overscroll-behavior: contain');
  });
});

describe('League setup destination', () => {
  beforeEach(() => { stubLocalStorage(); stubDocument(); });
  afterEach(() => vi.unstubAllGlobals());

  it('starts a League career and carries the occupied save through confirmation', async () => {
    const original = await leagueSlotState('Existing club');
    writeSlot(1, original);
    const root = new StubNode('div');
    const choice = showTitleFlow(root as unknown as HTMLElement);
    expect(root.querySelector('[data-nrl-career-mode-classic]')).toBeNull();
    expect(root.querySelector('[data-nrl-career-mode-league]')).toBeNull();
    root.querySelector('[data-nrl-new-1]')!.click();
    await vi.dynamicImportSettled();
    root.querySelector('[data-nrl-start]')!.click();
    root.querySelector('[data-nrl-start-confirm]')!.click();
    expect(await choice).toMatchObject({
      mode: 'new', careerMode: 'league', destination: { slot: 1, expectedOriginal: JSON.stringify(original) },
    });
    expect(localStorage.getItem(slotKey(1))).toBe(JSON.stringify(original));
  });

  it('shows a Classic save as an empty slot, says so once, deletes nothing, and a League career replaces it', async () => {
    writeSlot(1, classicCareer('Classic Club', 54));
    const classic = localStorage.getItem(slotKey(1))!;
    const league = await leagueSlotState('League Club');
    writeSlot(2, league);
    const kept = localStorage.getItem(slotKey(2));
    const said: string[] = [];
    bus.on('ui:notify', (e) => { said.push(e.text); });
    const root = new StubNode('div');
    const choice = showTitleFlow(root as unknown as HTMLElement);
    expect(said).toEqual([CLASSIC_RETIRED_TEXT]);
    expect(localStorage.getItem(slotKey(1))).toBe(classic);
    expect(localStorage.getItem(slotKey(2))).toBe(kept);
    expect(root.querySelector('[data-nrl-continue-1]')).toBeNull();
    expect(root.querySelector('[data-nrl-slot-1]')!.getAttribute('data-empty')).toBe('');
    expect(root.querySelector('[data-nrl-continue-2]')).not.toBeNull();
    const again = new StubNode('div');
    void showTitleFlow(again as unknown as HTMLElement);
    expect(said).toEqual([CLASSIC_RETIRED_TEXT]);
    // New club on the Classic slot: no Start over prompt, as for an empty slot, and the
    // League career is written over exactly those Classic bytes.
    root.querySelector('[data-nrl-new-1]')!.click();
    await vi.dynamicImportSettled();
    root.querySelector('[data-nrl-start]')!.click();
    expect(root.querySelector('[data-nrl-start-confirm]')).toBeNull();
    expect(await choice).toMatchObject({ mode: 'new', careerMode: 'league', destination: { slot: 1, expectedOriginal: classic } });
    expect(localStorage.getItem(slotKey(1))).toBe(classic);
  });

  it('returns failed starts to the slot list even if all slots remain empty', () => {
    const root = new StubNode('div');
    const said: { text: string; kind: string }[] = [];
    const stop = bus.on('ui:notify', (n) => { said.push({ text: n.text, kind: n.kind }); });
    void showTitleFlow(root as unknown as HTMLElement, 'The new career could not be saved.');
    stop();
    // The message is a toast over the title now (SuperCOOKED §6), not a line under the slots.
    expect(said).toEqual([{ text: 'The new career could not be saved.', kind: 'danger' }]);
    expect(root.querySelector('[data-nrl-new-1]')).toBeTruthy();
    expect(root.querySelector('[data-nrl-start]')).toBeNull();
  });
});

describe('a new club in three steps (SuperCOOKED 12–14)', () => {
  const step = (root: StubNode): string | null => root.querySelector('[data-nrl-setup-step]')?.getAttribute('data-nrl-setup-step') ?? null;
  const current = (root: StubNode): string[] =>
    root.querySelectorAll('[data-nrl-stepchip]').map((c) => `${c.textContent}:${c.getAttribute('aria-current')}`);

  it('goes Town, Club, Start with Next, and back a step at a time with ◂ Back, then to the slots', async () => {
    const root = new StubNode('div');
    void showTitleFlow(root as unknown as HTMLElement);
    await settleTowns();
    expect(step(root)).toBe('1');
    expect(current(root)).toEqual(['1 Town:step', '2 Club:false', '3 Start:false']);
    expect(root.querySelector('[data-nrl-back]')!.getAttribute('aria-label')).toBe('Back to the save slots');
    root.querySelector('[data-nrl-next]')!.click();
    expect(step(root)).toBe('2');
    expect(current(root)).toEqual(['✓ Town:false', '2 Club:step', '3 Start:false']);
    root.querySelector('[data-nrl-next]')!.click();
    expect(step(root)).toBe('3');
    expect(current(root)).toEqual(['✓ Town:false', '✓ Club:false', '3 Start:step']);
    // Edit on the club's card goes back to the Club step.
    root.querySelector('[data-nrl-edit]')!.click();
    expect(step(root)).toBe('2');
    root.querySelector('[data-nrl-back]')!.click();
    expect(step(root)).toBe('1');
    root.querySelector('[data-nrl-back]')!.click();
    expect(step(root)).toBeNull();
    expect(root.querySelector('[data-nrl-new-1]')).not.toBeNull();
  });

  it('holds Next on the Club step while a name will not do, and says why', async () => {
    const root = new StubNode('div');
    void showTitleFlow(root as unknown as HTMLElement);
    await settleTowns();
    root.querySelector('[data-nrl-next]')!.click();
    (root.querySelector('[data-nrl-clubname]')! as InputNode).enter('W');
    root.querySelector('[data-nrl-next]')!.click();
    expect(step(root)).toBe('2');
    expect(root.querySelector('[data-nrl-clubname-why]')!.textContent).toBe('At least 2 characters');
  });

  it('a name that will not do at Start brings the Club step back', async () => {
    const root = new StubNode('div');
    void showTitleFlow(root as unknown as HTMLElement);
    await settleTowns();
    root.querySelector('[data-nrl-next]')!.click();
    root.querySelector('[data-nrl-next]')!.click();
    root.querySelector('[data-nrl-groundname]')!.value = 'G'.repeat(49);
    root.querySelector('[data-nrl-start]')!.click();
    expect(step(root)).toBe('2');
    expect(root.querySelector('[data-nrl-groundname-why]')!.textContent).toBe('At most 48 characters');
  });

  it('the return key on the town goes on to the Club step', () => {
    const root = new StubNode('div');
    void showTitleFlow(root as unknown as HTMLElement);
    (root.querySelector('[data-nrl-town]')! as InputNode).pressEnter();
    expect(step(root)).toBe('2');
  });

  it('lists the offline towns that match as options, and a tap picks one and names the club', async () => {
    const root = new StubNode('div');
    void showTitleFlow(root as unknown as HTMLElement);
    await settleTowns();
    (root.querySelector('[data-nrl-town]')! as InputNode).enter('sample');
    const options = root.querySelectorAll('[data-nrl-town-option]');
    expect(options.map((o) => o.getAttribute('data-nrl-town-option'))).toEqual(['Sample Bay, 02, NZ']);
    expect(options[0]!.getAttribute('role')).toBe('option');
    options[0]!.click();
    expect(root.querySelector('[data-nrl-town]')!.value).toBe('Sample Bay, 02, NZ');
    expect(root.querySelector('[data-nrl-clubname]')!.value).toBe('Sample Bay Otters');
    expect(root.querySelector('[data-nrl-town-option]')!.getAttribute('aria-selected')).toBe('true');
  });

  it('a faded swatch says why: too close to the main colour', () => {
    const root = new StubNode('div');
    void showTitleFlow(root as unknown as HTMLElement);
    // The main colour is gold: a gold second colour is too close.
    const gold = root.querySelector('[data-nrl-secondary="#f4d03f"]')!;
    expect(gold.disabled).toBe(true);
    expect(gold.getAttribute('aria-label')).toBe('Secondary Gold, too close to your main colour');
    expect(root.querySelector('[data-nrl-secondary="#1a1a2e"]')!.getAttribute('aria-label')).toBe('Secondary Navy-black');
  });

  it('the Start step tags Easy for a first career, and the veteran switch says what it opens', () => {
    const root = new StubNode('div');
    void showTitleFlow(root as unknown as HTMLElement);
    const hint = root.querySelector('[data-nrl-difficulty-hint]')!;
    expect(hint.closest('[data-nrl-difficulty-easy]')).not.toBeNull();
    expect(root.querySelector('[data-nrl-open-all]')!.parentNode!.textContent).toBe("I've played before: open every building and Office tile now");
    expect(root.querySelector('[data-nrl-career-mode-classic]')).toBeNull();
    expect(root.querySelector('[data-nrl-career-mode-league]')).toBeNull();
  });
});

describe('the save slots (SuperCOOKED 11)', () => {
  it('a season\'s exports, New club and Delete are behind its ⋯, one open at a time', async () => {
    writeSlot(1, await leagueSlotState('One'));
    writeSlot(2, await leagueSlotState('Two'));
    const root = new StubNode('div');
    void showTitleFlow(root as unknown as HTMLElement);
    const card = (n: number): StubNode => root.querySelector(`[data-nrl-slot-${n}]`)!;
    for (const n of [1, 2]) {
      expect(card(n).getAttribute('data-open')).toBe('false');
      expect(root.querySelector(`[data-nrl-new-${n}]`)!.closest('.nrl-title-menu')).not.toBeNull();
      expect(root.querySelector(`[data-nrl-delete-${n}]`)!.closest('.nrl-title-menu')).not.toBeNull();
      expect(root.querySelector(`[data-nrl-recover-${n}]`)!.closest('.nrl-title-menu')).not.toBeNull();
    }
    expect(root.querySelector('[data-nrl-more-1]')!.getAttribute('aria-label')).toBe('More for slot 1: new club, export, delete');
    root.querySelector('[data-nrl-more-1]')!.click();
    expect(card(1).getAttribute('data-open')).toBe('true');
    expect(root.querySelector('[data-nrl-more-1]')!.getAttribute('aria-expanded')).toBe('true');
    root.querySelector('[data-nrl-more-2]')!.click();
    expect([card(1).getAttribute('data-open'), card(2).getAttribute('data-open')]).toEqual(['false', 'true']);
    root.querySelector('[data-nrl-more-2]')!.click();
    expect(card(2).getAttribute('data-open')).toBe('false');
    // An empty slot has nothing to export or delete: no ⋯, only New club.
    expect(root.querySelector('[data-nrl-more-3]')).toBeNull();
    expect(root.querySelector('[data-nrl-new-3]')!.textContent).toBe('New club');
  });

  it('the save written last says so, and its Continue is the one with ▸', async () => {
    writeSlot(1, await leagueSlotState('One'));
    const root = new StubNode('div');
    void showTitleFlow(root as unknown as HTMLElement);
    expect(root.querySelector('[data-nrl-slot-1]')!.hasAttribute('data-last')).toBe(true);
    expect(root.querySelector('[data-nrl-continue-1]')!.textContent).toBe('Continue ▸');
  });
});

describe('the loading screen (SuperCOOKED 10)', () => {
  it('shows the wordmark, a bar with no made-up number, what it is doing and one of the game\'s hints', async () => {
    const { HINTS } = await import('../../src/ui/tutorial');
    const root = new StubNode('div');
    const overlay = showLeagueLoading(root as unknown as HTMLElement) as unknown as StubNode;
    expect(overlay.getAttribute('data-nrl-league-loading')).toBe('');
    expect(overlay.getAttribute('role')).toBe('status');
    expect(overlay.querySelector('[data-nrl-parent-brand]')).not.toBeNull();
    const bar = overlay.querySelectorAll('.nrl-title-bar')[0]!;
    expect(bar.getAttribute('role')).toBe('progressbar');
    expect(bar.getAttribute('aria-valuenow')).toBeNull();
    expect(overlay.textContent).toContain('Preparing your leagues…');
    const tip = overlay.querySelectorAll('.nrl-title-tip')[0]!.textContent;
    expect(Object.values(HINTS).map((h) => `Tip: ${h}`)).toContain(tip);
    expect(loadingTip(0)).toBe(Object.values(HINTS)[0]);
  });
});

describe('slot cards carry the ladder place (SuperCOOKED 11)', () => {
  beforeEach(() => { stubLocalStorage(); stubDocument(); });
  afterEach(() => vi.unstubAllGlobals());

  it('names the season and week, and leaves the ladder place off before a round is in', async () => {
    const fresh = await leagueSlotState('Fresh FC');
    writeSlot(1, fresh);
    const root = new StubNode('div');
    void showTitleFlow(root as unknown as HTMLElement);
    const when = root.querySelector('[data-nrl-slot-1]')!.querySelector('.nrl-title-when')!.textContent;
    expect(when).toBe(`Season ${fresh.season} · Week ${fresh.week}`);
    expect(when).not.toMatch(/ · \d/);
  });
});

describe('Settings on the title', () => {
  beforeEach(() => {
    stubLocalStorage();
    stubDocument();
    __setLabs(null);
    vi.stubEnv('VITE_DEV_SETTINGS', '1');
  });
  afterEach(() => {
    closeModal();
    __setLabs(null);
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it.each([false, true])('opens from the slots footer with a saved career: %s', async (saved) => {
    if (saved) writeSlot(1, await leagueSlotState('Test club'));
    const host = getRoot();
    const root = host as unknown as StubNode;
    const finished = vi.fn();
    void showTitleFlow(host).then(finished);
    if (!saved) {
      expect(root.querySelector('.nrl-title-head')?.querySelector('[data-nrl-settings]')?.textContent).toBe('Settings');
      root.querySelector('[data-nrl-back]')!.click();
    }
    const foot = root.querySelector('.nrl-title-foot')!;
    expect(foot.querySelector('[data-nrl-import]')).not.toBeNull();
    const settings = foot.querySelector('[data-nrl-settings]')!;
    expect(settings.textContent).toBe('Settings');
    settings.click();
    await vi.dynamicImportSettled();
    expect(root.querySelector('.nrl-settings-modal')).not.toBeNull();
    root.querySelector('.nrl-screen-x')!.click();
    expect(root.querySelector('.nrl-settings-modal')).toBeNull();
    expect(root.querySelector('[data-nrl-settings]')).toBe(settings);
    await Promise.resolve();
    expect(finished).not.toHaveBeenCalled();
  });

  it('exports the exact retired save from Settings after a League career takes its slot', async () => {
    writeSlot(1, classicCareer('Classic Club', 54));
    const classic = localStorage.getItem(slotKey(1));
    const host = getRoot();
    const root = host as unknown as StubNode;
    const choice = showTitleFlow(host);
    root.querySelector('[data-nrl-new-1]')!.click();
    await vi.dynamicImportSettled();
    root.querySelector('[data-nrl-start]')!.click();
    const start = await choice;
    if (start.mode !== 'new') throw new Error('No new career selected');
    expect((await startLeagueCareer({ clubName: 'League Club', seed: 54 }, start.destination)).ok).toBe(true);
    void showTitleFlow(host);
    root.querySelector('[data-nrl-settings]')!.click();
    await vi.dynamicImportSettled();
    const row = root.querySelector('.nrl-retired-save')!;
    expect(row.textContent).toContain('Classic Club');
    const createUrl = vi.spyOn(URL, 'createObjectURL');
    try {
      row.all().find((node) => node.tagName === 'BUTTON' && node.textContent === 'Export')!.click();
      const [blob] = createUrl.mock.calls[0]!;
      expect(await (blob as Blob).text()).toBe(classic);
    } finally {
      createUrl.mockRestore();
    }
  });

  it('refreshes Card week after closing Developer settings and keeps the setup fields', async () => {
    const host = getRoot();
    const root = host as unknown as StubNode;
    const finished = vi.fn();
    void showTitleFlow(host).then(finished);
    await vi.dynamicImportSettled();
    root.querySelector('[data-nrl-next]')!.click();
    const club = root.querySelector('[data-nrl-clubname]')!;
    club.value = 'My New Club';
    root.querySelector('[data-nrl-next]')!.click();
    expect(root.querySelector('[data-nrl-setup-step="3"]')).not.toBeNull();
    const settings = root.querySelector('.nrl-title-head')!.querySelector('[data-nrl-settings]')!;
    const changeCardWeek = async (on: boolean) => {
      settings.click();
      await vi.dynamicImportSettled();
      root.querySelector('.nrl-labs-open')!.click();
      await vi.dynamicImportSettled();
      expect(root.querySelector('.nrl-settings-modal')).toBeNull();
      expect(root.querySelector('.nrl-labs-panel')).not.toBeNull();
      setExperiment('card-week', on);
      root.querySelector('.nrl-screen-x')!.click();
      expect(root.querySelector('.nrl-labs-panel')).toBeNull();
      expect(root.querySelector('[data-nrl-clubname]')).toBe(club);
      expect(club.value).toBe('My New Club');
      await Promise.resolve();
      expect(finished).not.toHaveBeenCalled();
    };
    expect(root.querySelector('[data-nrl-card-week]')).toBeNull();
    await changeCardWeek(true);
    const cardWeek = root.querySelector('[data-nrl-card-week]')!;
    cardWeek.checked = true;
    await changeCardWeek(false);
    expect(root.querySelector('[data-nrl-card-week]')).toBeNull();
    expect(cardWeek.checked).toBe(false);
    await changeCardWeek(true);
    expect(root.querySelector('[data-nrl-card-week]')?.checked).toBe(false);
  });
});
