import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = dirname(fileURLToPath(import.meta.url));
export async function fontCss(italic = false) {
  let fonts = '';
  for (const [family, name, weights] of [
    ['Barlow Condensed', 'barlow-condensed', [700, 800]],
    ['IBM Plex Sans', 'ibm-plex-sans', [400, 600]],
  ]) {
    const root = resolve(dir, '../../node_modules/@fontsource/', name);
    const license = await readFile(resolve(root, 'LICENSE'), 'utf8');
    fonts += '/* ' + license.replaceAll('*/', '* /') + ' */\n';
    for (const w of weights) {
      const bytes = await readFile(resolve(root, 'files', name + '-latin-' + w + '-normal.woff2'));
      fonts +=
        '@font-face{font-family:"' +
        family +
        '";font-weight:' +
        w +
        ';font-style:normal;font-display:swap;src:url(data:font/woff2;base64,' +
        bytes.toString('base64') +
        ') format("woff2")}\n';
    }

    if (italic && name === 'barlow-condensed') {
      const bytes = await readFile(resolve(root, 'files', name + '-latin-800-italic.woff2'));
      fonts +=
        '@font-face{font-family:"' +
        family +
        '";font-weight:800;font-style:italic;src:url(data:font/woff2;base64,' +
        bytes.toString('base64') +
        ') format("woff2")}\n';
    }
  }
  return fonts;
}
