// Phaser keeps one MatchScene between matches and runs init() for each: a field set
// during one match lives on into the next unless init() puts it back. The half-time
// sheet's "already shown for this half" did, so after a session's first match no
// half-time card came up (#408). Phaser does not run under node, so
// this reads the scene's source, as labNoSave.test.ts does; e2e-webkit's runPlaytest
// plays the two matches.
import { describe, expect, it } from 'vitest';

const src = Object.values(import.meta.glob('../../src/scenes/MatchScene.ts', { query: '?raw', import: 'default', eager: true }))[0] as string;

/** A method's body, from its signature to the closing brace at its indent. */
function body(signature: string): string {
  const start = src.indexOf(signature);
  expect(start).toBeGreaterThan(0);
  return src.slice(start, src.indexOf('\n  }\n', start));
}

describe('MatchScene between matches', () => {
  it('init() clears the last match\'s intro, so each kick-off starts its own', () => {
    expect(body('  init(data: MatchSceneData): void {')).toMatch(/this\.introState = null;/);
  });

  it('init() resets the half-time sheet\'s half, so each match gets its card', () => {
    expect(src).toContain('private planCardHalf = 0;');
    expect(body('  init(data: MatchSceneData): void {')).toMatch(/this\.planCardHalf = 0;/);
  });

  it('the half-time card is gated on that half', () => {
    expect(body('  private refreshPlan(): void {')).toContain('this.planCardHalf !== pb.half');
  });

  it('init() clears the last match\'s call, so the COACH badge starts fresh (#431)', () => {
    const init = body('  init(data: MatchSceneData): void {');
    expect(init).toMatch(/this\.madeCall = null;/);
    expect(init).toMatch(/this\.madeAt = 0;/);
  });

  it('the badge holds a made call only until the tick after it was made', () => {
    expect(body('  private refreshCallChips(): void {')).toContain('pb.tick > this.madeAt + 1) this.madeCall = null');
  });

  it('a second Play Week tap during "Kick-off…" lets the first one finish', () => {
    expect(body('  settingUp(fixture: Fixture): boolean {')).toContain("this.fixture === fixture && this.buildPhase !== 'ready' && this.scene.isActive()");
    const main = Object.values(import.meta.glob('../../src/main.ts', { query: '?raw', import: 'default', eager: true }))[0] as string;
    const start = main.slice(main.indexOf("bus.on('match:started'"));
    // ?. : resuming a saved match runs this before the scenes exist.
    const guard = start.indexOf('?.settingUp(fixture)) return;');
    expect(guard).toBeGreaterThan(0);
    expect(guard).toBeLessThan(start.indexOf("g.scene.start('Match'"));
  });
});
