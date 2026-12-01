// Stage a qualifying career at its final interval, leaving the real UI to close it.
import { preparePack, selectPack } from '../../../src/content';
import { migrateState } from '../../../src/core/save';
import { academySeasonFixture } from '../../../tests/helpers/academyCareer';

process.stdin.setEncoding('utf8');
let input = '';
for await (const chunk of process.stdin) input += chunk;
const raw: unknown = JSON.parse(input);
const pack = (raw as { pack?: string }).pack === 'uk' ? 'uk' : 'au';
await preparePack(pack);
selectPack(pack);
const saved = migrateState(raw);
if (!saved.ok) throw new Error(saved.message);
const fixture = academySeasonFixture(saved.state, true, 6, true);
const result = migrateState(fixture);
if (!result.ok) throw new Error(result.message);
process.stdout.write(JSON.stringify(fixture));
