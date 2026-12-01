// npm run qa:progression -- --seed 541 --out e2e-output/progression
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { DEFAULT_PROGRESSION_REPORT_SEED, progressionReportMarkdown, runProgressionReport } from '../src/qa/progressionReport';

const { values } = parseArgs({
  args: process.argv.slice(2).filter(arg => arg !== '--'),
  options: { seed: { type: 'string' }, out: { type: 'string' }, help: { type: 'boolean' } },
});
if (values.help) {
  console.log('Usage: npm run qa:progression -- [--seed <uint32>] [--out <directory>]');
} else {
  const code = values.seed ?? String(DEFAULT_PROGRESSION_REPORT_SEED);
  if (!/^\d+$/.test(code)) throw new Error('--seed must be a 32-bit unsigned integer');
  const report = runProgressionReport(Number(code));
  const markdown = progressionReportMarkdown(report);
  if (values.out) {
    mkdirSync(values.out, { recursive: true });
    writeFileSync(join(values.out, 'report.md'), markdown);
    writeFileSync(join(values.out, 'report.json'), JSON.stringify(report, null, 2) + '\n');
  }
  console.log(markdown);
}
