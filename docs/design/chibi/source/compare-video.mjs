// Export the replay comparison from the same offline canvases as the studio.
// The input is the HTML file built by build.mjs. Frame sampling is exactly ½×.
import { chromium } from 'playwright-core';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
const html = readFileSync(resolve(process.argv[2] ?? 'player-study.html'), 'utf8');
const file = resolve(process.argv[3] ?? 'Replay.mp4');
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH });
const encoder = spawn(
  'ffmpeg',
  [
    '-hide_banner',
    '-loglevel',
    'error',
    '-y',
    '-framerate',
    '10',
    '-f',
    'image2pipe',
    '-vcodec',
    'png',
    '-i',
    'pipe:0',
    '-vf',
    'fps=20,scale=1920:808:out_color_matrix=bt709,format=yuv420p',
    '-an',
    '-vcodec',
    'libx264',
    '-crf',
    '13',
    '-preset',
    'fast',
    '-threads',
    '3',
    '-colorspace',
    'bt709',
    '-color_primaries',
    'bt709',
    '-color_trc',
    'bt709',
    '-movflags',
    '+faststart',
    '-metadata',
    'title=NRL Sim | Seven passes at half speed',
    file,
  ],
  { stdio: ['pipe', 'inherit', 'inherit'] },
);
const done = once(encoder, 'exit');
try {
  const page = await browser.newPage({ offline: true, reducedMotion: 'reduce' });
  page.on('pageerror', console.error);
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  await page.locator('#replay').click();
  await page.locator('#loading').waitFor({ state: 'hidden', timeout: 15000 });
  const frames = await page.evaluate(() => {
    const canvas = document.createElement('canvas'),
      pitch = document.querySelector('#pitch');
    canvas.width = 1920;
    canvas.height = 808;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const el = id => document.getElementById(id);
    const out = (text, x, y, font, colour, align = 'left') => {
      ctx.font = font;
      ctx.fillStyle = colour;
      ctx.textAlign = align;
      ctx.fillText(text, x, y);
    };
    const body = '"IBM Plex Sans"',
      display = '"Barlow Condensed"';
    const mint = '#a5f8c9',
      cream = '#f6f5ed',
      muted = '#a9bdcc';
    const slider = el('timeline'),
      count = +slider.max + 1;
    const bg = (x, y, w, h, c) => {
      ctx.fillStyle = c;
      ctx.fillRect(x, y, w, h);
    };
    window.getPair = i => {
      slider.value = String(i);
      slider.dispatchEvent(new Event('input'));
      bg(0, 0, 1920, 808, '#101924');
      ctx.drawImage(el('mark'), 38, 20, 66, 66);
      out('NRL', 117, 71, '800 italic 53px ' + display, cream);
      out('SIM', 197, 71, '800 italic 53px ' + display, mint);
      bg(297, 36, 2, 39, '#465b6a');
      out(el('fixture').textContent, 327, 68, '600 32px ' + body, cream);
      out('7 PASSES   /   HALF SPEED', 1872, 66, '700 31px ' + display, muted, 'right');
      for (const j of [0, 1]) {
        const x = 44 + 928 * j;
        el(j ? 'new' : 'old').click();
        bg(x, 106, 904, 59, '#1d2b3a');
        bg(x, 106, 6, 59, j ? mint : muted);
        out(j ? 'NEW ART' : 'CURRENT ART', x + 23, 146, '800 34px ' + display, j ? mint : cream);
        out(j ? '88 × 84' : '44 × 42', x + 880, 144, '600 23px ' + body, muted, 'right');
        ctx.drawImage(pitch, 112, 0, 904, 520, x, 165, 904, 520);
      }
      const progress = (i + 1) / count;
      bg(44, 706, 1832, 5, '#395166');
      bg(44, 706, Math.round(1832 * progress), 5, mint);
      out(el('ball-call').textContent, 44, 766, '600 30px ' + body, '#ffda7a');
      out('Match lab   /   Seed 1   /   ' + el('when').textContent, 1876, 764, '400 24px ' + body, muted, 'right');
      return canvas.toDataURL('image/png').split(',')[1];
    };
    return count;
  });
  for (let i = 0; i < frames; i++) {
    const raw = Buffer.from(await page.evaluate(i => window.getPair(i), i), 'base64');
    if (process.argv[4] && [15, 83, 104, 132].includes(i))
      writeFileSync(resolve(process.argv[4], 'compare-' + i + '.png'), raw);
    if (!encoder.stdin.write(raw)) await once(encoder.stdin, 'drain');
  }
  console.log(frames + ' pairs, ' + frames / 10 + ' s');
} finally {
  encoder.stdin.end();
  await browser.close();
}
const [code] = await done;
if (code) throw new Error('ffmpeg exited with ' + code);
