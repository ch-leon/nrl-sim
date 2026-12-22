// #1723: the picture behind the title: whose club it shows, and that the title never depends on it.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { hexToInt } from '../../src/art/pixel';
import { kitFromColors } from '../../src/art/match/kit';
import { paintTitleGround, TITLE_H, TITLE_W } from '../../src/art/match/titleGround';
import { titlePlayer } from '../../src/labs/art/trial/titlePlayer';
import { DEFAULT_PLAYER_COLORS } from '../../src/config';
import { CAPTAIN_ID } from '../../src/content/career/playerCatalogue';
import { writeSlot } from '../../src/core/save';
import { PLAYER_ID } from '../../src/systems/fixtures';
import { clearFixtureArt, titleGround } from '../../src/scenes/matchArtAhead';
import { fieldOffsetX } from '../../src/scenes/matchField';
import { titleClub } from '../../src/scenes/titleScene';
import { setTitleArt, type TitleScene } from '../../src/ui/titleArt';
import { showTitleFlow } from '../../src/ui/title';
import { stubLocalStorage } from '../commercial/memStorage';
import { leagueSlotState } from '../helpers/leagueSlot';
import { StubNode, stubDocument } from '../ui/stubDom';

const g = globalThis as { Worker?: unknown; window?: unknown };
const club = (colors: [string, string]) => ({ home: kitFromColors(colors, PLAYER_ID), away: kitFromColors(['#c0392b', '#ffffff'], 'visitors') });

describe('the club on the title', () => {
  it('is the opening captain in the default colours before there is a career', () => {
    const { home, team } = titleClub();
    expect(home).toEqual(kitFromColors(DEFAULT_PLAYER_COLORS, PLAYER_ID));
    expect(team).toHaveLength(7);
    expect(team[3]!.id).toBe(CAPTAIN_ID);
    expect(new Set(team.map((p) => p.id)).size).toBe(7);
  });

  it('is the career’s colours, chosen captain and own players', async () => {
    const state = await leagueSlotState('Title FC');
    state.league.clubs.find((c) => c.id === state.clubId)!.colors = ['#8e44ad', '#ffffff'];
    const captain = state.lineup.starters[4]!;
    state.lineup.captain = captain;
    const { home, team } = titleClub(state);
    expect(home.jersey).toBe(hexToInt('#8e44ad'));
    expect(team[3]!.id).toBe(captain);
    expect(team).toHaveLength(7);
    expect(team.every((p) => state.squad.some((q) => q.id === p.id))).toBe(true);
    expect(new Set(team.map((p) => p.id)).size).toBe(7);
  });

  it('draws each stance as a different still', () => {
    const { home, team } = titleClub();
    const stills = (['ball', 'folded', 'hips', 'stand'] as const).map((s) => titlePlayer(team[3]!, home, s));
    expect(stills.every((b) => b.opaqueCount() > 1000)).toBe(true);
    expect(new Set(stills.map((b) => Buffer.from(b.data).toString('base64'))).size).toBe(4);
  });
});

describe('the ground on the title', () => {
  afterEach(() => { delete g.Worker; delete g.window; clearFixtureArt(); });

  it('covers the whole still, the same each time, and follows the club’s colours', () => {
    const a = paintTitleGround(fieldOffsetX(), club(['#2e6fd8', '#ffffff']));
    expect([a.w, a.h]).toEqual([TITLE_W, TITLE_H]);
    expect(a.opaqueCount()).toBe(TITLE_W * TITLE_H);
    expect(Buffer.compare(Buffer.from(a.data), Buffer.from(paintTitleGround(fieldOffsetX(), club(['#2e6fd8', '#ffffff'])).data))).toBe(0);
    expect(Buffer.compare(Buffer.from(a.data), Buffer.from(paintTitleGround(fieldOffsetX(), club(['#e67e22', '#1a1a2e'])).data))).not.toBe(0);
  }, 30_000);

  it('is never painted on the title’s own thread: no worker, a failed one or an unwanted still gives nothing', async () => {
    const kits = club(['#2e6fd8', '#ffffff']);
    expect(await titleGround(kits, () => true)).toBeNull();
    let posted = 0;
    g.window ??= {};
    g.Worker = class {
      onerror: (() => void) | null = null;
      postMessage(): void { posted++; setTimeout(() => this.onerror?.(), 0); }
      terminate(): void {}
    };
    expect(await titleGround(kits, () => false)).toBeNull();
    expect(posted).toBe(0);
    expect(await titleGround(kits, () => true)).toBeNull();
    expect(posted).toBe(1);
  });
});

describe('what the title asks for', () => {
  let asked: string[] = [];
  beforeEach(() => {
    stubLocalStorage();
    stubDocument();
    asked = [];
    const scene: TitleScene = {
      slots: (career) => { asked.push(`slots ${career?.clubName ?? 'none'}`); },
      setup: (colors) => { asked.push(`setup ${colors.join()}`); },
      clear: () => { asked.push('clear'); },
    };
    setTitleArt(() => scene);
  });
  afterEach(() => { setTitleArt(); vi.unstubAllGlobals(); });

  it('shows New Club’s picked colours, then the empty slots', () => {
    const root = new StubNode('div');
    void showTitleFlow(root as unknown as HTMLElement);
    expect(asked[asked.length - 1]).toBe(`setup ${DEFAULT_PLAYER_COLORS.join()}`);
    root.querySelector('[data-nrl-primary="#8e44ad"]')!.click();
    expect(asked[asked.length - 1]).toMatch(/^setup #8e44ad,/);
    root.querySelector('[data-nrl-back]')!.click();
    expect(asked[asked.length - 1]).toBe('slots none');
  });

  it('shows the career played last', async () => {
    writeSlot(2, await leagueSlotState('Second FC'));
    const root = new StubNode('div');
    void showTitleFlow(root as unknown as HTMLElement);
    expect(asked).toEqual(['slots Second FC']);
  });
});
