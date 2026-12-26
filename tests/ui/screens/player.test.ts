// tests/ui/screens/player.test.ts — the player page (N7, #185).
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import recorded from '../../../src/data/recordedCommentaryNames.json';
import {
  lineupSlotText, moraleMatchText, moraleReasons, moraleWord, openPlayerPage, playerActions, playerPageModel, positionLabel, riskWord, type PlayerContext,
} from '../../../src/ui/screens/player';
import { fmtTally } from '../../../src/ui/playerHistory';
import { createNewGame, getState, loadState, setState, type Player } from '../../../src/core/state';
import { initLeague } from '../../../src/systems/fixtures';
import { bus } from '../../../src/core/events';
import { marketWage, overallRating, shownStats } from '../../../src/data/player';
import { headlineTrait } from '../../../src/data/traits';
import { activePack } from '../../../src/content';
import { MORALE, SQUAD_CAP, SQUAD_MIN } from '../../../src/config';
import { signingFee } from '../../../src/systems/freeagency';
import { releaseTerms, renewalAsk } from '../../../src/systems/cap';
import { renewalQuote } from '../../../src/systems/contracts';
import { discoveredFreeAgents } from '../../../src/systems/playerCareer';
import { commitUndo, currentOffer, undoNow } from '../../../src/systems/undo';
import * as sound from '../../../src/fx/audio';
import { __setLabs } from '../../../src/labs/flags';
import { closeModal } from '../../../src/ui/dom';
import { stubDocument, type StubNode } from '../stubDom';

describe('Caller C in the player editor', () => {
  beforeEach(() => {
    bus.clear();
    stubDocument();
    vi.stubEnv('VITE_DEV_SETTINGS', '1');
    vi.stubEnv('VITE_CALLER_C', '1');
    __setLabs({ visible: true, on: {}, hintsSeen: [], commentary: 'caller-c' });
    createNewGame('Names', 55);
  });
  afterEach(() => {
    closeModal();
    bus.clear();
    __setLabs(null);
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });
  function edit() {
    const page = openPlayerPage(getState().squad[0]!, { kind: 'squad' }) as unknown as StubNode;
    page.querySelector('[data-rename-open]')!.click();
    Object.assign(page.querySelector('[data-player-rename]')!, { select: () => {} });
    return page;
  }
  function choose(page: StubNode, value: string) {
    const select = page.querySelector('[data-commentary-name]')!;
    select.value = value;
    select.change();
  }

  it('discards both drafts on Cancel and preserves a saved nickname through a second written rename', () => {
    const p = getState().squad[0]!;
    const page = edit();
    const picker = () => page.querySelector('[data-commentary-name]')!;
    expect(picker()?.value).toBe('auto');
    const names = Object.values(recorded);
    expect(names).toHaveLength(33);
    expect(names).toEqual([...names].sort());
    expect(picker().querySelectorAll('option').map(o => o.textContent))
      .toEqual(['Automatic', 'No spoken name', ...names,
        'Rocket (text only)', 'Chook (text only)', 'Big Red (text only)']);
    choose(page, 'rocket');
    expect(page.querySelector('[data-commentary-preview]')!.disabled).toBe(true);
    choose(page, 'barrow');
    expect(page.querySelector('[data-commentary-preview]')!.disabled).toBe(false);
    choose(page, 'big-red');
    page.querySelector('[data-player-rename]')!.value = 'Leon Baker';
    page.querySelector('.nrl-rename-cancel')!.click();
    expect(getState().squad[0]).toEqual(p);
    page.querySelector('[data-rename-open]')!.click();
    expect(picker().value).toBe('auto');
    choose(page, 'rocket');
    page.querySelector('[data-player-rename]')!.value = 'x';
    page.querySelector('.nrl-rename-save')!.click();
    expect(getState().squad[0]).toEqual(p);
    page.querySelector('.nrl-rename-cancel')!.click();
    page.querySelector('[data-rename-open]')!.click();
    choose(page, 'rocket');
    page.querySelector('.nrl-rename-save')!.click();
    expect(getState().squad[0]).toEqual({ ...p, commentaryName: 'rocket' });
    page.querySelector('[data-rename-open]')!.click();
    expect(picker().value).toBe('rocket');
    page.querySelector('[data-player-rename]')!.value = 'Leon Baker';
    page.querySelector('.nrl-rename-save')!.click();
    expect(getState().squad[0]).toEqual({ ...p, name: 'Leon Baker', commentaryName: 'rocket' });
    page.querySelector('[data-rename-open]')!.click();
    choose(page, 'auto');
    page.querySelector('.nrl-rename-save')!.click();
    expect(getState().squad[0]).toStrictEqual({ ...p, name: 'Leon Baker' });
  });

  it('keeps a draft through a redraw but discards it when another career has the same player ID', () => {
    const page = edit();
    choose(page, 'barrow');
    setState({ money: getState().money + 1 });
    expect(page.querySelector('[data-commentary-name]')!.value).toBe('barrow');
    const staleSave = page.querySelector('.nrl-rename-save')!;
    loadState({ ...getState(), clubName: 'The other career' });
    expect(page.querySelector('[data-commentary-name]')).toBeNull();
    staleSave.click();
    expect(getState().squad[0]!.commentaryName).toBeUndefined();
  });

  function soundFixture() {
    vi.stubGlobal('window', new EventTarget());
    const cancel = vi.fn();
    const buffer = { numberOfChannels: 1, length: 25_600, duration: .8 } as AudioBuffer;
    const audio = {
      running: true, commentaryVolume: .8, commentarySampleRate: 32_000,
      onStalled: () => () => {}, resume: vi.fn(async () => {}),
      loadCommentaryClip: vi.fn(async (url: string, _signal: AbortSignal): Promise<AudioBuffer | null> => Object.assign({}, buffer, { url })),
      playCommentaryClip: vi.fn((_phrase: AudioBuffer, _end: () => void, _name?: AudioBuffer, _gap?: number) => cancel),
    };
    vi.spyOn(sound, 'initAudio').mockReturnValue(audio as unknown as sound.AudioEngine);
    return { audio, cancel };
  }

  it.each(['barrow', 'turbo', 'wombat'])('loads only %s and hat on tap, then stops on Cancel without editing the player', async choice => {
    const { audio, cancel } = soundFixture();
    const before = getState();
    const page = edit();
    choose(page, choice);
    const input = page.querySelector('[data-player-rename]')!;
    input.value = 'Leon Baker';
    expect(audio.loadCommentaryClip).not.toHaveBeenCalled();
    page.querySelector('[data-commentary-preview]')!.click();
    expect(audio.resume).toHaveBeenCalledTimes(1);
    await vi.waitFor(() => expect(audio.playCommentaryClip).toHaveBeenCalledTimes(1));
    expect(audio.loadCommentaryClip.mock.calls).toHaveLength(2);
    expect(audio.playCommentaryClip.mock.calls[0]).toEqual([
      expect.objectContaining({ url: expect.stringMatching(/hat\.m4a$/) }), expect.any(Function),
      expect.objectContaining({ url: expect.stringContaining('/' + choice + '.m4a') }), .22,
    ]);
    page.querySelector('.nrl-rename-cancel')!.click();
    expect(cancel).toHaveBeenCalledTimes(1);
    expect(getState()).toBe(before);
  });

  it.each(['rocket', 'chook', 'big-red'])('does not offer a misleading voice preview for %s', choice => {
    const { audio } = soundFixture();
    const page = edit();
    choose(page, choice);
    const preview = page.querySelector('[data-commentary-preview]')!;
    expect(preview.disabled).toBe(true);
    expect(preview.textContent).toBe('Text only');
    preview.click();
    expect(audio.resume).not.toHaveBeenCalled();
    expect(audio.loadCommentaryClip).not.toHaveBeenCalled();
  });

  it.each(['auto', 'none'])('previews only the phrase for %s on an unrecognised draft and releases it on close', async choice => {
    const { audio, cancel } = soundFixture();
    getState().squad[0]!.name = 'Finn Marlow';
    const page = edit();
    page.querySelector('[data-player-rename]')!.value = 'Leon Baker';
    choose(page, choice);
    page.querySelector('[data-commentary-preview]')!.click();
    await vi.waitFor(() => expect(audio.playCommentaryClip).toHaveBeenCalledTimes(1));
    expect(audio.loadCommentaryClip.mock.calls.map(([url]) => url.split('/').pop())).toEqual(['hat.m4a']);
    expect(audio.playCommentaryClip.mock.calls[0]![2]).toBeUndefined();
    closeModal();
    expect(cancel).toHaveBeenCalledTimes(1);
  });

  it('skips muted requests and allows saving even when the preview fails', async () => {
    const { audio } = soundFixture();
    audio.commentaryVolume = 0;
    const page = edit();
    choose(page, 'marlow');
    const tap = page.querySelector('[data-commentary-preview]')!;
    tap.click();
    expect(audio.resume).not.toHaveBeenCalled();
    expect(audio.loadCommentaryClip).not.toHaveBeenCalled();
    audio.commentaryVolume = .8;
    audio.loadCommentaryClip.mockResolvedValue(null);
    tap.click();
    await vi.waitFor(() => expect(page.words()).toContain('Sample unavailable'));
    expect(audio.playCommentaryClip).not.toHaveBeenCalled();
    page.querySelector('.nrl-rename-save')!.click();
    expect(getState().squad[0]!.commentaryName).toBe('marlow');
  });

  it('aborts a pending preview when the coach changes the draft', async () => {
    const { audio } = soundFixture();
    const page = edit();
    choose(page, 'none');
    let finish!: (value: AudioBuffer | null) => void;
    audio.loadCommentaryClip.mockImplementation(() => new Promise(resolve => { finish = resolve; }));
    page.querySelector('[data-commentary-preview]')!.click();
    await vi.waitFor(() => expect(audio.loadCommentaryClip).toHaveBeenCalledOnce());
    choose(page, 'chook');
    expect(audio.loadCommentaryClip.mock.calls[0]![1].aborted).toBe(true);
    finish(null);
    expect(audio.playCommentaryClip).not.toHaveBeenCalled();
  });

  it.each(['off', 'release', 'no pilot'])('keeps ordinary renames available with no preview in %s', mode => {
    getState().squad[0]!.commentaryName = 'none';
    if (mode === 'off') __setLabs(null);
    if (mode === 'release') vi.stubEnv('VITE_RELEASE', '1');
    if (mode === 'no pilot') vi.stubEnv('VITE_CALLER_C', '0');
    const page = edit();
    expect(page.querySelector('[data-commentary-name]')).toBeNull();
    expect(page.querySelector('[data-commentary-preview]')).toBeNull();
    page.querySelector('[data-player-rename]')!.value = 'Leon Baker';
    page.querySelector('.nrl-rename-save')!.click();
    expect(getState().squad[0]).toMatchObject({ name: 'Leon Baker', commentaryName: 'none' });
  });
});

describe('Spend points on his Stats tab', () => {
  beforeEach(() => { bus.clear(); stubDocument(); });
  afterEach(() => { closeModal(); bus.clear(); vi.unstubAllGlobals(); });

  it('says the points are banked when every stat is at its ceiling, and offers to spend them when one is not', () => {
    const p = { ...createNewGame('Ceiling FC', 12).squad[0]!, unspentPoints: 9 };
    const show = (ceilings: Player['ceilings']): StubNode => {
      setState({ ...getState(), squad: [{ ...p, ceilings }, ...getState().squad.slice(1)] });
      return openPlayerPage(getState().squad[0]!, { kind: 'squad' }) as unknown as StubNode;
    };
    const capped = show({ ...p.stats });
    expect(capped.querySelector('[data-spend-open]')).toBeNull();
    expect(capped.querySelector('[data-spend-capped]')!.textContent).toBe('9 points banked · All stats at ceiling');
    closeModal();
    const room = show({ ...p.stats, [shownStats(p.position)[0]!]: 100 });
    expect(room.querySelector('[data-spend-open]')!.textContent).toBe('Spend 9 points ▸');
    expect(room.querySelector('[data-spend-capped]')).toBeNull();
  });
});

describe('free-agent Deal Sign', () => {
  const context = { kind: 'freeAgent' } as const;
  const sign = (page: StubNode) => page.querySelector('[data-player-action="sign"]')!;
  const openDeal = (agent: Player): StubNode => {
    const page = openPlayerPage(agent, context) as unknown as StubNode;
    page.querySelector('[data-player-tab="deal"]')!.click();
    expect(sign(page).disabled).toBe(false);
    return page;
  };
  let agent: Player;

  beforeEach(() => {
    bus.clear();
    commitUndo();
    stubDocument();
    const state = createNewGame('Test FC', 11);
    agent = discoveredFreeAgents(state).find((p) => playerActions(p, context, state)[0]!.enabled)!;
  });
  afterEach(() => {
    closeModal();
    commitUndo();
    bus.clear();
    vi.unstubAllGlobals();
  });

  it.each(['before redraw', 'after redraw'])('ignores the old Sign %s when the replacement career has the same player ID', (when) => {
    const replacement = structuredClone({ ...getState(), clubName: 'Replacement FC' });
    const notify = vi.fn();
    bus.on('ui:notify', notify);
    let stale: StubNode;
    // Run before the Player page's own state listener replaces the old button.
    bus.on('state:changed', (state) => {
      if (state !== replacement || when !== 'before redraw') return;
      expect(stale.isConnected).toBe(true);
      stale.click();
    });
    const page = openDeal(agent);
    stale = sign(page);
    loadState(replacement);

    expect(stale.isConnected).toBe(false);
    if (when === 'after redraw') stale.click();
    expect(getState().money).toBe(replacement.money);
    expect(getState().squad.some((p) => p.id === agent.id)).toBe(false);
    expect(currentOffer()).toBeNull();
    expect(notify).not.toHaveBeenCalled();

    sign(page).click();
    const replacementAgent = replacement.freeAgents.find((p) => p.id === agent.id)!;
    expect(getState().money).toBe(replacement.money - signingFee(replacement, replacementAgent));
    expect(getState().squad.some((p) => p.id === agent.id)).toBe(true);
  });

  it('ignores a closed Deal button and signs once with Undo after a same-career refresh', () => {
    const original = getState();
    const stale = sign(openDeal(agent));
    closeModal();
    expect(stale.isConnected).toBe(false);
    stale.click();
    expect(getState().money).toBe(original.money);
    expect(getState().squad.some((p) => p.id === agent.id)).toBe(false);
    expect(currentOffer()).toBeNull();

    const page = openDeal(agent);
    const beforeRefresh = sign(page);
    setState({ money: original.money + 1 });
    expect(beforeRefresh.isConnected).toBe(false);
    const before = getState();
    const fresh = sign(page);
    const signed = vi.fn();
    bus.on('player:signed', signed);
    fresh.click();
    fresh.click();

    expect(getState().money).toBe(before.money - signingFee(before, agent));
    expect(getState().squad.filter((p) => p.id === agent.id)).toHaveLength(1);
    expect(getState().freeAgents.some((p) => p.id === agent.id)).toBe(false);
    expect(signed).toHaveBeenCalledTimes(1);
    expect(currentOffer()?.kind).toBe('sign');
    expect(undoNow()).toBe(true);
    expect(getState().money).toBe(before.money);
    expect(getState().freeAgents).toEqual(before.freeAgents);
  });
});

describe('words', () => {
  it('morale, risk and position read as words', () => {
    expect([85, 70, 69, 50, 49, 30, 29, 1].map(moraleWord))
      .toEqual(['Happy', 'Happy', 'Content', 'Content', 'Unsettled', 'Unsettled', 'Unhappy', 'Unhappy']);
    expect([1, 33, 34, 66, 67, 100].map(riskWord)).toEqual(['low', 'low', 'moderate', 'moderate', 'high', 'high']);
    expect(positionLabel('five-eighth')).toBe('Five-Eighth');
    expect(positionLabel('prop')).toBe('Prop');
  });

  it('formats a tally with the right plurals', () => {
    expect(fmtTally({ games: 1, tries: 1, tackles: 1, lineBreaks: 1 })).toBe('1 game · 1 try · 1 tackle · 1 line break');
    expect(fmtTally({ games: 12, tries: 5, tackles: 140, lineBreaks: 0 })).toBe('12 games · 5 tries · 140 tackles · 0 line breaks');
  });
});

describe('playerPageModel', () => {
  beforeEach(() => {
    bus.clear();
    setState(createNewGame('Test FC', 11));
    initLeague(getState());
  });

  it('describes one of your players: traits with tips, morale, contract, tenure, record, three actions', () => {
    const s = getState();
    const p = s.squad.find((x) => x.traits.length > 0) ?? s.squad[0]!;
    const m = playerPageModel(p, { kind: 'squad' }, s);
    expect(m.where).toMatch(/^Your squad · (Starting \S+|On the bench|Not picked)$/); // the lineup slot (N14)
    expect(m.overall).toBe(overallRating(p));
    expect(m.stats.map((x) => x.label)).toEqual(shownStats(p.position).map(k => ({ speed: 'Speed', strength: 'Strength', stamina: 'Stamina', handling: 'Handling', kicking: 'Kicking', footyIQ: 'Footy IQ' })[k]));
    expect(m.traits).toHaveLength(p.traits.length);
    for (const t of m.traits) {
      expect(t.label).toMatch(/ (I|II|III)$/);
      expect(t.tip.length).toBeGreaterThan(5);
    }
    expect(m.morale.word).toBe(moraleWord(p.morale));
    expect(m.fitness).toBe('Fit');
    expect(m.contract.text).toContain(`${p.contractWeeks} weeks left`);
    expect(m.tenure).toBe('Joined in season 1 · 1st season at the club');
    expect(m.season).toEqual({ games: 0, tries: 0, tackles: 0, lineBreaks: 0 });
    expect(m.career).toEqual(p.career);
    expect(m.actions.map((a) => a.id)).toEqual(['renew', 'sell', 'release']);
  });

  it('gives generated players with traits one headline and traitless players none (seed 543, PM ruling)', () => {
    const s = createNewGame('Headline regression', 543);
    initLeague(s);
    const groups: { name: string; players: Player[]; ctx: PlayerContext }[] = [
      { name: 'squad', players: s.squad, ctx: { kind: 'squad' } },
      { name: 'free agents', players: s.freeAgents, ctx: { kind: 'freeAgent' } },
      ...s.league.clubs.filter(c => c.id !== s.clubId).map(club => ({
        name: club.name, players: club.squad ?? [], ctx: { kind: 'rival' as const, club },
      })),
    ];
    const before = structuredClone(s);
    const seed = s.rngSeed;
    expect(s.squad).toHaveLength(20);
    for (const { name, players, ctx } of groups) {
      expect(players.length, name).toBeGreaterThan(0);
      expect(players.some(p => p.traits.length > 0), name).toBe(true);
      expect(players.some(p => p.traits.length === 0), name).toBe(true);
      for (const p of players) {
        const headline = headlineTrait(p.position, p.traits);
        const m = playerPageModel(p, ctx, s);
        const marked = m.traits.filter(t => t.tip.startsWith('Headline trait. '));
        expect(marked, `${name}: ${p.name}`).toHaveLength(p.traits.length > 0 ? 1 : 0);
        expect(m.traits).toHaveLength(p.traits.length);
        if (p.traits.length > 0) expect(p.traits).toContain(headline);
        else {
          expect(headline).toBeNull();
          expect(m.traits).toEqual([]);
        }
      }
    }
    expect(s).toEqual(before);
    expect(s.rngSeed).toBe(seed);
  });

  it('marks exactly one headline in existing trait copy without dropping or mutating traits', () => {
    const s = getState();
    const p = { ...s.squad[0]!, position: 'prop' as const, traits: [
      { id: 'hitman' as const, level: 3 as const }, { id: 'offloadKing' as const, level: 1 as const },
    ] };
    const before = structuredClone(p);
    const seed = s.rngSeed;
    const m = playerPageModel(p, { kind: 'squad' }, s);
    expect(m.traits).toHaveLength(2);
    expect(m.traits.filter(t => t.tip.startsWith('Headline trait. ')).map(t => t.label)).toEqual(['Offload King I']);
    expect(p).toEqual(before);
    expect(s.rngSeed).toBe(seed);
  });

  it('shows whole-number stats when training has left fractions', () => {
    const s = getState();
    const p = { ...s.squad[0]!, stats: { speed: 78.6487606885, strength: 54.428, stamina: 55, handling: 60.5, kicking: 60.5, footyIQ: 41.49 } };
    expect(playerPageModel(p, { kind: 'squad' }, s).stats.map((x) => x.value)).toEqual(shownStats(p.position).map(k => Math.round(p.stats[k])));
  });

  it('prices the squad actions the way the Contracts screen does and guards them', () => {
    const s = getState();
    const p = s.squad[0]!;
    p.contractWeeks = 10;
    p.deal = { salary: p.deal?.salary ?? 20_000, startSeason: s.season, endSeason: s.season };
    const ask = renewalAsk(p, false);
    const terms = releaseTerms(p, s.season, s.week);
    const [renew, sell, release] = playerActions(p, { kind: 'squad' }, s);
    expect(renew!.label).toBe('Renew');
    expect(renew!.detail).toContain(`${ask.salary.toLocaleString('en-US')}`);
    expect(renew!.detail).toContain(`Signing-on fee from $${renewalQuote(s, p).fee.toLocaleString('en-US')}`);
    expect(renew!.enabled).toBe(true);
    expect(sell!.enabled).toBe(true);
    expect(sell!.label).toMatch(/^Sell \+/);
    expect(sell!.detail).toContain('Review offer from');
    expect(release!.label).toContain(terms.payout.toLocaleString('en-US'));
    expect(release!.detail).toContain('cap');
    expect(release!.danger).toBe(true);

    const queued = { ...p, deal: { salary: p.deal?.salary ?? ask.salary, startSeason: s.season, endSeason: s.season, renewal: { salary: ask.salary, startSeason: s.season + 1, endSeason: s.season + 1 } } };
    expect(playerActions(queued, { kind: 'squad' }, s)[0]).toMatchObject({ enabled: false });
    expect(playerActions(p, { kind: 'squad' }, { ...s, money: 0 })[0]).toMatchObject({ label: 'Renew', enabled: false });
    const thin = { ...s, squad: s.squad.slice(0, SQUAD_MIN), money: 1_000_000 };
    const acts = playerActions(thin.squad[0]!, { kind: 'squad' }, thin);
    // No squad minimum (4 Dec 2026): a thin squad can still sell and release.
    expect(acts[1]!.enabled).toBe(true);
    expect(acts[2]!.enabled).toBe(true);
    const broke = playerActions(p, { kind: 'squad' }, { ...s, money: 0 })[2]!;
    if (terms.payout > 0) expect(broke.enabled).toBe(false);
  });

  it('says what morale does to him in a match, for your own players outside Card Week', () => {
    const p = getState().squad[0]!;
    const man = (morale: number) => ({ ...p, position: 'winger' as const, morale, stats: { ...p.stats, handling: 60, footyIQ: 60 } });
    expect(moraleMatchText(man(30))).toBe(`−4 Handling, −4 ${activePack().vocab.iqStat} in matches`);
    expect(moraleMatchText(man(70))).toBe(`+4 Handling, +4 ${activePack().vocab.iqStat} in matches`);
    expect(moraleMatchText(man(50))).toBeNull();
    // A prop's Handling is not on his page, so neither is what morale does to it.
    expect(moraleMatchText({ ...man(30), position: 'prop' })).toBe(`−4 ${activePack().vocab.iqStat} in matches`);
    const cranky = man(30);
    expect(playerPageModel(cranky, { kind: 'squad' }, getState()).morale.match).toBe(moraleMatchText(cranky));
    expect(playerPageModel(cranky, { kind: 'freeAgent' }, getState()).morale.match).toBeNull();
  });

  it('explains low morale: under the market, a contract running down, injured', () => {
    const p = getState().squad[0]!;
    expect(moraleReasons({ ...p, wage: marketWage(p), contractWeeks: 40, injuredWeeks: 0 })).toEqual([]);
    const reasons = moraleReasons({ ...p, wage: Math.floor(marketWage(p) * MORALE.LOW_PAY_RATIO) - 1, contractWeeks: MORALE.EXPIRING_WEEKS, injuredWeeks: 2 });
    expect(reasons).toHaveLength(3);
    expect(reasons[0]).toContain('paid under the market');
    expect(reasons[1]).toBe('contract running down');
    expect(reasons[2]).toBe('injured');
  });

  it('offers a free agent for signing at the recruit screen’s fee, or says why not', () => {
    const s = getState();
    const a = s.freeAgents[0]!;
    const m = playerPageModel(a, { kind: 'freeAgent' }, s);
    expect(m.where).toBe('Free agent');
    expect(m.tenure).toBeNull();
    expect(m.season).toBeNull();
    expect(m.morale.reasons).toEqual([]);
    expect(m.contract.text).toMatch(/^Fee \$[\d,]+ · \$[\d,]+ a season for the rest of this season$/);
    expect(m.actions).toHaveLength(1);
    expect(m.actions[0]).toMatchObject({ id: 'sign', enabled: true });
    expect(m.actions[0]!.label).toContain(signingFee(s, a).toLocaleString('en-US'));
    expect(m.actions[0]!.detail).toContain('a season on the cap');
    expect(playerActions(a, { kind: 'freeAgent' }, { ...s, money: 0 })[0]!.enabled).toBe(false);
    expect(playerActions(a, { kind: 'freeAgent' }, { ...s, money: 0 })[0]!.why).toContain('Not enough cash');
    const full: Player[] = Array.from({ length: SQUAD_CAP }, (_, i) => ({ ...s.squad[0]!, id: `p${i}` }));
    expect(playerActions(a, { kind: 'freeAgent' }, { ...s, squad: full })[0]).toMatchObject({ enabled: false, why: `Squad full (${SQUAD_CAP})` });
    expect(playerPageModel({ ...a, junior: true }, { kind: 'freeAgent' }, s).where).toBe('Academy prospect');
  });

  it('shows a rival’s player read-only, under the rival’s name', () => {
    const s = getState();
    const club = s.league.clubs.find((c) => c.squad)!;
    const p = { ...club.squad![0]!, injuredWeeks: 3 };
    const m = playerPageModel(p, { kind: 'rival', club }, s);
    expect(m.where).toBe(club.name);
    expect(m.fitness).toBe('Out 3 weeks');
    expect(m.injured).toBe(true);
    expect(m.actions).toEqual([]);
    expect(m.tenure).toBeNull();
    expect(m.season).toBeNull();
  });
});

// N14 (#263): the player page says where he sits in the side that runs out.
describe('lineupSlotText', () => {
  beforeEach(() => {
    bus.clear();
    setState(createNewGame('Test FC', 11));
    initLeague(getState());
  });

  it('a starter by his slot, the bench, or not picked', () => {
    const s = getState();
    s.squad.forEach((p) => { p.injuredWeeks = 0; });
    s.lineup.starters = s.squad.slice(0, 9).map((p) => p.id);
    s.lineup.bench = s.squad.slice(9, 13).map((p) => p.id);
    expect(lineupSlotText(s, s.squad[0]!.id)).toBe('Starting fullback');
    expect(lineupSlotText(s, s.squad[9]!.id)).toBe('On the bench');
    const rest = s.squad.filter((p) => !lineupSlotText(s, p.id).startsWith('Starting') && lineupSlotText(s, p.id) !== 'On the bench');
    for (const p of rest) expect(lineupSlotText(s, p.id)).toBe('Not picked');
  });

  it('an injured starter is out of the side and the man covering him is starting', () => {
    const s = getState();
    s.squad.forEach((p) => { p.injuredWeeks = 0; });
    const fb = s.squad[0]!;
    s.lineup.starters = [fb.id, ...s.squad.slice(1, 9).map((p) => p.id)];
    s.lineup.bench = s.squad.slice(9, 13).map((p) => p.id);
    fb.injuredWeeks = 3;
    expect(lineupSlotText(s, fb.id)).toBe('Picked, but injured');
    const cover = s.squad.find((p) => lineupSlotText(s, p.id) === 'Starting fullback');
    expect(cover).toBeDefined();
    expect(cover!.id).not.toBe(fb.id);
  });
});


describe('plain Potential line (#538)', () => {
  // Everyone else's is behind scout fog: tests/systems/scouting.test.ts (#544).
  it('is exact for your own player wherever his page opens, independent of facilities', () => {
    const s = createNewGame('Potential', 538);
    initLeague(s);
    const club = getState().league.clubs.find(c => c.squad)!;
    const p = { ...s.squad[0]!, ceilings: { speed: 54, handling: 54, kicking: 54, strength: 54, stamina: 54, footyIQ: 54 } };
    for (const ctx of [{ kind: 'squad' }, { kind: 'freeAgent' }, { kind: 'rival', club }] as const) {
      expect(playerPageModel(p, ctx, s).potential).toBe('Potential: ★★★');
      expect(playerPageModel(p, ctx, { ...s, facilities: [] }).potential).toBe('Potential: ★★★');
    }
  });
});


it('shows plain XP level and progress without per-stat weekly gains', () => {
  const s = createNewGame('XP text', 539);
  const p = { ...s.squad[0]!, xp: 42.75, level: 3, unspentPoints: 2 };
  const m = playerPageModel(p, { kind: 'squad' }, s);
  expect(m.xp).toBe('Level 3 · XP 42/100');
  expect(m.stats.every(stat => stat.gain === undefined)).toBe(true);
});
