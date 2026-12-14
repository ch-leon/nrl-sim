import type { Game, Plan } from '../domain/game';
import { ledger, receipt, roster } from '../domain/game';
import { button, coin, crest, esc, header, icon, names, sign, type Prefs } from './controls';
import { picture, portrait } from './art';
import { report } from './report';

const plans: Record<Plan, string> = { early: 'Early show', even: 'Even', late: 'Late show' };
const summaries: Record<Plan, string> = {
  early: 'Spend more magic on the first ride and less on the last.',
  even: 'Trust your champion to keep an even pace.',
  late: 'Start gently and keep extra magic for the final pass.',
};
export const characters = {
  torra: {
    title: 'Dame Torra Flint',
    trait: 'Comet',
    role: 'Dwarf champion',
    description:
      'Torra’s blazing Comet is at its best on the first pass. She wants to teach a squire who will one day beat her record.',
  },
  cael: {
    title: 'Sir Cael Reed',
    trait: 'Bloom',
    role: 'Elf champion',
    description:
      'Cael can coax blossom from cobblestones. His magic peaks on the second pass. Today he faces his old house, Silverwind.',
  },
  pip: {
    title: 'Pip',
    trait: 'Squire',
    role: 'Goblin squire',
    description:
      'Pip can recognise every house by its tents. A lesson from either champion could earn our squire a first invitation.',
  },
  iri: {
    title: 'Iri Vale',
    trait: 'Moonveil',
    role: 'Silverwind champion',
    description:
      'This silver-haired elf took Cael’s old place at Silverwind. Iri’s magic leaves a trail of violet petals.',
  },
};
function sky(kind = 'yard') {
  return `<div aria-hidden="true" class="scene">${portrait(kind, 'scenery')}</div>`;
}
function individual(id: keyof typeof characters) {
  const art = portrait(id === 'torra' ? 'star-ride' : id);
  const profile = characters[id];
  const description = art
    ? art + '<span>' + (id === 'torra' ? 'Torra & Bramble' : names[id]) + '</span>'
    : `<span><b>${names[id]}</b><small>${profile.role}</small><em>${id === 'pip' ? 'First season' : profile.trait}</em></span>`;
  return button(
    'bio:' + id,
    description,
    'housemate ' + id,
    `aria-label="Meet ${profile.title}${id === 'torra' ? ' and Bramble' : ''}"`,
  );
}
function gate(g: Game, p: Prefs) {
  return `${sky()}${header(g, p, '')}<div class="gate-body${picture('yard') ? '' : ' register'}">
    <div class="mast appear"><h1>Knights’ Tourney</h1><p>Brackenford Fair</p></div>
    <div class="party">${individual('torra')}${individual('pip')}${individual('cael')}</div>
    ${picture('yard') ? '' : '<p class="stall">One mare in the stable · Bramble</p>'}
    ${button('next', icon('mail') + 'Open invitation', 'primary start')}
  </div>`;
}
function option(id: string, title: string, brief: string, selected: boolean) {
  return button(
    'errand:' + id,
    `<span class="choice-mark">${selected ? icon('check') : ''}</span>
   <span><span class="opt-title">${title}</span><span class="fine">${brief}</span></span>`,
    'answer',
    `aria-pressed="${selected}"`,
  );
}
function courier(g: Game, p: Prefs) {
  const deliver = g.errand === 'deliver';
  return `${sky()}${header(g, p, 'Brackenford Fair', true)}
    <div class="spread">
      <aside class="story-figure">${portrait('pip')}<div class="speech"><b>Pip</b>“Whatever you do, don’t open it indoors.”</div></aside>
      <section class="paper appear">
        <div class="eyebrow">A request from the Crown</div>
        <h1>A jar of spring</h1>
        <p>The Crown bottled the first day of spring. Will you send a knight on Bramble, your only mare, to thaw the orchard?</p>
        <div class="answer-list" role="group" aria-label="Answer the courier">
        ${option('deliver', 'Deliver spring  ·  +5 gold', 'Enter the joust on Pudding, the loan pony. Earn a place in the Blossom Run.', deliver)}
        ${option('stay', 'Stay at the fair', 'Ride Bramble for better odds. Your spare knight teaches Pip for the Squires’ Cup.', !deliver)}
        </div>
        <div class="actions">${button('next', 'Choose champion' + icon('go'))}</div>
      </section>
    </div>`;
}
function entry(g: Game, p: Prefs) {
  const { spare, mount, lesson } = roster(g);
  const pair = (['torra', 'cael'] as const)
    .map((id) => {
      const profile = characters[id];
      return button(
        'pick:' + id,
        portrait(id) +
          `<span class="rider-text"><b>${names[id]}</b><small>${profile.trait} · ${id === 'torra' ? 'Strong start' : 'Strong middle'}</small></span><span class="choice-mark">${g.hero === id ? icon('check') : ''}</span>`,
        'rider',
        `aria-pressed="${g.hero === id}"`,
      );
    })
    .join('');
  return `${sky()}${header(g, p, 'The Star Joust', true)}
    <div class="spread"><section class="paper entry appear">
      <div class="eyebrow">House ${esc(g.name)} &nbsp; / &nbsp; One place at the rail</div>
      <h1>Who will ride?</h1>
      <div class="pair" role="group" aria-label="Champion">${pair}</div>
      <p class="assignment" aria-live="polite"><strong>${names[g.hero]} rides ${mount}.</strong> ${names[spare]}${lesson ? ' teaches Pip ' + lesson + '.' : ' takes Bramble to the orchard.'}</p>
      <div class="plan-options" role="group" aria-label="Standing plan">
        ${(Object.keys(plans) as Plan[]).map((id) => button('plan:' + id, plans[id], 'plan', `aria-pressed="${g.plan === id}"`)).join('')}
      </div>
      <p class="tip" aria-live="polite">${summaries[g.plan]}</p>
      <div class="entry-price"><p>${coin}<b> 8 gold</b> · 4 entry + 4 stable</p>${button('next', 'Enter joust' + icon('go'))}</div>
    </section></div>`;
}

export function passMarks(g: Game) {
  const labels = [0, 1, 2].map(
    (i) =>
      (i ? 'pass ' : 'Pass ') + (i + 1) + ' ' + (i >= g.wins.length ? 'to come' : g.wins[i] ? 'won' : 'lost'),
  );
  return `<span class="marks" role="img" aria-label="${labels.join(', ')}">${[0, 1, 2]
    .map((i) => {
      const known = i < g.wins.length;
      return `<span class="mark ${known ? (g.wins[i] ? 'ours' : 'theirs') : ''}" aria-hidden="true">${known ? crest(!g.wins[i]) : i + 1}</span>`;
    })
    .join('')}</span>`;
}

function result(g: Game, p: Prefs) {
  const { stars } = ledger(g),
    won = stars >= 2;
  const hero = names[g.hero];
  const line = report(g);
  return `${sky('lists')}${header(g, p, 'Brackenford Fair')}
    <div class="spread"><section class="paper finale appear">
      <div class="eyebrow">The Star Joust · Final</div>
      <h1>${won ? hero + ' wins the cup!' : 'Silverwind wins'}</h1>
      <div class="score"><span>${portrait(g.hero)}<b>${hero}</b></span><div><strong>${stars} – ${3 - stars}</strong>${passMarks(g)}</div><span>${portrait('iri')}<b>Iri</b></span></div>
      <p>${line}${p.comparison ? '<br><strong>' + p.comparison + '</strong>' : ''}</p>
      <div class="actions">${button('replay', icon('again') + 'Replay', 'secondary')}${button('next', 'Return home' + icon('go'))}</div>
      ${button('rematch', 'Try a different call in practice', 'plain rematch')}
    </section></div>`;
}
function winter(g: Game, p: Prefs) {
  const { ledger: l, spare, lesson } = receipt(g);
  const row = (s: string, n: number, mark = true) => `<div><dt>${s}</dt><dd>${mark ? sign(n) : n}</dd></div>`;
  return `${sky()}${header(g, p, 'Winter at home')}
    <div class="spread"><aside class="story-figure">${portrait(spare)}<div class="speech"><b>${names[spare]}</b>${lesson ? '“Pip can do it. Our stable roof will need some work.”' : '“We got there in time. Bramble ate the evidence.”'}</div></aside>
     <section class="paper winter appear">
       <div class="eyebrow">Year one · Brackenford</div><h1>The winter ledger</h1>
       <p>${names[spare]}${lesson ? ' taught Pip ' + lesson + '. Look at that little glow.' : ' delivered spring. The orchard is in flower.'} Everyone is home.</p>
       <dl>${row('Opening purse', 12, false)}${row('Entry & stable', -l.entry - l.stable)}${row('Courier’s payment', l.delivery)}
       ${row(l.stars + ' ' + (l.stars === 1 ? 'star' : 'stars') + ' × 3 gold', l.prize)}${row('Cup bonus', l.bonus)}${row(coin + ' Closing purse', l.balance, false)}</dl>
       <div class="actions">${button('next', 'Next spring' + icon('go'))}</div>
     </section></div>`;
}
function spring(g: Game, p: Prefs) {
  const { spare, lesson, invitation } = receipt(g);
  return `${sky()}${header(g, p, 'Spring · Year two')}
  <div class="spread">
    <aside class="story-figure">${portrait(lesson ? 'pip' : spare)}<div class="speech"><b>${lesson ? 'Pip' : names[spare]}</b>${lesson ? '“Read that bit again. The bit with my name.”' : '“There’s a letter tied to our apple tree.”'}</div></aside>
    <section class="paper spring appear">
      <div class="eyebrow">An invitation for ${lesson ? 'Pip' : names[spare]}</div>
      <h1>The ${invitation}</h1>
      <p>${
        lesson
          ? 'Pip practises ' +
            names[spare] +
            '’s ' +
            lesson +
            ' in the yard. The letter bears our squire’s own name.'
          : 'An apple sapling grows by the gate. The orchard keepers invite ' +
            names[spare] +
            ' to race at Reedwater.'
      }</p>
      <blockquote>${lesson ? '“Will they say my whole name? I’d better get one.”' : '“We saved the first apple for Bramble.”'}</blockquote>
      <p class="trial-note"><b>First fair complete.</b> Practice keeps your house safe.</p>
      <div class="actions">${button('history', icon('book') + 'Ledger', 'secondary')}${button('branch', 'Try another path' + icon('go'))}</div>
      ${p.practice ? '' : button('fresh', 'Start a new house', 'plain')}
    </section>
  </div>`;
}
const pages = { gate, courier, entry, result, winter, spring };
export function houseView(g: Game, p: Prefs) {
  if (g.stage === 'live') throw new Error('The rail has a dedicated live view');
  return `<div class="screen ${g.stage}-page">${pages[g.stage](g, p)}</div>`;
}
