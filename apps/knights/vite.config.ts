/// <reference types="vitest" />
import { fileURLToPath } from 'node:url';
import { defineConfig, normalizePath, type Plugin } from 'vite';

const root = normalizePath(fileURLToPath(new URL('.', import.meta.url)));
const work = root + 'work/';

// Asset-generation scratch files and provenance stay out of every build.
function excludeWork(id: string): void {
  if (normalizePath(id).startsWith(work)) throw new Error('Cannot bundle local work files: ' + id);
}

const guard: Plugin = {
  name: 'knights-exclude-work',
  enforce: 'pre',
  load: excludeWork,
  generateBundle() {
    // CSS @import bypasses Rollup's module loader.
    this.getWatchFiles().forEach(excludeWork);
  },
};

// Normal builds keep hashed images and fonts. For a file:// playtest, Vite
// inlines those assets and we embed the last two entry tags in the HTML.
function portablePage(): Plugin {
  return {
    name: 'knights-portable-page',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const page = bundle['index.html'];
      if (page?.type !== 'asset') this.error('Missing Knights page');
      let html = String(page.source);
      for (const file of Object.values(bundle)) {
        if (file === page) continue;
        const js = file.type === 'chunk';
        if (js ? !file.isEntry || file.imports.length || file.dynamicImports.length : !file.fileName.endsWith('.css')) {
          this.error('Cannot embed ' + file.fileName);
        }
        const tag = js ? /<script\b[^>]*\bsrc="[^"]+"[^>]*><\/script>/g : /<link\b[^>]*\brel="stylesheet"[^>]*>/g;
        const entry = html.match(tag)?.find(t => t.includes('"./' + file.fileName + '"'));
        if (!entry) this.error('Missing entry for ' + file.fileName);
        const inline = js
          ? '<script type="module">' + file.code.replace(/<\/script/gi, '<\\/script') + '</script>'
          : '<style>' + String(file.source).replace(/<\/style/gi, '<\\/style') + '</style>';
        html = html.replace(entry, () => inline);
        delete bundle[file.fileName];
      }
      delete bundle[page.fileName];
      this.emitFile({ type: 'asset', fileName: 'knights-tourney.html', source: html });
    },
  };
}

export default defineConfig(({ mode }) => {
  const offline = mode === 'offline';
  return {
    root,
    base: './',
    publicDir: false,
    server: {
      port: 5174,
      strictPort: true,
      fs: { deny: ['.env', '.env.*', '*.{crt,pem}', work + '**'] },
      watch: { ignored: [work + '**'] },
    },
    test: { globals: true, environment: 'node', include: ['tests/**/*.test.ts'], passWithNoTests: false },
    plugins: [guard, offline && portablePage()],
    build: {
      outDir: offline ? '../../dist-knights-offline' : '../../dist-knights',
      emptyOutDir: true,
      assetsInlineLimit(file: string) {
        excludeWork(file);
        return offline;
      },
      modulePreload: false,
    },
  };
});
