import { describe, it, expect } from 'vitest';

// samwise's guard: one `ordinal` (src/utils/ordinal.ts) writes "1st", "2nd", "3rd",
// "11th". Seven private copies of it had grown across hud, history, board (twice),
// player, fixtures and commentary, each with its own suffix table and its own idea of
// teens and negatives. A suffix literal ('st' / 'nd' / 'rd', or `${n}st` in a template)
// anywhere else in src/**/*.ts fails CI. Comments are fine. tests/ and docs/ are not scanned.

const OWNER = 'src/utils/ordinal.ts';

// The files as text through Vite's ?raw glob (the tsconfig has no Node types).
const SOURCES: [string, string][] = Object.entries(
  import.meta.glob('../src/**/*.ts', { query: '?raw', import: 'default', eager: true }),
).map(([p, text]) => [p.replace(/^\.\.\//, ''), text as string]);

/** The source with its block comments and `//` line comments (not `://` in URLs) blanked. */
function stripComments(src: string): string {
  return src.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/(^|[^:\\])\/\/.*$/gm, '$1');
}

// `${n}st` in a template, or a suffix table: two or more of 'st' / 'nd' / 'rd' quoted in
// one file (one alone is ordinary text, like 'st' for Saint in townSetup.ts). 'th' is left
// out: it is also an HTML tag name (el('th')).
const TEMPLATE_SUFFIX = /\}(?:st|nd|rd)(?![A-Za-z0-9_])/;
const QUOTED_SUFFIX = /(['"`])(st|nd|rd)\1/g;

/** Each line (1-based) where an ordinal suffix is written outside a comment. */
function strayOrdinals(src: string): { line: number; text: string }[] {
  const code = stripComments(src);
  const quoted = new Set([...code.matchAll(QUOTED_SUFFIX)].map((m) => m[2]));
  const table = quoted.size >= 2;
  const out: { line: number; text: string }[] = [];
  code.split('\n').forEach((text, i) => {
    if (TEMPLATE_SUFFIX.test(text) || (table && new RegExp(QUOTED_SUFFIX.source).test(text))) out.push({ line: i + 1, text: text.trim() });
  });
  return out;
}

describe('the ordinal guard', () => {
  it('finds no hand-written ordinal suffix outside src/utils/ordinal.ts', () => {
    const files = SOURCES.filter(([p]) => p !== OWNER);
    expect(files.length).toBeGreaterThan(100);
    expect(files.map(([p]) => p)).toEqual(expect.arrayContaining(['src/ui/hud.ts', 'src/systems/board.ts']));
    const hits = files.flatMap(([p, text]) => strayOrdinals(text).map((h) => `${p}:${h.line}: ${h.text}`));
    expect(hits, "import { ordinal } from 'utils/ordinal' (src/utils/ordinal.ts) instead of writing 1st/2nd/3rd/th again").toEqual([]);
  });

  it('src/utils/ordinal.ts is where the suffixes are', () => {
    const owner = SOURCES.find(([p]) => p === OWNER);
    expect(owner).toBeDefined();
    expect(strayOrdinals(owner![1]).length).toBeGreaterThan(0);
  });

  it('catches each way the old copies wrote it', () => {
    expect(strayOrdinals("const suffix = teen ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th';")).toHaveLength(1);
    expect(strayOrdinals("return `${n}${{ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] ?? 'th'}`;")).toHaveLength(1);
    expect(strayOrdinals('    case 1: return `${n}st`;')).toHaveLength(1);
    expect(strayOrdinals('  if (n === 2) return `${n}nd`;')).toHaveLength(1);
    expect(strayOrdinals("a\nb\nfoo(`${rank}rd`)")).toEqual([{ line: 3, text: 'foo(`${rank}rd`)' }]);
  });

  it('lets comments, markup tags and ordinary words through', () => {
    expect(strayOrdinals('// 1st, 2nd, 3rd, 4th')).toEqual([]);
    expect(strayOrdinals('/** 1 → 1st, 2 → 2nd */ const x = 1;')).toEqual([]);
    expect(strayOrdinals("el('th', { text: 'Pos' })")).toEqual([]);
    expect(strayOrdinals("const s = `${n}stones`; const t = 'first'; const u = 'rds';")).toEqual([]);
    expect(strayOrdinals('const u = `${ordinal(n)} place`;')).toEqual([]);
    expect(strayOrdinals("new Set(['port', 'st', 'saint'])")).toEqual([]);
  });
});
