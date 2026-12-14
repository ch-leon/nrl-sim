const WIDTH = 640;
const HEIGHT = 280;
const backgrounds = new Map();
const HOME = ['#c2683d', '#f1b36e', '#3c281f'];
const AWAY = ['#4779ad', '#a8c9e9', '#24394d'];
const SKINS = ['#bb7854', '#eab58a', '#834f38'];

function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), w, h);
}

function shape(ctx, color, points) {
  ctx.fillStyle = color;
  ctx.beginPath();
  points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.closePath();
  ctx.fill();
}

function line(ctx, color, width, points) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.stroke();
}

function dot(ctx, x, y, radius, color, squash = 1) {
  ctx.beginPath();
  ctx.ellipse(x, y, radius, radius * squash, 0, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

function stands(ctx, x, y, w, night) {
  rect(ctx, x, y, w, 57, '#202e29');
  rect(ctx, x + 2, y + 4, w - 4, 9, night ? '#4d6870' : '#775745');
  rect(ctx, x + 2, y + 13, w - 4, 7, '#1e2e2c');
  for (let row = 0; row < 4; row++) {
    rect(ctx, x + 4, y + 20 + row * 7, w - 8, 5, night ? '#415a60' : '#6c6e49');
    for (let col = 0; col < w - 14; col += 7) {
      const color = ['#a0b8a2', '#e8c591', '#a27660', '#6c8e9e', '#b6a391'][(col * 7 + row * 11 + x) % 5];
      if ((col + row + x) % 4) rect(ctx, x + 7 + col, y + 20 + row * 7 + (col % 3), 3, 3, color);
    }
  }
  rect(ctx, x, y + 51, w, 5, '#233a31');
}

function floodlight(ctx, x, top) {
  shape(ctx, '#3b5452', [[x - 2, top + 6], [x + 2, top + 6], [x + 4, 111], [x - 3, 111]]);
  rect(ctx, x - 13, top, 26, 10, '#283f41');
  for (let index = -10; index < 11; index += 5) rect(ctx, x + index, top + 2, 4, 5, '#f3dea3');
}

function background(mode) {
  if (backgrounds.has(mode)) return backgrounds.get(mode);
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext('2d');
  const night = mode === 'cup';
  const sky = night ? ['#243e55','#38556a','#557687','#729395'] : ['#648b94','#82a3a5','#b8b4a0','#e1b184'];
  sky.forEach((color, index) => rect(ctx, 0, index * 23, WIDTH, 25, color));
  dot(ctx, night ? 510 : 107, 37, night ? 13 : 22, night ? '#e7d9a9' : '#f5ca81');
  shape(ctx, night ? '#334f58' : '#627e72', [[0,84],[0,57],[56,47],[107,68],[156,58],[230,71],[294,49],[351,55],[414,63],[466,45],[530,58],[581,52],[640,59],[640,89]]);
  shape(ctx, '#3b6050', [[0,92],[0,73],[75,70],[127,81],[200,67],[271,83],[330,75],[387,81],[450,62],[521,80],[580,69],[640,78],[640,100]]);
  if (night) {
    floodlight(ctx, 53, 19);
    floodlight(ctx, 581, 15);
    stands(ctx, 79, 47, 483, true);
    rect(ctx, 243, 45, 155, 17, '#253b43');
    ctx.fillStyle = '#f2d098';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('BROLLY PARK', 320, 57);
  } else {
    stands(ctx, 228, 72, 216, false);
    shape(ctx, '#924e39', [[4,100],[16,79],[49,62],[84,80],[104,100]]);
    rect(ctx, 15, 95, 79, 17, '#d4a16b');
    rect(ctx, 42, 97, 22, 14, '#5e5441');
    rect(ctx, 551, 88, 56, 24, '#ac8253');
    shape(ctx, '#ead9a8', [[537,90],[576,66],[622,90]]);
    line(ctx, '#ded1a5', 1, [[98,73],[160,88],[222,73]]);
    for (let x = 105; x <= 220; x += 15) {
      const y = 88 - Math.abs(x - 160) * .24;
      shape(ctx, x % 2 ? '#d7a06c' : '#f3d7a0', [[x,y],[x+9,y],[x+5,y+9]]);
    }
  }
  rect(ctx, 0, 105, WIDTH, 13, '#384f3e');
  rect(ctx, 0, 112, WIDTH, 4, '#b1a680');
  const grass = night ? ['#325c4b','#3e6e54'] : ['#4f7550','#58825a'];
  for (let band = 0; band < 7; band++) rect(ctx, 0, 118 + 24 * band, WIDTH, 24, grass[band % 2]);
  for (let i = 0; i < 1120; i++) {
    const x = (i * 151 + i * i * 37) % WIDTH;
    const y = 119 + (i * 83 + i * i * 47) % 161;
    rect(ctx, x, y, 2 + i % 2, 1, i % 3 ? '#e5efb317' : '#132e281d');
  }
  line(ctx, '#d6dcac', 2, [[0,137],[640,137]]);
  line(ctx, '#d6dcac', 2, [[0,268],[640,268]]);
  line(ctx, '#c0cda0', 2, [[203,138],[163,268]]);
  line(ctx, '#e3deae', 3, [[513,137],[572,268]]);
  for (let x = 18; x < 640; x += 56) line(ctx, '#9bc198', 1, [[x,231],[x + 20,231]]);
  if (night) {
    line(ctx, '#f0e3b1', 3, [[543,152],[543,77]]);
    line(ctx, '#f0e3b1', 3, [[579,165],[579,91]]);
    line(ctx, '#f0e3b1', 3, [[543,119],[579,132]]);
    rect(ctx, 540, 139, 6, 14, '#7c9eb2');
    rect(ctx, 576, 151, 6, 14, '#7c9eb2');
  }
  backgrounds.set(mode, canvas);
  return canvas;
}

function player(ctx, x, y, kit, pose = 'idle', frame = 0, direction = 1, tone = 0, size = 1) {
  dot(ctx, x, y + 2, 13 * size, '#18382880', .27);
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(direction * size, size);
  const stride = pose === 'run' ? (Math.floor(frame * 18) % 2 ? 6 : -6) : 2;
  const lean = pose === 'run' ? 4 : 0;
  const reach = pose === 'catch';
  const skin = SKINS[tone % SKINS.length];
  const up = reach ? -7 : 0;
  line(ctx, '#26332a', 6, [[-4,-16],[-3,-8],[-4-stride,-2]]);
  line(ctx, '#26332a', 6, [[4,-16],[4,-8],[5+stride,-2]]);
  rect(ctx, -6-stride, -4, 8, 4, '#e1ccb0');
  rect(ctx, 3+stride, -4, 8, 4, '#e1ccb0');
  rect(ctx, lean - 9, -35 + up, 17, 19, kit[2]);
  rect(ctx, lean - 7, -34 + up, 15, 14, kit[0]);
  rect(ctx, lean - 7, -29 + up, 15, 4, kit[1]);
  rect(ctx, lean - 3, -21 + up, 8, 2, kit[1]);
  if (reach) {
    line(ctx, skin, 5, [[lean-7,-32+up],[lean-14,-43],[lean-8,-53]]);
    line(ctx, skin, 5, [[lean+7,-32+up],[lean+12,-44],[lean+8,-54]]);
  } else {
    line(ctx, skin, 5, [[lean-7,-31],[lean-11,-22],[lean-8+stride,-19]]);
    line(ctx, skin, 5, [[lean+7,-31],[lean+10,-25],[lean+12-stride,-27]]);
  }
  rect(ctx, lean - 5, -47 + up, 13, 13, '#282e23');
  rect(ctx, lean - 4, -44 + up, 11, 10, skin);
  rect(ctx, lean - 5, -47 + up, 11, 4, '#3d2c23');
  rect(ctx, lean + 4, -41 + up, 2, 2, '#231c16');
  ctx.restore();
}

function ball(ctx, x, y, angle = -.25) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.rotate(angle);
  dot(ctx, 0, 0, 9, '#243831', .65);
  dot(ctx, 0, 0, 7, '#f4e4be', .58);
  rect(ctx, -3, -1, 6, 2, '#765b48');
  ctx.restore();
}

const mix = (a, b, t) => a + (b - a) * t;
const clamp = value => Math.max(0, Math.min(1, value));

function cupSet(ctx, round, result, time) {
  const attackingKit = round?.role === 'defend' ? AWAY : HOME;
  const defendingKit = round?.role === 'defend' ? HOME : AWAY;
  const pace = clamp(time * 1.12);
  const running = !!result && time > 0 && time < 1;
  const mode = result?.attack;
  const endGoal = result?.tryScored ? 570 : 468;
  const defensiveRush = result?.defence === 'rush';
  const group = [[124,203],[184,223],[193,182],[251,239]];
  const defence = [[402,176],[425,197],[442,220],[460,246]];
  defence.forEach(([x,y], index) => {
    const run = (defensiveRush ? -61 : result?.defence === 'hold' ? 7 : -26) * pace;
    const shift = result?.defence === 'drift' ? (index - 1.3) * 16 * pace : 0;
    player(ctx, x + run, y + shift, defendingKit, running ? 'run' : 'idle', time, -1, index, .88 + index * .035);
  });
  group.forEach(([x, y], index) => {
    const drive = index === 1 && mode === 'carry' ? mix(x, endGoal, pace) : x + pace * (45 + index * 13);
    player(ctx, drive, y, attackingKit, running ? 'run' : 'idle', time + index * .13, 1, index + 1, .91 + index * .045);
  });
  if (!result) {
    ball(ctx, 198, 194);
    line(ctx, '#ead29a', 2, [[188,242],[188,257]]);
    ctx.fillStyle = '#f6e7b7';
    ctx.font = 'bold 12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('20m', 188, 271);
    return;
  }
  if (mode === 'carry') {
    ball(ctx, mix(198, endGoal + 13, pace), 194 + (result.tryScored ? Math.max(0, pace - .9) * 230 : 0));
    return;
  }
  const release = clamp((pace - .18) / .48);
  const sprint = clamp((pace - .54) / .46);
  const wing = mode === 'cutout';
  const meet = wing ? 384 : 414;
  const lane = wing ? 248 : 202;
  const receiver = mix(wing ? 251 : 195, mix(meet, endGoal, sprint), clamp(pace * 1.55));
  player(ctx, receiver, lane, attackingKit, running ? 'run' : 'idle', time, 1, 1, 1.03);
  const x = release < 1 ? mix(201, meet, release) : receiver + 10;
  const y = release < 1 ? mix(193, wing ? 219 : 199, release) - Math.sin(Math.PI * release) * (wing ? 29 : 8) :
    lane - (result.tryScored && sprint > .95 ? 5 : 27);
  ball(ctx, x, y, time * 10);
}

export function paint(canvas, round, result, time = 0) {
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(background('cup'), 0, 0);
  cupSet(ctx, round, result, time);
}

export function paintHighBall(canvas, game, cue) {
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(background('catch'), 0, 0);
  const kick = game?.kick;
  const receiver = game?.receiver ?? 355;
  const duration = kick?.duration ?? 3.5;
  const elapsed = game?.elapsed ?? 0;
  const progress = clamp(elapsed / duration);
  const landing = kick?.drop ?? 411;
  const y = 219;
  const from = landing > 450 ? 99 : 604;
  const chaseProgress = clamp(elapsed / (duration + (kick?.pressure ?? .16)));
  const chaser = mix(from, landing, chaseProgress);
  const chaserFacing = from < landing ? 1 : -1;
  const live = game?.phase === 'live';
  const cleanCatch = !live && game?.last?.caught && kick;
  if (cue?.landing || !live) {
    const ring = cue?.now && cue.aligned ? '#fbefa9' : '#edcf90';
    dot(ctx, landing, y + 7, 20, '#142d2880', .35);
    ctx.strokeStyle = ring;
    ctx.lineWidth = cue?.now ? 3 : 2;
    ctx.beginPath();
    ctx.ellipse(landing, y + 7, 18, 6, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  player(ctx, chaser, y - 5, AWAY, live ? 'run' : 'idle', elapsed, chaserFacing, 2, 1.0);
  player(ctx, receiver, y, HOME, cleanCatch ? 'catch' : live && Math.abs(receiver - game.target) > 1 ? 'run' : 'idle', elapsed, receiver > (game?.target ?? receiver) ? -1 : 1, 1, 1.12);
  if (live) {
    const ballX = mix(from, landing, progress) + Math.sin(Math.PI * progress) * kick.bend;
    const late = clamp((elapsed - duration) / .24);
    const ballY = mix(172, y - 44, progress) - Math.sin(Math.PI * progress) * kick.arc + late * 44;
    dot(ctx, ballX, y + 8, 6, '#19392c65', .31);
    ball(ctx, ballX, ballY, elapsed * 4.5);
  } else if (cleanCatch) {
    ball(ctx, receiver - 3, y - 59, -.2);
  } else if (kick) {
    ball(ctx, landing + 7, y + 2, .4);
  } else {
    ball(ctx, 144, 118, -.34);
  }
}

function street(pubs, bus) {
  if (backgrounds.has('pub')) return backgrounds.get('pub');
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext('2d');
  ['#242746','#40405c','#69556b','#94676e'].forEach((color, index) => rect(ctx, 0, index * 24, WIDTH, 24, color));
  dot(ctx, 536, 30, 12, '#f0d9ad');
  shape(ctx, '#444450', [[0,110],[0,64],[38,52],[78,72],[118,70],[164,55],[215,64],[298,49],[379,68],[428,58],[486,63],[580,53],[640,76],[640,112]]);
  rect(ctx, 0, 175, WIDTH, 105, '#3d343a');
  rect(ctx, 0, 181, WIDTH, 71, '#62545b');
  rect(ctx, 0, 180, WIDTH, 4, '#c0a08b');
  rect(ctx, 0, 252, WIDTH, 4, '#a18b7f');
  for (let x = 0; x < WIDTH; x += 23) rect(ctx, x, 183, 1, 69, '#6c5b61');
  for (let x = 6; x < WIDTH; x += 47) rect(ctx, x, 266, 23, 2, '#98847a');
  for (const [index, pub] of pubs.entries()) {
    const x = pub.x - 48;
    const height = index % 2 ? 104 : 92;
    const y = 171 - height;
    rect(ctx, x, y, 96, height, pub.shirt);
    rect(ctx, x + 7, y + 7, 82, height - 13, index % 2 ? '#755b65' : '#ae785d');
    shape(ctx, '#3e3740', [[x - 4,y + 1],[x + 10,y - 14],[x + 87,y - 14],[x + 101,y + 1]]);
    rect(ctx, x + 4, y + 2, 88, 4, '#d8a278');
    for (const window of [x + 13, x + 37, x + 63]) {
      rect(ctx, window, y + 14, 17, 23, '#4a3e42');
      rect(ctx, window + 2, y + 16, 13, 19, '#dfac65');
      rect(ctx, window + 8, y + 16, 2, 19, '#805b4c');
    }
    rect(ctx, x + 4, 126, 88, 17, '#332b38');
    rect(ctx, x + 4, 142, 88, 4, '#d3a374');
    ctx.textAlign = 'center';
    ctx.font = 'bold 11px monospace';
    ctx.fillStyle = '#f8dda6';
    ctx.fillText(pub.sign, pub.x, 138);
    rect(ctx, x + 12, 150, 18, 13, '#e3b46d');
    rect(ctx, x + 66, 150, 18, 13, '#e3b46d');
    rect(ctx, pub.x - 10, 149, 20, 24, '#5b3b39');
    rect(ctx, pub.x - 8, 150, 16, 12, '#d18d50');
    rect(ctx, pub.x - 13, 172, 26, 5, '#bd9481');
    for (let brick = 0; brick < 16; brick++) {
      const bx = x + 8 + (brick * 37) % 78;
      const by = y + 43 + (brick * 3) % 12;
      rect(ctx, bx, by, 5, 1, '#ddb09655');
    }
  }
  rect(ctx, bus.x - 34, 139, 60, 38, '#d2ac52');
  rect(ctx, bus.x - 38, 147, 67, 22, '#e9ba5d');
  rect(ctx, bus.x - 34, 146, 58, 14, '#3a4852');
  rect(ctx, bus.x - 21, 147, 2, 12, '#a3b0a7');
  rect(ctx, bus.x - 5, 147, 2, 12, '#a3b0a7');
  rect(ctx, bus.x + 10, 147, 2, 12, '#a3b0a7');
  rect(ctx, bus.x + 24, 165, 6, 4, '#fff0ae');
  dot(ctx, bus.x - 23, 176, 6, '#292b33');
  dot(ctx, bus.x + 16, 176, 6, '#292b33');
  backgrounds.set('pub', canvas);
  return canvas;
}

export function paintCrawl(canvas, pubs, bus, crawl) {
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(street(pubs, bus), 0, 0);
  for (const pub of pubs) {
    if (crawl.stamps.includes(pub.id)) {
      dot(ctx, pub.x, 116, 8, '#acd293');
      line(ctx, '#355540', 2, [[pub.x - 4,116],[pub.x - 1,119],[pub.x + 4,113]]);
    }
  }
  if (crawl.destination && !crawl.outcome) {
    ctx.strokeStyle = '#f6d2a1';
    ctx.lineWidth = 2;
    ctx.strokeRect(crawl.destination.x - 16, 179, 32, 75);
  }
  crawl.crew.forEach((person, index) => {
    if (person.aboard) return;
    const walking = !person.snag && !crawl.outcome && crawl.destination && Math.abs(crawl.destination.x - person.x) > .9;
    const facing = crawl.destination?.x < person.x ? -1 : 1;
    const y = 206 + index * 7;
    const time = (44 - crawl.clock) * .55;
    player(ctx, person.x, y, [person.color, '#f8dba4', '#3b313d'], walking ? 'run' : 'idle', time + index * .12, facing, index, .77);
    if (person.snag) {
      rect(ctx, person.x - 7, y - 52, 15, 14, '#f4dfb3');
      rect(ctx, person.x, y - 50, 2, 6, '#a54c35');
      rect(ctx, person.x, y - 42, 2, 2, '#a54c35');
    }
  });
}
