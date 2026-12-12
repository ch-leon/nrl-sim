// npx vite-node scripts/qa-silver-city.ts
// #1272 fixture proof only. No coach choices or claims about outcomes.
import { strict as assert } from 'node:assert';
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { loadCareer, saveIfChanged } from '../src/core/save';
import { advanceWeek, clearHeldWeek } from '../src/core/time';
import { readLiveMatch } from '../src/systems/liveMatchRecord';
import { bus } from '../src/core/events';
import { getState, loadState } from '../src/core/state';
import { KICKER } from '../src/match/league/roles';
import { challengeCover } from '../src/systems/individualChallenges';
import { effectiveRating } from '../src/systems/lineup';
import { derbyKickOff, derbyRecap } from '../src/systems/silverCityTrial';
import { resetTestCareer, restoreCareer, throughWeek } from '../tests/helpers/rogueliteCareer';
import { completeCamp, derbyCommand, startDerby } from '../tests/helpers/silverCity';

const runs = [
  ['none', 0, 'Reg Tie-Up', 24], ['hooker', 8000, 'Hayden Paewai', 38],
  ['fullback', 16000, 'Deakin Thornwell', 32], ['all', 32000, 'Hayden Paewai', 38],
] as const;
console.log('Silver City build', execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim());
let opening: string[] | undefined;
let count = 0;
for (const preset of ['thin', 'ready'] as const) {
  for (const [signings, price, thinCover, thinRating] of runs) {
    for (const send of [false, true]) {
      Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: resetTestCareer() });
      const { fees, pack } = await startDerby(preset, signings);
      if (!opening) console.log('Saved pack', (opening = pack).join(', '));
      assert.deepEqual(pack, opening);
      assert.equal(fees, price);
      const state = getState();
      const participantId = state.roguelite!.mick!.participantId;
      const projected = challengeCover(state, 'showground', participantId).starters[KICKER]!;
      const expected = preset === 'thin' ? thinCover : 'Clancy Tacklebox';
      assert.equal(projected.name, expected);
      const rating = effectiveRating(projected, 'halfback');
      assert.equal(rating, preset === 'thin' ? thinRating : 50);
      derbyCommand(send ? { kind: 'book', participantId } : { kind: 'keep' });
      throughWeek(6);
      if (send) completeCamp();
      loadState(restoreCareer(getState()));
      const resume = signings === 'hooker' && (preset === 'thin') === send;
      let parked = '';
      if (resume) {
        // One real live-match sidecar for each choice. The first kick-off
        // never plays a tick. The restored fixture is played exactly once.
        assert.ok(saveIfChanged(getState()));
        advanceWeek();
        const record = readLiveMatch();
        assert.ok(record?.sheets);
        parked = JSON.stringify(record.sheets);
        clearHeldWeek();
        const saved = loadCareer();
        if (saved.status !== 'ok') throw Error('Could not reload derby');
        loadState(saved.state);
      }
      let evidence: ReturnType<typeof derbyKickOff> = null;
      let starter = '';
      let recap: string | null = null;
      let kickoff = '';
      bus.on('match:started', ({ fixture, home, away }) => {
        assert.equal(fixture.round, 2);
        if (resume) {
          assert.ok(JSON.stringify({ home, away }) === parked, 'Original sheets required on reload');
          kickoff = JSON.stringify({ state: getState(), fixture, home, away });
        }
        starter = (home.clubId === state.clubId ? home : away).roster![KICKER]!.name;
        evidence = derbyKickOff(getState(), fixture, home, away, true);
      });
      bus.on('match:committed', ({ result }) => {
        recap = derbyRecap(getState(), evidence);
        if (resume) {
          const path = 'e2e-output/recruitment-reports';
          mkdirSync(path, { recursive: true });
          writeFileSync(path + '/derby-' + preset + '.json', JSON.stringify({
            kickoff: JSON.parse(kickoff), state: getState(), result, recap,
          }));
        }
      });
      throughWeek(7);
      assert.equal(starter, send ? expected : 'Finn Marlow');
      const decision = send ? 'Finn went to camp.' : 'You kept Finn at the club.';
      assert.ok(String(recap).startsWith(decision + ' ' + starter + ' started at halfback against Broken Hill'), String(recap));
      assert.equal(derbyRecap(restoreCareer(getState()), evidence), recap);
      console.log(++count, preset, signings, '$' + fees, projected.name, rating, send ? 'Send' : 'Keep', starter);
    }
  }
}
assert.equal(count, 16);
