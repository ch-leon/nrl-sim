# NRL Sim review checks

12 December 2026 · [Findings](2026-12-12-codebase-review.md) · [Implementation plan](../superpowers/plans/2026-12-12-nrl-sim-maintenance.md) · [Reviewed source](https://github.com/ch-leon/nrl-sim/tree/dc7751e22b843e17fb0fc0bf642abd82260fc8f0)

These are eight executable examples for the review. They use the repository's League career fixtures, an in-memory store, fake browser events, a stub worker and a local analytics sink. They do not access real career slots or send analytics. They were run separately from the project's tests. All eight assertions fail on the reviewed revision, as expected. P1 proposes a reduction in writes. The other seven specify behaviour to protect.

## Reproduce on a clean snapshot

From the repository root with Node 22, run the following in a shell. The temporary directory keeps these intentionally failing cases out of the normal suite. To check a fix, replace the revision with its commit. The commands assume this document is present in the current directory tree and the revision exists locally.

```sh
base=dc7751e22b843e17fb0fc0bf642abd82260fc8f0
scratch=$(mktemp -d)
git archive "$base" | tar -x -C "$scratch"
awk '/^```ts$/ { inside=1; next } /^```$/ { inside=0 } inside' \
  docs/status/2026-12-12-review-checks.md > "$scratch/tests/reviewAudit.test.ts"
(cd "$scratch" && npm ci && npx vitest run tests/reviewAudit.test.ts)
```

| Case | Observed at baseline | Destination when fixing |
| --- | --- | --- |
| S1 × 3 | Lifecycle save overwrote a changed slot after a failed import or a profile retry, or recreated an externally deleted slot | `tests/core/autosave.test.ts` and `tests/core/saveRecovery.test.ts` |
| S2 | Rollback restored A over the other writer's valid B when neither career had a parked match | `tests/core/saveStore.test.ts` |
| P1 | Hidden followed by pagehide wrote the same payload twice | `tests/core/autosave.test.ts` |
| W1 | An uncaught exception left both promises pending after two timeout periods | `tests/systems/matchWorker.test.ts` |
| A1 | A recorded League result emitted only `career_started` for the session | `tests/analytics/analytics.test.ts` |
| U1 | The loading placeholder replaced Squad and the late module opened | `tests/ui/lazyScreen.test.ts` |

When moving cases into the suite, use each destination's cleanup and fixture helpers. If S1 blocks an import before it attempts the simulated write, separate that case from an authorised quota failure. Verify both paths preserve the current owner. Exercise both lifecycle events individually as well. A1 uses a fake test key and a stubbed client. W1 deliberately replaces simulation so no real match or tuning data is needed.

## Vitest source

```ts
import { readFileSync } from 'node:fs';
import { afterEach, expect, it, vi } from 'vitest';
import * as saves from '../src/core/save';
import { slotKey } from '../src/core/storageKeys';
import { bus } from '../src/core/events';
import { getState, loadState } from '../src/core/state';
import * as engine from '../src/match/league/match';
import { playMatchesInWorker, type MatchJob } from '../src/systems/matchJobs';
import { applyResult, getCurrentFixture } from '../src/systems/fixtures';
import { initGameAnalytics } from '../src/analytics/gameEvents';
import { __resetAnalytics, startAnalytics } from '../src/analytics';
import { lazyOpener, LOADING_DELAY_MS } from '../src/ui/lazyScreen';

const key = slotKey(1);
function fixture(id: string) {
  const raw = readFileSync('tests/fixtures/saves/league-career/' + id + '.json', 'utf8');
  const r = saves.importSave(raw);
  if (!r.ok) throw new Error(r.message);
  return r.state;
}
function session() {
  const a = JSON.stringify(fixture('v32-au-week-19'));
  const b = JSON.stringify(fixture('v32-uk-week-7'));
  const c = JSON.stringify(fixture('v32-au-active'));
  const values = new Map([[key, a]]);
  const store = {
    getItem: (k: string) => values.get(k) ?? null,
    setItem: (k: string, value: string) => { values.set(k, value); },
    removeItem: (k: string) => { values.delete(k); },
  };
  saves.__setStorage(store);
  saves.setActiveSlot(1);
  const loaded = saves.loadCareer();
  if (loaded.status !== 'ok') throw new Error(loaded.status);
  loadState(loaded.state);
  return { a, b, c, values, store };
}
function lifecycle() {
  const handlers = new Map<string, () => void>();
  const page = {
    visibilityState: 'hidden',
    addEventListener: (type: string, cb: () => void) => { handlers.set(type, cb); },
    removeEventListener: (type: string) => { handlers.delete(type); },
  };
  const off = saves.enableAutosave({ doc: page, win: page });
  try { handlers.get('visibilitychange')!(); handlers.get('pagehide')!(); }
  finally { off(); }
}
afterEach(() => {
  saves.flushSaveMeta();
  saves.__setStorage(null);
  __resetAnalytics();
  bus.clear();
  vi.restoreAllMocks();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it('S1 keeps a newer career after an import runs out of space', async () => {
  const { b, c, values, store } = session();
  values.set(key, b);
  expect(saves.saveIfChanged(getState())).toBe(false);
  const write = store.setItem;
  let refused = false;
  store.setItem = (k, v) => {
    if (k === key && v === c) { refused = true; throw Error('quota'); }
    write(k, v);
  };
  expect(await saves.importIntoSlotForPlayer(c, 1)).toBeNull();
  expect(refused).toBe(true);
  expect(values.get(key) === b).toBe(true);
  lifecycle();
  expect(values.get(key) === b).toBe(true);
});
it('S1 inspection does not grant permission to overwrite another career', () => {
  const { b, values } = session();
  values.set(key, b);
  saves.retryRogueliteProfile();
  lifecycle();
  expect(values.get(key) === b).toBe(true);
});
it('S1 an old session cannot resurrect an externally deleted slot', () => {
  const { values } = session();
  values.delete(key);
  lifecycle();
  expect(values.has(key)).toBe(false);
});
it('S2 rollback respects a competing payload with no parked match', () => {
  const { b, c, values, store } = session();
  const write = store.setItem;
  let interrupted = false;
  store.setItem = (k, v) => {
    write(k, v);
    if (!interrupted && k === key && v === c) {
      interrupted = true;
      values.set(key, b);
    }
  };
  expect(saves.installImportedSave(c, 1).ok).toBe(false);
  expect(interrupted).toBe(true);
  expect(values.get(key) === b).toBe(true);
});
it('P1 a hidden page followed by pagehide writes unchanged bytes at most once', () => {
  const { store } = session();
  const write = vi.spyOn(store, 'setItem');
  lifecycle();
  expect(write.mock.calls.filter(([k]) => k === key).length).toBeLessThanOrEqual(1);
});

it('W1 a throwing fallback cannot strand the next queued job', async () => {
  vi.useFakeTimers();
  let fail = () => {};
  vi.stubGlobal('Worker', class {
    onerror = () => {};
    constructor() { fail = () => this.onerror(); }
    postMessage() {}
    terminate() {}
  });
  vi.spyOn(engine, 'runMatch')
    .mockImplementationOnce(() => { throw Error('sim failure'); })
    .mockReturnValueOnce({} as ReturnType<typeof engine.runMatch>);
  const outcomes = ['pending', 'pending'];
  for (const i of [0, 1]) {
    void playMatchesInWorker([{} as MatchJob], 1000).then(
      () => { outcomes[i] = 'ok'; }, () => { outcomes[i] = 'error'; });
  }
  let escaped = false;
  try { fail(); } catch { escaped = true; }
  await vi.advanceTimersByTimeAsync(2000);
  expect({ escaped, outcomes }).toEqual({ escaped: false, outcomes: ['error', 'ok'] });
});

it('A1 counts one completed League fixture on repeated state notifications', async () => {
  const before = fixture('v32-au-week-6');
  const game = getCurrentFixture(before, before.clubId)!;
  const sent: string[] = [];
  await startAnalytics({
    env: { DEV: false, MODE: 'production', VITE_POSTHOG_KEY: 'phc_TESTtoken0123456789abcdef' },
    page: { hash: '', search: '', labs: false, automated: false },
    load: async () => ({ createClient: () => ({ capture: name => { sent.push(name); } }) }),
    defer: run => run(),
  });
  const off = initGameAnalytics(before, true);
  try {
    const after = applyResult(before, game, { homeScore: 10, awayScore: 6 });
    const played = after.competitions!.instances.find(i => i.id === game.competitionId)!
      .fixtures.find(f => f.id === game.id)!;
    expect(played.result?.homeScore).toBe(10);
    bus.emit('state:changed', after);
    bus.emit('state:changed', after);
    expect(sent).toEqual(['career_started', 'match_finished']);
  } finally { off(); }
});

it('U1 navigation before 150 ms wins over a slow Guide request', async () => {
  vi.useFakeTimers();
  let finish!: (m: object) => void;
  const chunk = new Promise<object>(resolve => { finish = resolve; });
  let screen = 'club';
  const open = vi.fn();
  const done = lazyOpener(() => chunk, open, {
    current: () => screen,
    loading: () => (screen = 'loading'),
    setTimer: (fn, ms) => setTimeout(fn, ms),
    clearTimer: h => clearTimeout(h as ReturnType<typeof setTimeout>),
  })();
  screen = 'squad';
  await vi.advanceTimersByTimeAsync(LOADING_DELAY_MS);
  finish({});
  await done;
  expect([screen, open.mock.calls.length]).toEqual(['squad', 0]);
});
```

## Other reproduction recipes

- **S3, stale delete.** Start from `session()`, show slot 1 with A, confirm once, then assign `values.set(key, b)`. The current second tap calls `await saves.deleteSlotForPlayer(1)` with no original. Check for B afterwards. Separately set `LEGACY_SAVE_KEY` to `JSON.stringify({version:999, career:'legacy original'})` alongside A. Verify `exportRecoverySaves(1)` contains the distinct recovery record before and after deleting A. Current deletion clears it. The latter expectation would change the current delete policy.
- **P2, startup work.** Put the three migrated strings from `session()` in slots 1–3. Count `JSON.parse` calls whose input equals one of those strings and entries into `validateInput` in an instrumented test build. Run `retireClassicSaves()`, `getSlotSummaries()` twice, then `listSlotMeta()`. Compare a cold store with one populated via `writeSlot` and `flushSaveMeta`. Restore the spy in a `finally` block. This isolates core calls and excludes drawing, rank callbacks and other title logic.
- **P3, Finance.** Load `fixture('v32-au-week-6')`. Spy on `leagueSeasonView` in `src/systems/leagueSeasonView.ts`, `homeGate` in `src/systems/economy.ts` and `competitionLadder` in `src/systems/competitionCalendar.ts`. Call `financeSummary(state).runwayWeeks` once. Expect null and observe 13, 7 and 22 calls respectively. After the change, spy on the HUD and Board entry points that formerly read only runway. A real Finance visit still has work to do.
- **U2, dialog ownership.** At 844 × 390 and device scale 2, start an AU club, go to Squad, choose Cards, open the first player and tap Club. Check after 400 ms. Repeat by retapping Squad. In both Chromium and WebKit the Squad screen was gone and the player dialog remained.
- **U3, shortlist.** In `tests/ui/recruitShortlist.test.ts` create `p = {...player('unavailable','centre',80), injuredWeeks:2}` and `s = state([p,player('fit','centre',65)])`. Compare `recruitPools(s)` with `placeSigning(s.lineup,[...s.squad,p],p)` from `src/systems/lineup.ts`. Repeat with `suspendedWeeks:2` in place of injury. The top pick promises a start while the real placement returns `out`.
- **C1, replacement session.** In `tests/systems/drillCommit.test.ts` use `const {ids}=setup()` and `const preview=capture(ids)`. Run `loadState(structuredClone(getState()))` then `confirmDrill(preview)`. The command still succeeds and spends eight electrolytes. Model an actual career replacement separately from a legitimate within-career state update before deciding what should invalidate a preview.
