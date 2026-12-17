import { readFileSync } from 'node:fs';
import { posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { moduleSpecifiers, stripLineComments } from './moduleSpecifiers';

// The parts of src/match/ a second sport reuses as they are (docs/ARCHITECTURE.md
// §1.3, #1595 to #1598). Each may import only another file on this list or a Node
// built-in, so none can pick up rugby league code again. To share another module,
// add it here; to make one of these depend on the sport, take it off and say why.

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const SHARED = [
  'src/match/core/ball.ts',
  'src/match/core/body.ts',
  'src/match/core/engine.ts',
  'src/match/core/flag.ts',
  'src/match/core/knobs.ts',
  'src/match/core/vec.ts',
  'src/match/lab/runControl.ts',
  'src/match/balance/run.ts',
  'src/match/balance/stats.ts',
  'src/match/balance/sweep.ts',
];
/** The engine's type parameters default to the rugby league snapshot so today's callers
 *  compile unchanged (#1595). That import must stay `import type`: erased at build. */
const TYPE_ONLY = { file: 'src/match/core/engine.ts', target: 'src/match/core/snapshot.ts' };

/** The repo path a relative specifier points at; a bare specifier (a package, `node:fs`) as it is. */
function targetOf(importer: string, specifier: string): string {
  if (!specifier.startsWith('.')) return specifier;
  const path = posix.join(posix.dirname(importer), specifier.replace(/\?.*$/, ''));
  return /\.(?:[cm]?[jt]s|tsx)$/.test(path) ? path : `${path}.ts`;
}

/** `file -> target` for every import of `file` that is not another shared module or a Node built-in. */
function strays(file: string, source: string): string[] {
  const out: string[] = [];
  for (const spec of moduleSpecifiers(source)) {
    const target = targetOf(file, spec);
    if (target.startsWith('node:') || SHARED.includes(target)) continue;
    if (file === TYPE_ONLY.file && target === TYPE_ONLY.target) continue;
    out.push(`${file} -> ${target}`);
  }
  return out;
}

const read = (file: string): string => readFileSync(posix.join(ROOT, file), 'utf8');

describe('sport-neutral match modules', () => {
  it('import only each other and Node built-ins', () => {
    expect(SHARED.flatMap((file) => strays(file, read(file)))).toEqual([]);
  });

  it('the engine takes the rugby league snapshot as a type only', () => {
    const imports = stripLineComments(read(TYPE_ONLY.file)).match(/^import\b[^;]*?from\s*['"]\.\/snapshot['"]/gm) ?? [];
    expect(imports.length).toBe(1);
    expect(imports[0]).toMatch(/^import\s+type\b/);
  });

  it('catches an import of rugby league code, a package, and a side-effect import', () => {
    const probe = [
      "import { PRESET_TABLES } from '../league/presets';",
      "import Phaser from 'phaser';",
      "import '../view/duels';",
      "const m = await import('../../sim/events');",
      "import { len } from './vec';",
      "import { join } from 'node:path';",
    ].join('\n');
    expect(strays('src/match/core/body.ts', probe)).toEqual([
      'src/match/core/body.ts -> src/match/league/presets.ts',
      'src/match/core/body.ts -> phaser',
      'src/match/core/body.ts -> src/match/view/duels.ts',
      'src/match/core/body.ts -> src/sim/events.ts',
    ]);
  });
});
