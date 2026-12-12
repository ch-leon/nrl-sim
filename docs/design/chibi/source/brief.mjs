// Print-ready A4 production notes. The second argument is the folder of comparison
// stills made by compare-video.mjs. No server requests or linked local images.
import { headStyles, headSample, facings } from './samples.mjs';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium } from 'playwright-core';
import { a, fonts, img, artAt, hero, portraits, uniforms, icons } from './illustrations.mjs';
const target = resolve(process.argv[2] ?? 'Production-brief.pdf');
const frames = resolve(process.argv[3] ?? '.');
const { squad, strips, PixelBuffer, currentPortrait, current, trial } = a;
const turns = new PixelBuffer(headStyles.length * 64, 3 * 66);
for (let i = 0; i < headStyles.length; i++) {
  facings.forEach((dir, j) => turns.blit(headSample(i, dir), 2 + i * 64, 1 + j * 66));
}
const pairs = i => 'data:image/png;base64,' + readFileSync(resolve(frames, 'compare-' + i + '.png')).toString('base64');
const pair = pairs(83);
const oldHead = currentPortrait(squad[0], strips[0]);
const first = portraits[0][0];
const now = current(squad[0], strips[0], 0),
  next = trial(squad[0], strips[0], 0, 2),
  small = trial(squad[0], strips[0], 0, 4);
// Give PDF viewers enough samples to preserve the smallest hard-edged art.
function forPrint(b) {
  const scale = b.h < 100 ? 5 : 3;
  const out = new PixelBuffer(b.w * scale, b.h * scale);
  for (let y = 0; y < b.h; y++)
    for (let x = 0; x < b.w; x++) {
      const { color, alpha } = b.get(x, y);
      if (alpha) out.fillRect(x * scale, y * scale, scale, scale, color, alpha / 255);
    }
  return out;
}
const strip = (arr, cls) =>
  '<div class="strip ' +
  cls +
  '">' +
  arr.map(([b, n]) => '<figure>' + img(forPrint(b)) + '<figcaption>' + n + '</figcaption></figure>').join('') +
  '</div>';
const stages = [
  [0, 0, 'pass', 5, 'Gather'],
  [0, 0, 'pass', 12, 'Transfer'],
  [0, 0, 'pass', 15, 'Release'],
  [1, 0, 'catch', 9, 'Reach'],
  [1, 0, 'catch', 10, 'Catch'],
  [1, 0, 'catch', 16, 'Tuck'],
];
const steps = stages.map(([i, j, act, k, label]) => {
  const pose = artAt(i, j, act, k);
  return [act === 'catch' ? a.flipped(pose) : pose, label];
});
const allIcons = icons.map(([b]) => img(b)).join('');
const header = (
  n,
  label,
) => `<header><span class="logo">NRL <i>SIM</i></span><span class="line"></span><span>Player art &amp; animation</span><span class="page-label">${label}</span></header>
<footer><span>NRL Sim &nbsp; / &nbsp; Art study &nbsp; / &nbsp; d70989b</span><span>${String(n).padStart(2, '0')} &nbsp; / &nbsp; 05</span></footer>`;
const table = (rows, cls = '') =>
  '<table class="' +
  cls +
  '">' +
  rows
    .map(
      (row, i) =>
        '<tr>' +
        row.map((cell, j) => (i ? '<td class="c' + j + '">' + cell + '</td>' : '<th>' + cell + '</th>')).join('') +
        '</tr>',
    )
    .join('') +
  '</table>';
const html = `<!doctype html><html lang="en-AU"><meta charset="utf-8"><title>NRL Sim — A production plan for chibi players</title><style>
${fonts}
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0}
:root{--navy:#142335;--dark:#112037;--ink:#172c41;--grey:#485c70;--mint:#a4f8cd;--sea:#007153;--paper:#fbfaf5;--line:#d5deda;--headline:"Barlow Condensed",Arial,sans-serif}
body{color:var(--ink);font:400 14.3px/1.38 "IBM Plex Sans",Arial,sans-serif;background:#ddd}
.page{width:210mm;height:297mm;position:relative;background:var(--paper);padding:31px 45px 62px;break-after:page}
.page:last-child{break-after:auto}
header,footer{display:flex;align-items:center;gap:12px;border-bottom:1px solid #bdc9c8;padding-bottom:13px;margin-bottom:18px}
header,.kicker,footer{font-size:11.5px;text-transform:uppercase;font-weight:600;letter-spacing:.11em;color:var(--grey)}
.logo{font:italic 800 26px/1 var(--headline);letter-spacing:0;color:var(--ink)}
.logo i{color:var(--sea)}
header .line{width:1px;height:16px;background:#a5b8b3}
header .page-label{margin-left:auto;color:var(--sea)}
footer{position:absolute;bottom:23px;left:45px;right:45px;justify-content:space-between;margin:0;border-bottom:0;border-top:1px solid #bccac9;padding:12px 0 0;font-size:10.5px}
h1,h2,h3{font-family:var(--headline);color:var(--dark)}
h1{font-size:45px;font-weight:800;line-height:1.02;letter-spacing:-.01em;margin:0 0 10px}
h2{font-size:27px;font-weight:700;line-height:1.12;margin:19px 0 7px}
h3{font-size:21px;font-weight:700;line-height:1.17}
p{margin:0 0 8px}
.lead{font-size:16px;line-height:1.38;color:#30495c;margin-bottom:14px}
strong{font-weight:600;color:#102536}
b{font-weight:600}
code{font-family:"IBM Plex Sans",sans-serif;font-weight:600;color:#005e55}
img{display:block;image-rendering:pixelated;max-width:100%;height:auto}
.kicker{color:var(--sea);font-size:12px}
.hero{display:grid;grid-template-columns:1.14fr 1fr;background:#171f31;border-radius:12px;overflow:hidden;align-items:center;color:white;margin-top:15px}
.hero>div{padding:22px 0 23px 25px;z-index:1}
.hero img{width:100%}
.hero h1{font-size:45px;line-height:1;font-weight:800;font-style:italic;color:var(--paper);text-transform:uppercase;letter-spacing:.01em;margin:13px 0}
.hero .kicker,.hero b{color:var(--mint)}
.hero p{font-size:15px;line-height:1.38;margin:0;color:#e4eaf1}
.strip{display:flex;align-items:flex-end;justify-content:space-around;gap:8px;border-radius:9px;background:#1c3042;color:#edf5f6;padding:13px 13px 12px}
figure{flex:1;min-width:0;text-align:center}
figcaption{text-align:center;font-size:12px;font-weight:600;line-height:1.22;color:#c8dce3}
.strip img{margin:0 auto 9px;object-fit:contain}
.smallprint, .caption{font-size:12.4px;color:#4d6476;line-height:1.4;margin-top:7px}
.compare{margin-top:15px;padding-bottom:14px;align-items:center}
.compare img{height:104px;width:auto;margin:0 auto 8px}
.compare figure:nth-child(3){border-left:1px solid #527085}
.compare figure:nth-child(n+3) img{height:119px;margin-top:-15px}
table{width:100%;table-layout:fixed;border-collapse:collapse;font-size:13.7px;line-height:1.36;text-align:left;margin-top:8px}
td,th{padding:8px 10px;vertical-align:top;border-bottom:1px solid var(--line)}
th{background:#e3ede9;color:#234c46;font-weight:600}
td:first-child{font-weight:600}
.sizes th:first-child{width:22%}.sizes th:nth-child(2){width:21%}
.callout{background:#e3f1e9;padding:13px 16px;border-left:4px solid #138360;margin-top:14px;color:#193b36}
.callout h3{margin-bottom:4px;color:#00563f}
.callout p:last-child{margin-bottom:0}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:26px}
.cols p{font-size:13.7px;margin-top:6px;margin-bottom:3px}
.cols h3{margin-top:12px}
.turns{background:#24374a;border-radius:8px;padding:8px 11px;margin:10px 0 3px}
.wardrobe{padding:11px 11px 9px}.wardrobe img{height:97px;width:auto}
.wardrobe figcaption{font-size:11.2px}
.icon-row{display:flex;justify-content:space-between;align-items:center;padding:9px 9px 8px;background:#223445;border-radius:7px;margin-top:10px}
.icon-row img{width:47px}
.film{width:100%;border-radius:7px}
.moves{margin-top:12px;align-items:flex-end;gap:3px}
.moves img{max-width:100%;height:101px;width:auto}
.rules{display:grid;grid-template-columns:1fr 1fr;gap:5px 27px}
.rules>div{padding-bottom:3px;border-bottom:1px solid var(--line);margin-top:4px}
.rules h3{font-size:21px;line-height:1.1;margin-bottom:4px}
.rules p{font-size:13.7px;line-height:1.36}
.mapping th:first-child{width:27%}
.mapping td{font-size:13.8px;padding:8px 10px}
.mem th:first-child{width:36%}.mem th:nth-child(2){width:21%}
.mem td{padding:8px 10px}
.mem tr:last-child{background:#e5f2e8;color:#075d48}
.steps{counter-reset:plan;margin-top:10px}
.item{display:grid;grid-template-columns:43px 1fr;gap:12px;padding:9px 0;border-top:1px solid #cbd6d3;break-inside:avoid}
.item:before{counter-increment:plan;content:'0' counter(plan);font:italic 800 30px/1 var(--headline);color:var(--sea)}
.item h3{font-size:22px}
.item p{font-size:13.9px;line-height:1.34;margin:3px 0 0}
.item p b{color:var(--sea)}
.last-card{display:grid;grid-template-columns:1fr 1fr;background:#152638;border-radius:10px;padding:16px 20px;gap:24px;color:#e3eef3;margin-top:15px}
.last-card h3{color:var(--mint);margin-bottom:5px}
.last-card p{font-size:13.5px;margin:0}
.page-five .caption{margin-top:12px}
</style>
<section class="page">
${header(1, 'Recommendation')}
<main>
<div class="hero"><div><div class="kicker">The art direction</div>
<h1>One player,<br>three scales</h1>
<p>Keep Phaser and the match simulation. Give each player <b>one consistent identity</b>, then draw a face for the team sheet, a compact runner for the pitch and a larger figure for the moments that deserve a close-up.</p></div>
${img(hero, '', 'Taped halfback in a navy chevron jersey carrying a rugby ball')}</div>
<h2>What changes on screen</h2>
<p>The current 16 × 16 squad portrait comes from an older idle sprite. Live matches use a separate drawing. A dedicated portrait gives us room for expression. On the pitch, players stand out through their head shape, shoulders, kit and ball.</p>
${strip(
  [
    [oldHead, 'Current portrait<br>16 × 16'],
    [first, 'Study portrait<br>80 × 80'],
    [now, 'Current runner<br>44 × 42'],
    [small, 'Small study<br>44 × 42'],
    [next, 'Detailed study<br>88 × 84'],
  ],
  'compare',
)}
<p class="caption">The same sample halfback and club colours, magnified. The new shirt adds a white band and white shorts. The comparison uses the game’s current portrait and live player painters.</p>
${table(
  [
    ['Use', 'Source size', 'Production choice'],
    ['Team sheet', '80 × 80', 'Use the same head, hair and kit as the runner. Check at 40 px. Simplify for tiny list rows.'],
    [
      'Live match',
      '88 × 84',
      'Keep today’s 44 × 42 footprint and foot position. Test a simpler 44 × 42 version for wider shots.',
    ],
    ['Close-ups', '176 × 168', 'Show the full drawing for a player reveal, a recruitment profile or a try celebration.'],
  ],
  'sizes',
)}
<div class="callout"><h3>The first decision</h3>
<p>Open <b>Player studio → Replay</b>. Pause at Pass 1, switch between Current and New art, then try Wide. If the carrier and the next target are easier to read on a phone, take the detailed match version into the game’s art lab.</p></div>
</main></section>
<section class="page">
${header(2, 'Artist brief')}
<main>
<h1>Build a reusable squad</h1>
<p class="lead">Start with the taped halfback. Put an imposing prop and a lean winger next to him. All three should read as rugby players in silhouette, even before the colour goes on.</p>
<div class="turns">${img(turns, '', 'Eleven hairstyles drawn from the front, side and rear')}</div>
<p class="caption">All 11 head styles in the game, shown in three directions. The same silhouette, skin palette and headgear need to survive every turn. Use light from above, a dark outer edge and grouped highlights.</p>
<div class="cols">
<div><h3>Shape and expression</h3><p>Make the head two fifths of the height. Use a strong brow, bright eyes, short limbs and solid boots. Broaden the prop’s shoulders and stance. Lean the winger into the stride.</p></div>
<div><h3>What stays separate</h3><p>Layer the limbs, shorts, torso, head, hair, gear, ball and gripping fingers. Mark the feet, collar, wrists and ball centre. Change the arm overlap as the player turns.</p></div>
</div>
<h2>Change the kit without repainting a tackle</h2>
${strip(uniforms, 'wardrobe')}
<p class="caption">Eight invented strips using the game’s chevron, hoops, stripes, sleeves and plain patterns. Give the jersey, trim, piping, shorts and socks their own colour roles. Reserve the same light and shade steps across kits.</p>
<div class="icon-row">${allIcons}</div>
<p class="caption">Use the same outlines and light for skills and equipment. Recheck the 48 × 48 masters at their actual menu size.</p>
<div class="callout"><h3>An optional paid art trial</h3>
<p>Give an animator <b>editor/halfback-harbour.aseprite</b> from the kit. Ask them to refine one player in three views, one run with and without the ball, one portrait and two strips. Request the editable files, palette, timing, anchors and commercial reuse rights. We can also refine these drawings in code.</p></div>
</main></section>
<section class="page">
${header(3, 'Movement')}
<main>
<h1>Make every touch believable</h1>
<p class="lead">Let the match decide who has the ball and when it changes hands. Draw the body around those facts. The studio’s timing is a rehearsal for the action.</p>
<img class="film" src="${pair}" alt="The current and proposed players at the same instant in the match lab">
<p class="caption">Lab seed 1, tick 6,986. Redcliffe Reapers v Woolloomooloo Wolves. Both panels draw the same snapshots. The study uses a custom camera. Seven completed passes span ticks 6,903–7,049.</p>
<h2>Pass and catch choreography</h2>
${strip(steps, 'moves')}
<p class="caption">Try <b>Motion → Pass → Joints</b> at ¼ speed. Mint shows the near limbs, blue the far limbs and gold the ball centre. In a running pass the shoulders can turn towards the receiver while the feet continue upfield.</p>
<div class="rules">
<div><h3>Run from distance</h3><p>Split each of the six beats in a four-metre stride in two. Use distance travelled to pick the pose. Shorten the jog and plant the boot when stationary.</p></div>
<div><h3>Give the ball one owner</h3><p>Layer the oval under the fingers. Start its flight from the hand at release. End it on the actual catch, drop or interception tick.</p></div>
<div><h3>Animate contact together</h3><p>Pose both players together. Check grip and head clearance from both sides. Use the game’s contact layout for joins, release and play-the-ball.</p></div>
<div><h3>Respect the result</h3><p>Match the boot to the strike tick and the hand to grounding. Keep shadows on the turf. Check that effects repeat exactly when scrubbing.</p></div>
</div>
<p class="caption">The replay covers open play. Group tackles, the ruck, kicks and tries still need live integration.</p>
</main></section>
<section class="page">
${header(4, 'Implementation')}
<main>
<h1>Fit the art to the game</h1>
<p class="lead">Use <b>import-layer.mjs</b> to turn approved layers into TypeScript grids. Prepare common poses before kick-off in a worker. Keep editable files outside the game repository.</p>
${table(
  [
    ['Where to work', 'What the change needs to preserve'],
    [
      'Identity and portraits',
      'Share <code>appearanceFor(id, position)</code> in <code>src/art/prototype/player.ts</code> with <code>src/art/portrait.ts</code>. Cache by look and kit. Keep free agents in training colours and saves unchanged.',
    ],
    [
      'Jerseys and contrast',
      'Add optional piping and shorts colours in <code>src/art/match/kit.ts</code>. Keep club defaults. Recheck colour coverage in <code>kitClash.ts</code> and keep solid and dashed team rings.',
    ],
    [
      'Motion and contact',
      'Keep <code>playerPicture.ts</code>, <code>livePlayer.ts</code> and the match view in charge of poses. Update <code>playerBallAnchor()</code> with the hands. Use <code>handling.ts</code>, <code>contactLayout.ts</code>, <code>contactAnimation.ts</code>, <code>ruck.ts</code> and <code>moments.ts</code> for the handoffs.',
    ],
    [
      'Placement and cache',
      'In <code>src/scenes/matchPlayers.ts</code>, halve the 88 × 84 art scale. Double the foot origin to (38, 74). Mirror about the feet. Keep numbers readable. Include stride phase and arm direction in the cache key.',
    ],
  ],
  'mapping',
)}
<h2>How much memory would it take?</h2>
<p>The game caches up to 768 ordinary player frames. RGBA pixels take four bytes each. Both indexed estimates include 18 palettes. Packing each row skips its empty ends.</p>
${table(
  [
    ['Frame format', '768 frames', 'Use'],
    ['44 × 42 &nbsp; RGBA', '5.41 MiB', 'Existing live frame'],
    ['88 × 84 &nbsp; RGBA', '21.66 MiB', 'Four times today’s pixel storage'],
    ['176 × 168 &nbsp; RGBA', '86.63 MiB', 'Reserve this size for close-ups'],
    ['88 × 84 &nbsp; indexed', '5.42 MiB', 'One byte per pixel'],
    ['88 × 84 &nbsp; packed rows', '≈ 1.43 MiB', 'Based on the replay’s mean frame size'],
  ],
  'mem',
)}
<div class="callout"><h3>Prepare the expensive frames early</h3>
<p>The 1,288 player frames in the replay test used <b>2.39 MiB</b> of packed pixels and palettes. Every pixel matched. In a separate CPU test, painting one runner took 0.115 ms today and 2.52 ms with the detailed study. Expanding a prepared row-packed frame took 0.0035 ms. Reuse the actor’s upload buffer.</p></div>
<p class="caption">Linux, Node 24, median of nine rounds. Times exclude setup, uploads and play. Sizes exclude objects and textures. Test misses and memory on a phone. The studio replay uses PNGs.</p>
</main></section>
<section class="page page-five">
${header(5, 'Rollout and checks')}
<main>
<h1>Prove one passage first</h1>
<p class="lead">Use three builds and two opposing kits in the match lab. Follow one pass through a catch, carry, tackle, play-the-ball and the next pickup.</p>
<div class="steps">
<div class="item"><div><h3>Approve the player at the actual camera size</h3>
<p>Use <b>#artlab</b> for a reversible comparison. In a 30-second sample of seed 1, the view requested 5,006 front, 3,811 rear and 1,983 side poses across 18 players. Include all three directions from the start.</p>
<p><b>Done when</b> the player, kit and ball remain recognisable in motion at the normal phone zoom and at close range.</p>
</div></div>
<div class="item"><div><h3>Share the identity across the club screens</h3>
<p>Replace the legacy crop with the approved head and a drawn neckline. Keep complexion, hair, beard and gear aligned through recruitment, transfers, substitutions and reloads.</p>
<p><b>Done when</b> one saved player stays recognisable in two strips and training colours, with no changes to the save format or the player’s attributes.</p>
</div></div>
<div class="item"><div><h3>Run and pass under the real camera</h3>
<p>Add a lab switch. Replay <b>#lab?seed=1</b>, ticks 6,903–7,049. Check both directions, angled throws and catches against the run. Compare 44 × 42 at the widest zoom.</p>
<p><b>Done when</b> the two treatments agree on positions and outcomes, the feet hold, and every launch and catch shows exactly one ball on the intended tick.</p>
</div></div>
<div class="item"><div><h3>Finish the tackle and restart</h3>
<p>Compare ticks 43–642 of the same seed, including the first contact and ruck. Review single and joined tackles, the down pose, heel and dummy-half pickup. Test a strip and a missed tackle too.</p>
<p><b>Done when</b> the right participants enter and leave the shared drawing, no body duplicates and no player jumps as ordinary running resumes.</p>
</div></div>
<div class="item"><div><h3>Check a real phone before expanding the range</h3>
<p>Test an actual iPhone and 844 × 390. Try fast playback, pause, seek, subs, rain and restart. Check frame time, memory, cache misses, tap delay and kit contrast in traffic.</p>
<p><b>Done when</b> replay is stable, performance meets the project budgets and independent visual review accepts the passage. Then extend kicks, try finishes, celebrations and other special poses.</p>
</div></div>
</div>
<div class="last-card">
<div><h3>Build and review</h3><p>Use separate issues and small PRs. Keep screenshots in review artifacts. Update the feature log when a game change ships. Have a different tool review each diff against its acceptance criteria.</p></div>
<div><h3>Release checks</h3><p>Run TypeScript, Vitest, the production build, live-art and moments tests, performance budgets, WebKit shards and QA. Compare identical ticks and play-test the actual build on a phone.</p></div>
</div>
<p class="caption">This is an offline art study. It leaves the game, saved careers and deployed site unchanged. The measured facing mix covers requested poses before shared-contact visibility, for one passage only.</p>
</main></section>
</html>`;
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH });
try {
  const page = await browser.newPage({ offline: true, viewport: { width: 794, height: 1123 } });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ media: 'print' });
  const layout = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.page'), (p, i) => {
      const m = p.querySelector('main').getBoundingClientRect(),
        f = p.querySelector('footer').getBoundingClientRect();
      return { page: i + 1, space: Math.floor(f.top - m.bottom), width: p.scrollWidth };
    }),
  );
  console.log(layout);
  await page.pdf({ path: target, preferCSSPageSize: true, printBackground: true, tagged: true });
  if (layout.some(p => p.space < 6 || p.width > 794)) process.exitCode = 1;
} finally {
  await browser.close();
}
