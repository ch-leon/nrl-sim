// Review one recorded passage. World coordinates and actions are fixed for both
// treatments. The review camera and the overhead caret are unique to the study.
type Meta = ReturnType<typeof import('./capture').capture>['meta'];
type Recording = { images: Record<string, string>; meta: Meta };
const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const pressed = (b: HTMLElement, state: boolean) => b.setAttribute('aria-pressed', String(state));

export class Replay {
  readonly canvas = el<HTMLCanvasElement>('pitch');
  readonly meta: Meta;
  private images: Record<string, HTMLImageElement> = {};
  private source: Record<string, string>;
  private loading: Promise<void> | null = null;
  private ready = false;
  private at = 0;
  private modern = true;
  private tight = true;
  private buttons: HTMLButtonElement[] = [];
  constructor(jump: (i: number) => void) {
    const data = el('pitch-data');
    const { images, meta } = JSON.parse(data.textContent!) as Recording;
    this.meta = meta;
    this.source = images;
    data.remove();
    el('fixture').textContent = meta.home + ' v ' + meta.away;
    el('coverage').textContent = 'Lab seed ' + meta.seed + ' · Ticks ' + meta.first + '–' + meta.last;
    this.buttons = meta.passes.map((p, i) => {
      const b = document.createElement('button');
      const face = document.createElement('canvas');
      face.width = face.height = 80;
      const label = document.createElement('div'),
        name = document.createElement('span'),
        caption = document.createElement('small');
      const actor = meta.cast[p.actor];
      caption.textContent = 'Pass ' + (i + 1);
      name.textContent = actor.label.split(' ').pop()!;
      b.className = 'tile';
      b.title = p.from + ' to ' + p.to + ' · tick ' + p.start;
      b.setAttribute('aria-label', 'Pass ' + (i + 1) + ' from ' + p.from + ' to ' + p.to);
      b.onclick = () => jump(p.start - meta.first);
      label.append(caption, name);
      b.append(face, label);
      el('passes').append(b);
      return b;
    });
    el('old').onclick = () => {
      this.modern = false;
      this.paint(this.at);
    };
    el('new').onclick = () => {
      this.modern = true;
      this.paint(this.at);
    };
    el('wide').onclick = () => {
      this.tight = false;
      this.paint(this.at);
    };
    el('close').onclick = () => {
      this.tight = true;
      this.paint(this.at);
    };
  }
  get count() {
    return this.meta.samples.length;
  }
  get loaded() {
    return this.ready;
  }
  get file() {
    return 'lab-' + (this.modern ? 'study-' : 'current-') + (this.at + this.meta.first);
  }
  private async prepare() {
    const images = Object.entries(this.source);
    await Promise.all(
      images.map(async ([k, src]) => {
        const img = new Image();
        this.images[k] = img;
        img.src = src;
        await img.decode();
      }),
    );
    this.buttons.forEach((b, i) => {
      const c = b.querySelector('canvas')!;
      c.getContext('2d')!.drawImage(this.images.faces, this.meta.passes[i].actor * 80, 0, 80, 80, 0, 0, 80, 80);
    });
    this.source = {};
    this.ready = true;
    el('loading').hidden = true;
    this.paint(this.at);
  }
  paint(index: number) {
    this.at = index;
    const meta = this.meta,
      s = meta.samples[index],
      modern = this.modern;
    pressed(el('old'), !modern);
    pressed(el('new'), modern);
    pressed(el('close'), this.tight);
    pressed(el('wide'), !this.tight);
    if (!this.ready) {
      this.loading ??= this.prepare().catch(() => {
        el('loading').textContent = 'The embedded images failed to load. Reopen the file in a browser.';
      });
      return;
    }
    const canvas = this.canvas,
      ctx = canvas.getContext('2d')!;
    const img = this.images,
      zoom = this.tight ? 4 : 2;
    const [cx, cy] = meta.camera[index];
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#182e38';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.translate(canvas.width * 0.5, canvas.height * 0.5);
    ctx.scale(zoom, zoom);
    ctx.translate(-cx, -cy);
    ctx.drawImage(img.ground, ...(meta.origin as [number, number]));
    const centred = (piece: HTMLImageElement, x: number, y: number, factor = 1) => {
      const w = piece.width / factor,
        h = piece.height / factor;
      ctx.drawImage(piece, x - w / 2, y - h / 2, w, h);
    };
    let holder = '';
    for (const [x, y, id, , , , held] of s.tiles) {
      const p = meta.cast[id];
      centred(img.shadow, x, y);
      ctx.imageSmoothingEnabled = true;
      centred(img[p.side], x, y, meta.ringScale);
      if (held) {
        holder = p.label;
        centred(img[p.side + 'Mark'], x, y, meta.ringScale);
      }
      ctx.imageSmoothingEnabled = false;
    }
    const fl = s.flight;
    let inFront = false;
    const playBall = () => {
      if (!fl || inFront) return;
      inFront = true;
      ctx.save();
      ctx.translate(modern ? fl[3] : fl[5], modern ? fl[4] : fl[6]);
      ctx.rotate(fl[7]);
      if (fl[8]) ctx.scale(-1, 1);
      centred(modern ? img.ball : img.normalBall, 0, 0, modern ? 2 : 1);
      ctx.restore();
    };
    if (fl) {
      ctx.fillStyle = '#0c253f6b';
      ctx.beginPath();
      ctx.ellipse(fl[0] + 1, fl[1] + 1, 4, 1.6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    const w = modern ? 88 : 44,
      h = modern ? 84 : 42;
    for (const [x, y, , before, after, left] of s.tiles) {
      if (fl && y + 1 > fl[2]) playBall();
      const cell = modern ? after : before;
      const source = img[(modern ? 'after' : 'before') + Math.floor(cell / 400)];
      ctx.save();
      ctx.translate(x, y);
      if (left) ctx.scale(-1, 1);
      ctx.drawImage(source, (cell % 20) * w, Math.floor((cell % 400) / 20) * h, w, h, -19, -37, 44, 42);
      ctx.restore();
    }
    playBall();
    ctx.drawImage(img.stand, ...(meta.origin as [number, number]));
    // A shared caret makes the ball easy to follow through a crowd.
    const [x, y] = fl
      ? [Math.round(modern ? fl[3] : fl[5]), Math.round(modern ? fl[4] : fl[6]) - 9]
      : [s.focus[0], s.focus[1] - 39];
    ctx.fillStyle = '#1b2030';
    for (let i = 0; i < 5; i++) ctx.fillRect(x - 5 + i, y - 5 + i, 10 - i * 2, 1);
    ctx.fillStyle = '#ffdb5d';
    for (let i = 0; i < 3; i++) ctx.fillRect(x - 3 + i, y - 4 + i, 6 - i * 2, 1);
    ctx.restore();
    let j = -1;
    for (const [i, p] of meta.passes.entries()) {
      if (p.start <= s.tick) j = i;
    }
    this.buttons.forEach((b, i) => pressed(b, i === j));
    const pass = meta.passes[j];
    const summary = holder ? (pass?.end === s.tick ? 'Caught by ' : 'With ') + holder : 'Pass to ' + (pass?.to ?? 'receiver');
    el('ball-call').textContent = summary;
    el('when').textContent = 'Tick ' + s.tick;
    canvas.setAttribute('aria-label', (modern ? 'New art' : 'Current art') + ', ' + summary + ', tick ' + s.tick);
  }
}
