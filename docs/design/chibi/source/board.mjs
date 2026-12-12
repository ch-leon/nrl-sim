import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
import { fonts, img, artAt, actions, hero, portraits, uniforms, icons } from './illustrations.mjs';
const sheet = resolve(process.argv[2] ?? 'Player-board.png');
const html = `<!doctype html><html lang="en-AU"><meta charset="utf-8">
<title>NRL Sim • Player art and animation</title>
<style>
${fonts}
*{box-sizing:border-box;margin:0}
:root{--paper:#fbf6e8;--mint:#a4fad3;--gold:#ffd579;--muted:#a0b8c6;--panel:#1c2c3c;--rule:#374b5e;--headline:"Barlow Condensed",Impact,sans-serif}
body{width:2048px;color:var(--paper);background:#0e1925;font:400 23px/1.3 "IBM Plex Sans",sans-serif;padding:28px 46px 38px}
header,section,.row,.namebar,.title{display:flex;align-items:center}
header{padding:0 0 27px;gap:38px}header img{width:78px;height:78px}
#brand{display:flex;align-items:center;gap:16px}
#brand b{color:var(--mint);font-weight:inherit}
#brand span,h1,h2,h3,.big-label{font:italic 800 66px/1 var(--headline);text-transform:uppercase;letter-spacing:.018em}
h1{font-size:65px;border-left:2px solid #506273;padding-left:36px}
#edition{margin-left:auto;display:flex;align-items:center;gap:15px;color:#acbfcd;font-weight:600;letter-spacing:.09em;font-size:20px;text-transform:uppercase}
#edition i{border:2px solid #91acbd;height:28px;width:10px;display:block;transform:skewX(-20deg)}
#edition i+i{margin-left:-8px}#edition i:last-child{background:var(--mint);border-color:var(--mint)}
img{display:block;image-rendering:pixelated;height:auto}
section{gap:22px;align-items:stretch;margin-bottom:22px}
section:last-child{margin-bottom:0}
article{background:var(--panel);border:2px solid #35485c;border-radius:17px;overflow:hidden;position:relative;padding:24px 26px;flex:1}
.hero{width:672px;min-height:636px;flex:none;background:#161d2e;padding:0}
.hero img{width:100%;position:absolute;left:0;top:5px}
.namebar{position:absolute;bottom:0;left:0;right:0;height:66px;gap:15px;background:#202f40;border-top:2px solid var(--rule);padding:0 22px}
.namebar strong{font:italic 800 34px/1 var(--headline);text-transform:uppercase;letter-spacing:.025em}
.namebar span{font-size:21px;color:#bfd0da}
.namebar i{background:var(--mint);height:8px;width:8px;border-radius:50%}
.namebar b{display:block;margin-left:auto;font-size:18px;letter-spacing:.11em;text-transform:uppercase;color:var(--mint);font-weight:600}
h2{font-size:36px;color:var(--mint);white-space:nowrap}
.title{gap:20px;margin:0 0 20px;padding:0 4px}
.title:after{content:'';height:2px;background:var(--rule);width:100%}
.grid{display:grid;grid-template-columns:repeat(4,1fr);row-gap:18px}
figure{display:flex;align-items:center;flex-direction:column;justify-content:flex-end}
.poses figure{height:250px;position:relative;gap:11px}
.poses figure:nth-child(n+5){border-top:1px solid var(--rule);padding-top:15px}
.poses img{max-height:199px;max-width:93%;width:auto;height:100%;object-fit:contain;position:relative;z-index:1}
.poses figure:nth-child(6) img{width:97%;height:auto;margin-bottom:7px}
.poses figure:nth-child(7) img{width:87%;height:auto;margin-bottom:3px}
.poses figure:before,.kits figure:before{content:'';background:#101e2c;width:108px;height:14px;border-radius:50%;position:absolute;bottom:35px;left:calc(50% - 54px)}
.poses figure:nth-child(6):before,.poses figure:nth-child(7):before{width:200px;left:calc(50% - 100px)}
.poses figure:nth-child(6):before{bottom:40px}
figcaption{font-size:22px;font-weight:600;color:#ecf2f6}
.poses figcaption,.busts figcaption{font:700 27px/1.15 var(--headline);letter-spacing:.035em;text-transform:uppercase}
.busts{width:746px;flex:none}
.busts .grid{gap:14px}
.busts figure{background:linear-gradient(127deg,#263e53 0,#30495f 55%,#294157 55%);border-radius:10px;overflow:hidden;border:2px solid #4a6478}
.busts img{width:100%;margin-top:6px}
.busts figcaption{display:block;background:#152434;text-align:center;width:100%;padding:9px 0;font-size:26px}
.kits .grid{grid-template-columns:repeat(8,1fr);height:215px}
.kits figure{position:relative}
.kits figure:before{bottom:40px}
.kits img{height:172px;position:relative;z-index:1}
.kits figcaption{margin-top:12px;font-size:20px}
.icons .grid{grid-template-columns:repeat(12,1fr)}
.icons img{width:90px;margin:0 auto 7px}
.icons figure+figure{border-left:1px solid var(--rule)}
.icons figcaption{font-size:21px}
.icons .title{margin-bottom:8px}
</style>
<header><div id="brand">${img(icons[8][0])}<span>NRL <b>SIM</b></span></div>
<h1>Player art &amp; animation</h1><div id="edition">Pixel art study<i></i><i></i><i></i></div></header>
<main>
<section>
<article class="hero">${img(hero)}<div class="namebar"><strong>Ball carry</strong><i></i><span>Halfback in Harbour kit</span><b>12 poses</b></div></article>
<article class="poses"><div class="title"><h2>Key poses</h2></div>
<div class="grid">${actions.map(([i, j, a, k, name]) => '<figure>' + img(artAt(i, j, a, k)) + '<figcaption>' + name + '</figcaption></figure>').join('')}</div></article>
</section>
${[0, 1]
  .map(
    row =>
      '<section>' +
      (row
        ? [['icons', 'Skills &amp; equipment', icons]]
        : [
            ['busts', 'Player portraits', portraits],
            ['kits', 'Kit range', uniforms],
          ]
      )
        .map(
          ([cls, title, group]) =>
            '<article class="' +
            cls +
            '"><div class="title"><h2>' +
            title +
            '</h2></div><div class="grid">' +
            group.map(([b, n]) => '<figure>' + img(b) + '<figcaption>' + n + '</figcaption></figure>').join('') +
            '</div></article>',
        )
        .join('') +
      '</section>',
  )
  .join('')}
</main></html>`;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, headless: true });
try {
  const page = await browser.newPage({ offline: true, viewport: { width: 2048, height: 900 } });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  const sizes = await page.evaluate(() => [
    document.body.scrollWidth,
    document.body.scrollHeight,
    [...document.querySelectorAll('figure')].filter(f => f.scrollWidth > f.clientWidth + 1).map(f => f.innerText),
  ]);
  console.log(sizes);
  await page.screenshot({ path: sheet, fullPage: true });
} finally {
  await browser.close();
}
