import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, realpathSync } from 'node:fs';
import { chromium } from 'playwright-core';
import { createServer } from 'vite';

// Use a clean Vite page, real fonts and isolated browser storage.
export async function checkPhone(folder, check) {
  const out = 'e2e-output/' + folder;
  mkdirSync(out, { recursive: true });
  const server = await createServer({ server: { host: '127.0.0.1', port: 0, hmr: false, fs: { allow: [process.cwd(), realpathSync('node_modules/@fontsource')] } }, cacheDir: out + '/cache' });
  await server.listen();
  let browser;
  try {
    browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/opt/pw-browsers/chromium' });
    const page = await browser.newPage({ hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => { if (response.status() >= 400) errors.push(response.url()); });
    const url = server.resolvedUrls.local[0] + 'qa';
    const body = readFileSync('index.html', 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
    await page.route(url, route => route.fulfill({ body, contentType: 'text/html' }));
    await page.goto(url);
    await check(page, out);
    assert.deepEqual(errors, []);
  } catch (error) {
    console.error(error);
    throw error;
  } finally {
    await browser?.close();
    await server.close();
  }
}
