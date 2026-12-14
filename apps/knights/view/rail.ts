import { CLOSE, END, HITS, OPEN, ledger, roster, type Game } from '../domain/game';
import { button, crest, esc, glyph, icon, names, utilities, type Prefs } from './controls';
import { picture, portrait } from './art';
import { passMarks } from './house';

type Cue = { pass: number; delta: number; onTurn: boolean };

export function cueAt(time: number): Cue {
  const pass = time < OPEN ? 0 : time < 25000 ? 1 : 2;
  return { pass, delta: time - HITS[pass], onTurn: time >= OPEN && time < CLOSE };
}

function line(g: Game, cue: Cue, replay: boolean) {
  const rider = names[g.hero],
    mount = roster(g).mount,
    { delta, pass, onTurn } = cue;
  if (onTurn) {
    if (g.call === 'shine') return `${rider} signals back. More magic now, less for the last ride.`;
    if (g.call === 'save') return `${rider} nods. A quiet second pass, then a brighter finish.`;
    if (replay) return 'The riders turn for the second pass.';
    return 'Optional call. Boost one pass at the cost of the other.';
  }
  if (delta >= 0) {
    if (pass === 2 && delta > 2700)
      return ledger(g).stars >= 2
        ? `The cup belongs to House ${g.name}!`
        : 'The cup goes to House Silverwind!';
    const first = ['A burst of light!', 'The crowd rises!', 'One last flash!'][pass];
    return g.wins[pass]
      ? `${first} ${rider} wins the ${['first', 'second', 'last'][pass]} star.`
      : `${first} Iri wins the ${['first', 'second', 'last'][pass]} star.`;
  }
  if (pass === 0)
    return delta < -2700
      ? `${rider} on ${mount} against Iri on Mist. Two stars win the cup.`
      : g.hero === 'torra'
        ? 'Torra’s Comet lights up the rail.'
        : 'Cael stirs a swirl of blossom.';
  if (pass === 1)
    return g.call === 'shine'
      ? `${rider} pours magic into this ride!`
      : g.call === 'save'
        ? `${rider} keeps some magic in reserve.`
        : g.hero === 'cael'
          ? 'Bloom opens. This is Cael’s best ride.'
          : 'Torra holds her line. Iri draws level.';
  if (delta < -4600) {
    if (g.call === 'shine') return rider + ' spent early. There’s less magic left for this ride.';
    if (g.call === 'save') return rider + ' has extra magic for the finish.';
    if (g.plan === 'late') return 'Here comes the magic you kept for the finish.';
    if (g.plan === 'early') return 'An early show means less magic for the last pass.';
  }
  return g.wins[0] !== g.wins[1]
    ? 'One star each. This pass decides the cup!'
    : 'The cup is settled. One more star is worth three gold.';
}

function rider(g: Game, other: boolean) {
  const id = other ? 'iri-mist' : g.hero + '-' + roster(g).mount.toLowerCase();
  const art = picture(id);
  const name = other ? 'Iri' : names[g.hero];
  return `<div aria-hidden="true" class="runner ${other ? 'away' : 'home'}${art ? '' : ' marker'}">
    <span class="runner-label">${crest(other)} <span>${name}${art ? '' : '<small>' + (other ? 'Mist' : roster(g).mount) + '</small>'}</span></span>
    ${art ? '<span class="frames"><img alt="" src="' + art + '"></span>' : ''}
  </div>`;
}

function desk(g: Game, p: Prefs, replay: boolean) {
  return `<header class="hud">
    <div class="side">${crest()}<span><b>${names[g.hero]}</b><small>${esc(g.name)}</small></span></div>
    <div class="counter"><strong id="score"></strong><div id="stars"></div></div>
    <div class="side rival"><span><b>Iri</b><small>Silverwind</small></span>${crest(true)}</div>
    <div class="offset"></div>
    ${replay ? '<span class="tag">Replay</span>' : p.practice ? button('leave', 'Exit practice', 'practice') : p.transient ? '<span class="tag">Unsaved</span>' : ''}
    ${utilities(p)}
  </header>`;
}

function railMarkup(g: Game, p: Prefs, replay: boolean) {
  const plan = { early: 'Early show', even: 'Even', late: 'Late show' }[g.plan];
  return `<div class="screen rail-page">
    ${desk(g, p, replay)}
    <div class="field${picture('lists') ? '' : ' lanes'}" aria-label="Star Joust">
      ${portrait('lists', 'field-bg')}
      <span id="pass"></span>
      ${rider(g, true)}${rider(g, false)}
      <div id="flare" aria-hidden="true"></div>
      <div id="paused" hidden>Paused</div>
    </div>
    <div class="pace" aria-hidden="true"><div></div></div>
    <section class="console">
      <div class="call-track">
        <div class="comment"><span id="say"></span></div>
        <div id="turn" hidden>
           <div class="turn-line"><span id="turn-time"></span></div>
           ${button('shine', 'Shine now<small>Boost pass 2</small>', 'primary', 'aria-keyshortcuts="1"')}${button('save', 'Save magic<small>Boost pass 3</small>', 'secondary', 'aria-keyshortcuts="2"')}
        </div>
        <div id="standing">${crest()} <span>${plan} plan</span></div>
      </div>
      <nav class="navgroup" aria-label="Playback controls">
       ${glyph('pause', 'Pause', 'pause')}
       ${button('speed', '1×', 'key speed', 'aria-label="Playback speed"')}
       ${button('skip', icon('skip') + (replay ? 'End replay' : 'Sim rest'), 'key skip')}
      </nav>
    </section>
  </div>`;
}

function position(el: HTMLElement, cue: Cue, now: number, rival: boolean, calm: boolean) {
  const { delta, pass } = cue;
  const goesRight = (pass % 2 === 0) !== rival;
  const from = goesRight ? 17 : 83,
    to = 100 - from;
  // The crossing is centred on the actual scoring instant. Trot, gallop,
  // cross, ease out, then turn to face the next pass at the same end.
  const t = Math.min(1, Math.max(0, (delta + 3200) / 6400));
  const pct = calm ? (rival ? 78 : 22) : from + (to - from) * t * t * (3 - 2 * t);
  el.style.setProperty('--pos', pct.toFixed(2) + '%');
  el.classList.toggle('approaching', !calm && delta >= -1600 && delta < 0);
  const sheet = el.querySelector<HTMLElement>('.frames');
  const img = sheet?.querySelector<HTMLImageElement>('img');
  if (img && sheet) {
    sheet.style.transform = (calm ? !rival : goesRight) ? 'none' : 'scaleX(-1)';
    const frame = calm || t === 0 || t === 1 ? 0 : (Math.floor(now / 125) + (rival ? 2 : 0)) % 4;
    img.style.transform = `translate(${frame % 2 === 0 ? 0 : -50}%,${frame >= 2 ? -50 : 0}%)`;
  }
}

export class Rail {
  private el: HTMLElement;
  private lastScore = -1;
  private message = '';
  constructor(
    el: HTMLElement,
    g: Game,
    p: Prefs,
    private replay: boolean,
  ) {
    this.el = el;
    this.el.innerHTML = railMarkup(g, p, this.replay);
  }
  private node(sel: string) {
    return this.el.querySelector<HTMLElement>(sel)!;
  }

  update(g: Game, p: Prefs, paused: boolean, speed: number, announce: (s: string) => void) {
    const t = g.elapsed,
      cue = cueAt(t),
      count = g.wins.length;
    const { delta, pass, onTurn } = cue;
    const canCall = onTurn && !this.replay && !g.call;
    this.node('#turn').hidden = !canCall;
    this.node('#standing').hidden = canCall;
    if (canCall) {
      this.node('#turn-time').style.transform = 'scaleX(' + (CLOSE - t) / (CLOSE - OPEN) + ')';
    } else if (g.call) {
      const tag = this.node('#standing span:last-child');
      const label = g.call === 'shine' ? 'Shine now' : 'Save magic';
      if (tag.textContent !== label) tag.textContent = label;
    }
    this.node('.pace div').style.transform = 'scaleX(' + t / END + ')';
    const score = this.node('#score');
    if (this.lastScore !== count) {
      const stars = ledger(g).stars;
      score.textContent = stars + ' – ' + (count - stars);
      this.node('#stars').innerHTML = passMarks(g);
      this.lastScore = count;
    }
    const stage = onTurn ? 'At the turn' : `Pass ${pass + 1} of 3`;
    if (this.node('#pass').textContent !== stage) this.node('#pass').textContent = stage;
    const comment = line(g, cue, this.replay);
    if (this.message !== comment) {
      this.node('#say').textContent = comment;
      announce(comment);
      this.message = comment;
    }
    position(this.node('.home'), cue, t, false, p.calm);
    position(this.node('.away'), cue, t, true, p.calm);
    const flare = this.node('#flare');
    const show = delta >= 0 && delta < 2450;
    flare.hidden = !show;
    this.node('#pass').hidden = show;
    if (show) {
      if (flare.dataset.pass !== String(pass)) {
        flare.dataset.pass = String(pass);
        const won = g.wins[pass];
        flare.className = won ? 'win' : 'lose';
        flare.innerHTML = `<span>★</span> ${won ? names[g.hero] : 'Iri'} +1`;
      }
      const opacity = Math.min(1, (2450 - delta) / 350);
      flare.style.opacity = String(p.calm ? 1 : opacity);
      flare.style.transform = p.calm ? 'none' : `translateY(${Math.max(0, 8 - delta / 22)}%)`;
    }
    this.node('#paused').hidden = !paused;
    const pause = this.node('[data-do=pause]');
    if (pause.dataset.state !== String(paused)) {
      pause.dataset.state = String(paused);
      pause.innerHTML = icon(paused ? 'play' : 'pause');
      pause.setAttribute('aria-label', paused ? 'Resume' : 'Pause');
      pause.title = paused ? 'Resume' : 'Pause';
    }
    const speedButton = this.node('.speed');
    if (speedButton.textContent !== speed + '×') speedButton.textContent = speed + '×';
    return Math.abs(delta) < 3200;
  }
}
