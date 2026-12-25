// The short Roguelite run's screens (Developer settings, rough): one full sheet over the
// grounds with the road, the cards, the stop and the end. The rules are in rules.ts. The match
// is the game's own scene: this sheet hides for it and comes back when it has gone.
import { getState, loadState, setState, type GameState } from '../../core/state';
import { captureSlot, save, writeSlot } from '../../core/save';
import { bus } from '../../core/events';
import { browserStorage, inCareerNamespace } from '../../core/storage/local';
import { SHORT_RUN_KEY } from '../../core/storageKeys';
import type { CardFaceView } from '../../systems/cardWeek';
import { prepareLeagueCareer, type LeagueCareerOptions } from '../../systems/leagueCareerSetup';
import { ensureCardStyles } from '../../ui/cardWeek';
import { cardTargetRows, cardWeekFaceView } from '../../ui/cardWeekPresentation';
import { cardFace, type CardFact, type CardView } from '../../ui/cards';
import { button, closeModal, closeScreen, el, getRoot, openModal } from '../../ui/dom';
import { openLineupScreen } from '../../ui/screens/lineup';
import { MATCH_ACTIVE_CLASS } from '../../ui/updatePrompt';
import { withCareerSwitch } from '../coordinateSwitch';
import { returnToNormalCareer } from '../devCareer';
import {
  chooseStop, dealDecree, finishRunMatch, isGrandFinal, isLegFinal, keepsLeft, leaveCards, legOf, newRun, opponentOf, runKickoff, runOffer,
  RUN_MATCHES, SHORT_RUN, sheetRating, startersTired, takeRunCard, type RunKickoff, type RunState, type RunStep, type Stop,
} from './rules';
import './screen.css';

export const RUN_CLUB = 'Short Run XIII';

/** The throwaway career a run is played on: an ordinary Local Roguelite club. */
export const shortRunCareer = (seed: number): LeagueCareerOptions => ({ clubName: RUN_CLUB, coachName: 'Coach', seed, roguelite: true });

const store = () => inCareerNamespace(browserStorage());

function readRun(): RunState | null {
  try {
    const run = JSON.parse(store()?.getItem(SHORT_RUN_KEY) ?? 'null') as RunState | null;
    return run?.version === 1 && Array.isArray(run.opponents) && run.opponents.length === RUN_MATCHES ? run : null;
  } catch { return null; }
}

function writeRun(run: RunState): boolean {
  try { store()?.setItem(SHORT_RUN_KEY, JSON.stringify(run)); return true; } catch { return false; }
}

const score = (r: { us: number; them: number }): string => `${r.us}–${r.them}`;
const kindOf = (r: { us: number; them: number }): 'win' | 'loss' | 'draw' => r.us > r.them ? 'win' : r.us < r.them ? 'loss' : 'draw';

/** Money is off in a run, so nothing on a card may quote any. */
function runCardView(face: CardFaceView): CardView {
  const { price: _price, promise, ...view } = cardWeekFaceView(face);
  const priced = (fact: CardFact): boolean => (typeof fact === 'string' ? fact : 'text' in fact ? fact.text : '').includes('$');
  return {
    ...view,
    ...(view.facts ? { facts: view.facts.filter(row => !row.some(priced)) } : {}),
    ...(face.kind === 'staff' ? { effect: 'On your side for the run.' } : {}),
    ...(face.kind === 'dilemma' ? { effect: 'A much better player.' } : {}),
    ...(promise ? { promise: promise === 'Rest of season' ? 'Rest of run' : promise } : {}),
  };
}

/** Resolves once the run is on screen. */
export async function startShortRun(): Promise<void> {
  ensureCardStyles();
  // Set before anything draws: from the saved run, or by the first commit.
  let run!: RunState;
  let playing: RunKickoff | null = null;
  let selected: number | undefined;
  let choosing = false;
  let stopPick: Stop | undefined;
  let news = '';
  let problem = '';

  const root = el('section', { class: 'nrl-run', attrs: { 'data-short-run': '', 'aria-labelledby': 'nrl-run-title' } });
  getRoot().append(root);

  const commit = (step: RunStep): void => {
    run = step.run;
    news = step.news ?? '';
    problem = '';
    selected = undefined;
    choosing = false;
    stopPick = undefined;
    setState(step.state);
    save(getState());
    if (!writeRun(run)) problem = 'This browser is not saving the run. It will be lost on a reload.';
  };

  const begin = async (): Promise<void> => {
    const seed = Date.now() >>> 0;
    const step = newRun(await prepareLeagueCareer(shortRunCareer(seed)), seed, run?.record);
    if (!writeSlot(1, step.state, captureSlot(1).raw)) throw new Error('The run could not be saved.');
    loadState(step.state);
    commit(step);
  };

  const kickOff = (): void => {
    // The match takes a moment to come up. A second tap would start its loading over.
    if (playing) return;
    const match = runKickoff(getState(), run);
    if (typeof match === 'string') { problem = match; render(); return; }
    playing = match;
    const { live } = match;
    run = { ...run, match: { seed: live.seed, tick: live.resumeAt ?? 0, calls: live.calls ?? [], ...run.match } };
    writeRun(run);
    live.onProgress = (calls, tick, plans, controls = [], playbackSpeed = live.playbackSpeed) => {
      run = { ...run, match: {
        seed: live.seed, tick, calls: [...calls], plans: [...plans], ...(live.scuffles ? { scuffles: live.scuffles } : {}),
        ...(controls.length ? { controls: [...controls] } : {}), ...(playbackSpeed !== undefined ? { playbackSpeed } : {}),
      } };
      return writeRun(run);
    };
    bus.emit('match:started', { fixture: match.fixture, home: match.home, away: match.away, live });
  };

  bus.on('match:finished', ({ fixture, result }) => {
    if (!playing || fixture !== playing.fixture) return;
    const match = playing;
    playing = null;
    commit(finishRunMatch(getState(), run, match, result));
    // The game's own full-time card and report.
    bus.emit('match:committed', { fixture, result });
  });

  // The sheet gives way to the match and comes back once its scene has gone (full time, or Save & exit).
  const body = document.body;
  const sync = (): void => {
    const matchOn = body.classList.contains(MATCH_ACTIVE_CLASS);
    if (matchOn !== root.hidden) {
      root.hidden = matchOn;
      if (!matchOn) { playing = null; render(); }
    }
    body.classList.toggle('nrl-run-on', !matchOn);
  };
  new MutationObserver(sync).observe(body, { attributes: true, attributeFilter: ['class'] });

  // ── Drawing ──────────────────────────────────────────────────────────────

  const lives = (): HTMLElement => el('div', { class: 'nrl-run-lives', attrs: { 'data-run-lives': String(run.lives) } },
    ...Array.from({ length: SHORT_RUN.lives }, (_, i) => el('i', { attrs: { 'aria-hidden': 'true', ...(i < run.lives ? { 'data-on': '' } : {}) } })),
    el('span', { text: `${run.lives} ${run.lives === 1 ? 'life' : 'lives'}` }));

  const leave = (): void => {
    const why = el('p', { attrs: { role: 'status' } });
    const go = button('Leave the run', async () => {
      go.disabled = true;
      const res = await withCareerSwitch(() => returnToNormalCareer(), () => go.isConnected);
      if (!res.ok && go.isConnected) { why.textContent = res.why; go.disabled = false; }
    }, { class: 'nrl-btn-primary' });
    go.setAttribute('data-run-leave', '');
    openModal(el('div', {}, el('h2', { text: 'Leave the run?' }),
      el('p', { text: 'This run and your best score here are thrown away. Your own careers come back just as you left them.' }), why,
      el('div', { class: 'nrl-run-foot' }, button('Keep playing', closeModal), go)));
  };

  const team = (): HTMLButtonElement => button('Team', () => openLineupScreen(), { class: 'nrl-btn-outline' });

  const page = (title: string, sub: string, content: HTMLElement, foot: (Node | string)[], tools: HTMLElement[] = []): void => {
    const heading = el('h2', { text: title, attrs: { id: 'nrl-run-title', tabindex: '-1' } });
    root.replaceChildren(
      el('header', { class: 'nrl-run-head' }, el('div', { class: 'nrl-run-titles' }, heading, el('p', { class: 'nrl-run-sub', text: sub })), lives(), ...tools),
      el('div', { class: 'nrl-run-body' }, content),
      el('footer', { class: 'nrl-run-foot' }, ...foot));
    root.setAttribute('data-run-phase', run.phase);
    heading.focus({ preventScroll: true });
  };
  const line = (fallback: string): HTMLElement => problem
    ? el('p', { class: 'nrl-run-problem', text: problem, attrs: { role: 'alert' } })
    : el('p', { ...(news ? { class: 'nrl-run-news' } : {}), text: news || fallback, attrs: { role: 'status' } });

  const primary = (label: string, act: () => void, name: string): HTMLButtonElement => {
    const go = button(label, act, { class: 'nrl-btn-primary' });
    go.setAttribute('data-run-go', name);
    return go;
  };

  const act = (step: RunStep | string): void => {
    if (typeof step === 'string') { problem = step; choosing = false; } else commit(step);
    render();
  };

  const drawRoad = (state: GameState): void => {
    const next = runKickoff(state, run);
    const rival = opponentOf(state, run);
    const mine = typeof next === 'string' ? 0 : sheetRating(next.fixture.homeId === state.clubId ? next.home : next.away);
    const legs = SHORT_RUN.legs.map((name, leg) => el('section', { class: 'nrl-run-leg', attrs: leg === legOf(run.stop) ? { 'data-now': '' } : {} },
      el('h3', { text: name }),
      el('ol', {}, ...Array.from({ length: SHORT_RUN.matchesPerLeg }, (_, i) => {
        const stop = leg * SHORT_RUN.matchesPerLeg + i;
        const club = opponentOf(state, run, stop);
        const played = run.results.filter(r => r.stop === stop).pop();
        const badge = el('span', { class: 'nrl-run-badge', text: club.name.slice(0, 3).toUpperCase(), attrs: { 'aria-hidden': 'true' } });
        badge.style.cssText = `background:${club.colors[0]};border-color:${club.colors[1]};color:#fff;text-shadow:0 1px 2px #000,0 0 2px #000`;
        return el('li', { attrs: { ...(stop === run.stop ? { 'data-now': '' } : {}), ...(stop < run.stop ? { 'data-done': '' } : {}) } },
          badge, el('span', { text: club.name }),
          played ? el('b', { text: `${kindOf(played) === 'win' ? 'Won' : kindOf(played) === 'loss' ? 'Lost' : 'Drew'} ${score(played)}`, attrs: { 'data-kind': kindOf(played) } })
            : isGrandFinal(stop) ? el('b', { text: 'Grand final' }) : isLegFinal(stop) ? el('b', { text: 'Leg final' }) : el('span', {}));
      }))));
    const prize = isGrandFinal(run.stop) ? 'Win this and you win the run.' : isLegFinal(run.stop) ? 'Leg final. Win it and pick a Decree.' : '';
    page('The road', `Match ${run.stop + 1} of ${RUN_MATCHES}. ${prize || 'Lose one and it costs a life.'}`,
      el('div', { class: 'nrl-run-legs' }, ...legs),
      [problem || news ? line('') : el('p', {}, el('b', { text: `Next: ${rival.name}` }), el('br'),
        `Strength: you ${Math.round(mine)}, them ${SHORT_RUN.opponents[run.stop]}. Your starters are ${startersTired(state)} tired out of 100.`),
      primary(run.match ? 'Back to the match ▸' : 'Kick off ▸', kickOff, 'kickoff')],
      [team(), button('Leave', leave, { class: 'nrl-btn-outline' })]);
  };

  const drawCards = (state: GameState): void => {
    const faces = runOffer(state);
    const left = keepsLeft(state, run);
    const face = faces.find(f => f.index === selected);
    const title = { opening: 'Open five cards', cards: 'Card night', trial: 'Trial day', decree: 'Pick a Decree' }[run.phase as string] ?? '';
    const sub = run.phase === 'opening' ? `All five are yours. ${left} to go.`
      : run.phase === 'decree' ? `You won the leg. It lasts the rest of the run${state.cardWeek!.decree ? ' and takes over from the one you have' : ''}.`
        : run.phase === 'trial' ? 'Sign one of them. No fee.' : `Keep ${left} ${left === 1 ? 'card' : 'cards'}. They work straight away.`;
    const pairs = face?.drillPairs?.map(pair => ({ key: pair.key, name: pair.players.map(p => p.name).join(' and '), label: face.effect }));
    const targets = face?.targets ? cardTargetRows(state, face).map(row => ({ key: row.playerId, name: row.name, label: `${row.position} · ${row.label}${row.starter ? ' · starter' : ''}` })) : pairs;
    if (face && choosing && targets) {
      page(face.title, 'Who gets it?', el('div', { class: 'nrl-run-targets' }, ...targets.map(target => {
        const row = button('', () => act(takeRunCard(getState(), run, face.index, target.key)), { class: 'nrl-run-target' });
        row.classList.remove('nrl-btn');
        row.append(el('b', { text: target.name }), el('span', { text: target.label }));
        row.setAttribute('data-run-target', target.key);
        return row;
      })), [line('Tap a player.'), button('Back', () => { choosing = false; render(); }, { class: 'nrl-btn-outline' })]);
      return;
    }
    const cards = el('div', { class: 'nrl-run-cards' }, ...faces.map(f => {
      const card = cardFace(runCardView(f), { selected: f.index === selected, onSelect: () => { selected = f.index; problem = ''; news = ''; render(); } });
      card.setAttribute('data-run-card', String(f.index));
      return card;
    }));
    const foot: HTMLElement[] = [face
      ? el('p', face.refusal ? { class: 'nrl-run-problem' } : {}, el('b', { text: face.player?.name ?? face.title }), face.refusal ? `. ${face.refusal}` : '')
      : line('Tap a card to choose it.')];
    foot.push(button(run.phase === 'opening' || (run.phase === 'cards' && left < SHORT_RUN.cardNight.keep) ? 'Leave the rest' : 'Take none', () => act(leaveCards(getState(), run)), { class: 'nrl-btn-outline' }));
    const go = primary(targets ? 'Choose a player ▸' : run.phase === 'trial' || face?.kind === 'player' ? 'Sign him ▸' : 'Use it ▸', () => {
      if (!face) return;
      if (targets) { choosing = true; render(); } else act(takeRunCard(getState(), run, face.index));
    }, 'card');
    go.disabled = !face || !!face.refusal;
    foot.push(go);
    const scroll = root.querySelector('.nrl-run-body')?.scrollLeft ?? 0;
    page(title, sub, cards, foot);
    root.querySelector('.nrl-run-body')!.scrollLeft = scroll;
  };

  const drawStop = (state: GameState): void => {
    const last = run.results[run.results.length - 1]!;
    const beaten = opponentOf(state, run, last.stop).name;
    const how = kindOf(last);
    const tired = startersTired(state);
    const option = (id: Stop, name: string, text: string, extra?: HTMLElement): HTMLElement => {
      const b = el('button', { class: 'nrl-run-stop', attrs: { type: 'button', 'data-run-stop': id, 'aria-pressed': String(stopPick === id) },
        onClick: () => { stopPick = id; render(); } }, ...(extra ? [extra] : []), el('b', { text: name }), el('span', { text }));
      return b;
    };
    const meter = el('div', { class: 'nrl-run-meter', attrs: { 'aria-hidden': 'true' } }, el('i'));
    (meter.firstChild as HTMLElement).style.width = `${tired}%`;
    const names: Record<Stop, string> = { cards: 'Card night ▸', trial: 'Trial day ▸', ice: 'Ice baths ▸' };
    const go = primary(stopPick ? names[stopPick] : 'Pick a stop', () => { if (stopPick) act(chooseStop(getState(), run, stopPick)); }, 'stop');
    go.disabled = !stopPick;
    page(`${how === 'win' ? 'Beat' : how === 'loss' ? 'Lost to' : 'Drew with'} ${beaten} ${score(last)}`,
      how === 'loss' && isGrandFinal(run.stop) && last.stop === run.stop ? 'You get another crack at the grand final. One stop first.' : 'One stop before the next match. Pick it.',
      el('div', { class: 'nrl-run-stops' },
        option('cards', 'Card night', `See ${SHORT_RUN.cardNight.show} cards. Keep ${SHORT_RUN.cardNight.keep}.`),
        option('trial', 'Trial day', 'Three good players turn up. Sign one, no fee.'),
        option('ice', 'Ice baths', `Your starters are ${tired} tired. Everyone gets ${SHORT_RUN.iceBaths} back.`, meter)),
      [line(`Next: ${opponentOf(state, run).name}`), go], [team()]);
  };

  const drawOver = (state: GameState): void => {
    const wins = run.results.filter(r => r.us > r.them).length;
    const last = run.results[run.results.length - 1]!;
    const { record } = run;
    const again = primary('Go again ▸', () => {
      again.disabled = true;
      again.textContent = 'Finding a new side…';
      setTimeout(() => void begin().catch((err: unknown) => {
        console.error('nrl-sim: short run', err);
        problem = 'The new run could not start. Reload and try again.';
      }).finally(render), 30);
    }, 'again');
    page(run.won ? 'You won the lot' : isGrandFinal(run.stop) ? 'So close, coach' : 'Run over', `${wins} ${wins === 1 ? 'win' : 'wins'} from ${run.results.length} matches.`,
      el('div', { class: 'nrl-run-over' },
        el('div', { class: 'nrl-run-panel' }, el('h3', { text: run.won ? 'The final' : 'What beat you' }),
          el('p', { text: `${opponentOf(state, run, last.stop).name}, match ${last.stop + 1} of ${RUN_MATCHES}: ${run.won ? 'won' : 'lost'} ${score(last)}.` }),
          el('p', { text: `Your starters finished ${startersTired(state)} tired out of 100.` })),
        el('div', { class: 'nrl-run-panel' }, el('h3', { text: 'Your runs' }),
          el('p', { text: `Runs played: ${record.runs}` }), el('p', { text: `Most wins in a run: ${record.best}` }), el('p', { text: `Runs won: ${record.titles}` }))),
      [line('Nothing carries over yet. That comes later if this is fun.'), button('Leave', leave, { class: 'nrl-btn-outline' }), again]);
  };

  const render = (): void => {
    if (root.hidden) return;
    if (run.phase === 'decree') {
      const dealt = dealDecree(getState(), run);
      if (dealt.state !== getState()) commit(dealt);
    }
    const state = getState();
    if (run.phase === 'road') drawRoad(state);
    else if (run.phase === 'stop') drawStop(state);
    else if (run.phase === 'over') drawOver(state);
    else drawCards(state);
  };

  // A line-up changed on the Team screen shows on the road when it closes.
  bus.on('state:changed', () => { if (run?.phase === 'road' && !root.hidden && !playing) queueMicrotask(render); });

  const saved = readRun();
  closeScreen();
  body.classList.add('nrl-run-on');
  if (saved) run = saved;
  else {
    const { phase, scheduleSeed } = getState().competitions!.leagueCareer!;
    // The run's own record is gone but its career is not: start again on a fresh one.
    if (phase !== 'initial-choice') await begin();
    else commit(newRun(getState(), scheduleSeed));
  }
  render();
}
