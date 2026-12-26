// Run just the Hotplate phone walk in local Chromium or in the CI WebKit version.
import { startServer, stopServer } from './e2e-webkit/common.mjs';
import { runRepFooty } from './e2e-webkit/screens/repFooty.mjs';

let browser;
try {
  await startServer();
  browser = process.env.CHROMIUM_PATH
    ? await (await import('playwright-core')).chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
    : await (await import('playwright-core-webkit')).webkit.launch();
  await runRepFooty(browser);
} finally {
  await browser?.close();
  stopServer();
}
