// The app builds' name-mangling pass (scripts/obfuscate-dist.mjs) must not hide strings in
// any chunk: a string array slowed the match and art Workers 7-11 times over (#1626).
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, it } from 'vitest';

it('mangles names but leaves strings and property reads alone, in Worker chunks too', () => {
  const dir = mkdtempSync(join(tmpdir(), 'obfuscate-'));
  const source = 'self.onmessage = (e) => { const tackledRunner = e.data.fatigue + 1; self.postMessage({ note: "touchline", tackledRunner, again: tackledRunner }); };';
  const chunks = ['matchWorker-abc.js', 'artWorker-abc.js', 'strideWorker-abc.js', 'index-abc.js'];
  try {
    for (const f of chunks) writeFileSync(join(dir, f), source);
    execFileSync('node', ['scripts/obfuscate-dist.mjs', dir], { stdio: 'pipe' });
    for (const f of chunks) {
      const out = readFileSync(join(dir, f), 'utf8');
      expect(out, f).toContain('touchline');
      expect(out, f).toContain('fatigue');
      expect(out, f).not.toMatch(/const tackledRunner/);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
