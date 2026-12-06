import { portraitDataUrl, TRAINING_KIT } from '../art/portrait';
import { bus } from '../core/events';
import { getState, setState, type CardOffer, type GameState, type Player, type Position } from '../core/state';
import { advanceInProgress } from '../core/advance';
import { saveIfChanged } from '../core/save';
import { CARD_WEEK, cardDefById, type CardKind } from '../data/cards';
import { ROMAN, TRAITS } from '../data/traits';
import { rerollCost, rerollPick, rerollRefusal, cardHandView, cardOfferView, chooseCard, discardHeldCard, passPick, pickBlocked, playChosenCard, preferredCardOffer, unshownCardOffer, type CardFaceView } from '../systems/cardWeek';
import { POSITION_SHORT } from '../systems/lineup';
import { fmtMoney } from '../utils/money';
import { el, button, openScreen, closeScreen, activeScreen, dialogOpen } from './dom';
import { cardFace, ensureCardPartStyles, priceBadge, type CardFact, type CardOptions, type CardView } from './cards';
import { MATCH_ACTIVE_CLASS } from './screens/matchOverlay';
import { isTutorialActive } from './tutorial';

// ── View model (pure) ─────────────────────────────────────────────────────────

/** "Replaces Sam Smith (release costs $4,000)", or null when he fits as things are. */
export function replacesLine(face: { player?: { replacesName?: string; releaseCost?: number } }): string | null {
  const p = face.player;
  if (!p?.replacesName) return null;
  return p.releaseCost ? `Replaces ${p.replacesName} (release costs ${fmtMoney(p.releaseCost)})` : `Replaces ${p.replacesName}`;
}

export interface CardTargetRow { playerId: string; name: string; position: Position; label: string; starter: boolean; suited: boolean }

/** The level a target holds and would reach: "Last Line I → II", or "Last Line new → I". */
export function traitStepLabel(traitName: string, current: number, level: number): string {
  return `${traitName} ${current ? ROMAN[current as 1 | 2 | 3] : 'new'} → ${ROMAN[level as 1 | 2 | 3]}`;
}

/** Who a targeted card can go to, starters first (in the nine's order), then the rest by name, each with his step ("Playmaker I → II"). */
export function cardTargetRows(state: GameState, face: CardFaceView): CardTargetRow[] {
  const def = cardDefById(face.cardId);
  if (!def || !face.targets) return [];
  const starters = state.lineup.starters;
  const byId = new Map(state.squad.map((p) => [p.id, p]));
  const rows = face.targets.flatMap((t) => {
    const p = byId.get(t.playerId);
    if (!p) return [];
    const at = starters.indexOf(t.playerId);
    const label = 'label' in t ? t.label : def.kind === 'trait' ? traitStepLabel(TRAITS[def.trait].name, t.current, t.level) : '';
    return [{ row: { playerId: t.playerId, name: t.name, position: p.position, label, starter: 'starter' in t ? t.starter ?? at >= 0 : at >= 0, suited: 'suited' in t && t.suited }, at }];
  });
  if (def.kind !== 'booster') rows.sort((a, b) => (a.at < 0 ? 99 : a.at) - (b.at < 0 ? 99 : b.at) || a.row.name.localeCompare(b.row.name));
  return rows.map((r) => r.row);
}

export interface LastMatchRowView { playerId: string; name: string; position: string; tries: number; lineBreaks: number; tackles: number; card: boolean }
export interface LastMatchView { opponent: string; rows: LastMatchRowView[] }

/** The last match's lines, each marked when the man joined from a card or holds a card trait. Null before the first match. */
export function lastMatchView(state: GameState): LastMatchView | null {
  const cw = state.cardWeek;
  const m = cw?.lastMatch;
  if (!cw || !m) return null;
  const byId = new Map(state.squad.map((p) => [p.id, p]));
  const marked = new Set([...cw.cardPlayers, ...cw.cardTraits.map((t) => t.playerId)]);
  return {
    opponent: m.opponentName,
    rows: m.rows.map((r) => {
      const p = byId.get(r.playerId);
      return { playerId: r.playerId, name: r.name, position: p ? POSITION_SHORT[p.position] : '—', tries: r.tries, lineBreaks: r.lineBreaks, tackles: r.tackles, card: marked.has(r.playerId) };
    }),
  };
}

/** Picks waiting with one on show (the HUD chip's count); 0 on a career without the card week. */
export function cardChipCount(state: GameState): number {
  const cw = state.cardWeek;
  return cw?.offers.length ?? 0;
}

/** The pick's header line. */
export function picksWaitingText(owed: number, starter = 0): string {
  return `${owed} ${owed === 1 ? 'pick' : 'picks'} waiting${starter ? ` (${starter} starter)` : ''}`;
}

/** One extra line on a face, with its look: plain, a number that helps, a cost, or a note. The words carry the meaning; the colour only repeats it. */
export interface FaceLine { text: string; tone: 'plain' | 'pos' | 'neg' | 'note' }

/**
 * The facts a face shows under its effect line, in order (#846 play-test: enough to
 * choose with). A man not yet here: the club's best there and the gap over him. The
 * dilemma: board patience before and after. A trait: what it does and whom it suits.
 * Staff: the job, the wage as paid at this level, any fee saved and an attack coach's
 * plays. A set play: what it is and any price saved (its name is the detail line).
 * Cash and decrees have none.
 */
type FaceFacts = Pick<CardFaceView, 'floor' | 'board' | 'trait' | 'staff' | 'play' | 'buildCost' | 'pairingLines'>;

export function faceLines(face: FaceFacts): FaceLine[] {
  const out: FaceLine[] = [];
  if (face.floor) {
    out.push({ text: face.floor.line, tone: 'plain' });
    if (face.floor.gap !== null && face.floor.gap > 0) out.push({ text: `+${face.floor.gap} better`, tone: 'pos' });
  }
  for (const text of face.pairingLines ?? []) out.push({ text, tone: 'note' });
  if (face.board) out.push({ text: face.board.line, tone: 'neg' });
  if (face.trait) {
    out.push({ text: face.trait.blurb, tone: 'plain' });
    if (face.trait.suits) out.push({ text: `Suits: ${face.trait.suits.join(', ')}`, tone: 'note' });
  }
  if (face.staff) {
    out.push({ text: face.staff.blurb, tone: 'plain' }, { text: `Wage ${fmtMoney(face.staff.wage)} a week`, tone: 'note' });
    if (face.staff.feeSaved > 0) out.push({ text: `Saves the ${fmtMoney(face.staff.feeSaved)} fee`, tone: 'pos' });
    if (face.staff.plays?.length) out.push({ text: `Opens ${face.staff.plays.join(', ')}; each still bought separately`, tone: 'note' });
  }
  if (face.play) {
    out.push({ text: face.play.blurb, tone: 'note' });
    if (face.play.priceSaved > 0) out.push({ text: `Saves ${fmtMoney(face.play.priceSaved)}`, tone: 'pos' });
  }
  if (face.buildCost !== undefined) out.push({ text: `Build cost ${fmtMoney(face.buildCost)}`, tone: 'note' });
  return out;
}

// ── DOM ───────────────────────────────────────────────────────────────────────

const CARD_PROMISE: Record<CardKind, string> = {
  player: 'Joins now',
  dilemma: 'Joins now',
  trait: 'On one player',
  staff: 'Hires now',
  setPlay: 'Playbook',
  decree: 'Rest of season',
  recovery: 'Any week',
  blueprint: 'Unlocks build',
  capBoost: '',
  training: 'On one player',
  booster: 'Next match',
  cash: '',
  sponsor: 'Deal',
};

export function cardWeekPlayer(
  player: Pick<Player, 'position' | 'id' | 'age'>, overall: number, cardName?: string,
): NonNullable<CardView['player']> {
  return {
    overall, position: POSITION_SHORT[player.position], age: player.age,
    portraitSrc: portraitDataUrl(player.id, TRAINING_KIT),
    ...(cardName ? { cardName } : {}),
  };
}

/** Adapt the Card Week view to the shared face in the pick and hand. */
export function cardFacts(face: CardFaceView, refusal = face.refusal, options?: CardOptions): HTMLElement {
  const { family, type, tier, kind, title, detail, effect, source, player, price } = face;
  const facts: CardFact[][] = [];
  const hasPlayerFrame = kind === 'player' && player;
  if (player) {
    const wage = `${fmtMoney(player.salary)} a year`;
    facts.push(hasPlayerFrame ? [wage] : [player.name, POSITION_SHORT[player.position], String(player.rating), wage]);
  }
  if (detail) facts.push([detail]);
  for (const { text, tone } of faceLines(face)) {
    facts.push([tone === 'pos' || tone === 'neg'
      ? { kind: 'pill', text, tone: tone === 'pos' ? 'positive' : 'caution' }
      : text]);
  }
  const replacement = replacesLine(face);
  if (replacement) facts.push([{ kind: 'pill', text: replacement, tone: 'caution' }]);
  // The shared short badge can round a release payout included in the total.
  if (price >= 1000 && (price % 100 !== 0 || price >= 1_000_000)) {
    facts.push([`${fmtMoney(price)} to play`]);
  }
  const hasLevel = !['decree', 'recovery', 'blueprint', 'capBoost', 'training', 'sponsor'].includes(kind);
  const upgrading = face.upgrade && face.level > 1 && face.refusal !== 'That card is already Level III.';
  const wrapper: Record<string, string> = options?.onSelect ? {} : { role: 'group', 'aria-label': title };
  return el('div', { class: 'nrl-card-face', attrs: wrapper }, cardFace({
    family, type, tier, title: hasPlayerFrame ? player.name : title,
    ...(hasPlayerFrame ? { player: cardWeekPlayer(player, player.overall, title) } : {}),
    ...(source ? { ribbon: `From ${source}` } : {}),
    ...(hasLevel ? { level: {
      current: upgrading ? (face.level - 1) as 1 | 2 : face.level, upgrading,
      // A player or cash duplicate with no held copy goes to the hand and can be refused when it is full.
      takesSlot: kind === 'player' || kind === 'cash',
    } } : {}),
    facts, effect,
    ...(options?.onSelect && !face.upgrade && face.hint ? { hint: face.hint } : {}),
    promise: CARD_PROMISE[kind],
    price: { kind: 'cash', amount: price },
    ...(refusal ? { availability: { kind: 'refused', reason: refusal } } : {}),
  }, options));
}

export function cardAction(label: string, run: () => void, refusal: string | null = null, primary = false): HTMLButtonElement {
  const b = button(label, run, { class: primary ? 'nrl-btn-primary' : 'nrl-btn-outline' });
  b.disabled = refusal !== null;
  if (refusal) b.title = refusal;
  return b;
}

export function cardProblem(reason: string): HTMLElement {
  return el('p', { class: 'nrl-card-refusal', text: reason });
}

/** The last match's panel: open with its lines, or a closed line before the first match. */
export function lastMatchPanel(view: LastMatchView | null): HTMLElement {
  const box = el('details', { class: 'nrl-card-last', attrs: { 'data-card-last-match': '' } });
  if (!view) {
    box.append(el('summary', { text: 'Last match: none played yet' }));
    return box;
  }
  box.setAttribute('open', '');
  box.append(el('summary', { text: `Last match v ${view.opponent}` }));
  const head = el('div', { class: 'nrl-card-last-row nrl-card-last-head' },
    el('span', { text: 'Player' }), el('span', { text: 'Pos' }), el('span', { text: 'Tries' }), el('span', { text: 'Breaks' }), el('span', { text: 'Tackles' }));
  const list = el('div', { class: 'nrl-card-last-list' }, head);
  for (const r of view.rows) {
    const name = el('span', { class: 'nrl-card-last-name', text: r.name });
    if (r.card) name.append(' ', el('span', { class: 'nrl-card-mark', text: 'card', attrs: { title: 'Joined from a card or holds a card trait' } }));
    list.append(el('div', { class: 'nrl-card-last-row', attrs: { 'data-card-last-row': r.playerId } },
      name, el('span', { text: r.position }), el('span', { text: String(r.tries) }), el('span', { text: String(r.lineBreaks) }), el('span', { text: String(r.tackles) })));
  }
  box.append(list);
  return box;
}

export function cardTargets(state: GameState, face: CardFaceView, onPlay: (targetId: string) => void, onBack: () => void): HTMLElement {
  const list = el('div', { class: 'nrl-card-targets', attrs: face.kind === 'booster' ? { 'data-booster-targets': '' } : {} });
  for (const r of cardTargetRows(state, face)) {
    const b = button('', () => onPlay(r.playerId), { class: 'nrl-card-target' });
    b.setAttribute('data-card-target', r.playerId);
    // Marked only when the trait has a fit: one that suits anyone would mark every man.
    const name = el('span', { class: 'nrl-card-target-name', text: r.name });
    if (r.suited && face.trait?.suits) {
      b.setAttribute('data-card-suited', '');
      name.append(' ', el('span', { class: 'nrl-card-mark', text: 'suits', attrs: { title: 'The trait suits his position' } }));
    }
    b.append(name,
      el('span', { class: 'nrl-card-target-pos', text: POSITION_SHORT[r.position] }),
      el('span', { class: 'nrl-card-target-level', text: r.label }));
    list.append(b);
  }
  const back = cardAction('Back to cards', onBack);
  back.setAttribute('data-card-back', '');
  return el('div', {}, el('p', { class: 'nrl-decisions-note', text: `Who gets ${face.title}?${face.trait ? ` ${face.trait.blurb}.` : ''}` }), list, back);
}

type Step = { kind: 'cards' } | { kind: 'targets'; index: number } | { kind: 'pass' } | { kind: 'discard' };

function matchOnScreen(): boolean {
  return typeof document !== 'undefined' && !!document.body?.classList.contains(MATCH_ACTIVE_CLASS);
}

function pickHeading(kind: CardOffer['kind']): string {
  return kind === 'decree' ? 'Decree pick' : kind === 'match' ? 'Match pick' : 'Pick a card';
}

function pickQueue(offers: CardOffer[], showing: CardOffer, open: (offer: CardOffer) => void): HTMLElement {
  const group = el('div', { class: 'nrl-pick-queue', attrs: { role: 'group', 'aria-label': 'Picks waiting' } });
  const latest = offers[offers.length - 1];
  for (const [index, offer] of offers.entries()) {
    const label = offer.kind === 'starter' ? `Starter pick ${index + 1}`
      : `${pickHeading(offer.kind)} · Season ${offer.season}, Week ${offer.week}`;
    const chip = cardAction(label, () => open(offer));
    chip.setAttribute('data-card-offer', String(offer.grant));
    chip.setAttribute('aria-pressed', String(offer === showing));
    if (offer === latest) chip.append(el('span', { class: 'nrl-cards-latest', text: 'Latest' }));
    group.append(chip);
  }
  return group;
}

/** Open the saved pick and acknowledge this grant, including when opened manually. */
export function openCardPick(grant?: number, onReturn?: () => void): HTMLElement | null {
  const s = getState();
  const offer = grant === undefined ? preferredCardOffer(s) : s.cardWeek?.offers.find(o => o.grant === grant);
  if (!offer || advanceInProgress() || matchOnScreen()) return null;
  let showing = offer.grant;
  ensureCardStyles();
  const close = (): void => {
    if (activeScreen() !== content) return;
    closeScreen();
    onReturn?.();
  };
  const exit = cardAction('✕', close);
  exit.classList.add('nrl-screen-x');
  exit.setAttribute('aria-label', 'Close');
  const head = el('header', { class: 'nrl-card-head' });
  const scroll = el('div', { class: 'nrl-pick-scroll' });
  const bar = el('footer', { class: 'nrl-pick-bar', attrs: { 'aria-label': 'Pick actions' } });
  const content = el('section', { class: 'nrl-card-pick', attrs: { 'data-card-pick': '', 'aria-labelledby': 'nrl-pick-title' } }, head, scroll, bar);
  content.addEventListener('keydown', (event) => { if (event.key === 'Escape') close(); });
  let step: Step = { kind: 'cards' };
  let selectedIndex: number | undefined;
  let outcome = '';
  let problem = '';

  const choose = (index: number, play = false, targetId?: string): void => {
    const kind = getState().cardWeek?.offers.find(o => o.grant === showing)?.kind;
    const r = play ? playChosenCard('pick', index, targetId, showing) : chooseCard(index, showing);
    problem = r.ok ? '' : r.reason;
    step = { kind: 'cards' };
    if (r.ok) {
      selectedIndex = undefined;
      outcome = r.outcome;
      const state = getState();
      if (!state.cardWeek?.offers.some(o => o.grant === showing)) {
        if (kind === 'match' || cardChipCount(state) === 0) {
          close();
          if (!play) bus.emit('ui:notify', { text: outcome, kind: 'success' });
          return;
        }
        showing = preferredCardOffer(state)?.grant;
      }
    }
    render();
  };

  const back = (): void => { step = { kind: 'cards' }; problem = ''; render(); };
  const render = (): void => {
    const state = getState();
    const cw = state.cardWeek;
    const displayed = cw?.offers.find(o => o.grant === showing);
    const view = cardOfferView(state, showing);
    if (!cw || !displayed || !view.cards.length) { close(); return; }

    const decree = displayed.kind === 'decree';
    const blocked = pickBlocked(state);
    const kept = displayed.keptCardIds;
    const keeps = kept.length
      ? `${view.keepsLeft} ${view.keepsLeft === 1 ? 'keep' : 'keeps'} left`
      : `Keep ${view.keepsLeft} ${view.keepsLeft === 1 ? 'card' : 'cards'}`;
    const heading = el('h2', { class: 'nrl-display', text: pickHeading(displayed.kind), attrs: { id: 'nrl-pick-title', tabindex: '-1' } });
    const tools = el('div', { class: 'nrl-pick-tools' });
    content.setAttribute('data-card-grant', String(showing));
    head.replaceChildren(el('div', { class: 'nrl-pick-heading' }, heading,
      el('p', { class: 'nrl-decisions-count', text: picksWaitingText(view.owed, view.starterLeft), attrs: { 'data-card-owed': String(view.owed) } }),
      ...(!decree ? [el('p', { class: 'nrl-decisions-count', text: keeps, attrs: { 'data-card-keeps': String(view.keepsLeft), role: 'status' } })] : [])),
    tools, exit);
    scroll.replaceChildren();
    bar.replaceChildren();
    if (outcome) scroll.append(el('p', { class: 'nrl-card-outcome', text: outcome, attrs: { 'data-card-outcome': '', role: 'status' } }));
    if (problem) scroll.append(el('p', { class: 'nrl-card-problem', text: problem, attrs: { role: 'alert' } }));

    if (step.kind === 'targets') {
      const face = view.cards.find(c => step.kind === 'targets' && c.index === step.index);
      if (face) scroll.append(cardTargets(state, face, id => choose(face.index, true, id), back));
    } else if (step.kind === 'discard') {
      scroll.append(el('p', { text: 'Choose a card to discard.' }));
      const list = el('div', { class: 'nrl-card-targets' });
      for (const face of cardHandView(state)) {
        const discard = cardAction(`Discard ${face.title}`, () => {
          const result = discardHeldCard(face.index);
          if (result.ok) { outcome = result.outcome; back(); }
          else { problem = result.reason; render(); }
        }, blocked);
        discard.setAttribute('data-card-discard', String(face.index));
        list.append(discard);
      }
      scroll.append(list);
      bar.append(cardAction('Back to pick', back));
    } else if (step.kind === 'pass') {
      const yes = cardAction('Pass', () => {
        const r = passPick(showing);
        if (!r.ok) { problem = r.reason; step = { kind: 'cards' }; render(); return; }
        outcome = 'Pick passed.';
        showing = preferredCardOffer(getState())?.grant;
        selectedIndex = undefined;
        step = { kind: 'cards' };
        if (!cardChipCount(getState())) { close(); return; }
        render();
      }, blocked, true);
      yes.setAttribute('data-card-pass-confirm', '');
      const question = decree ? 'Pass and go without a Decree this season?'
        : kept.length ? 'Pass the rest of this pick?' : 'Pass this pick? It will be gone.';
      scroll.append(el('p', { class: 'nrl-card-pass-ask', text: question }));
      bar.append(cardAction('Keep picking', back), yes);
    } else {
      const rerollProblem = rerollRefusal(state, displayed);
      const reroll = cardAction(decree ? 'Reroll' : `Reroll (${fmtMoney(rerollCost(state))})`, () => {
        const result = rerollPick(showing);
        problem = result.ok ? '' : result.reason;
        if (result.ok) {
          outcome = result.outcome;
          selectedIndex = undefined;
        }
        render();
        if (result.ok) head.querySelector<HTMLButtonElement>('[data-card-reroll]')?.focus();
      }, rerollProblem);
      reroll.setAttribute('data-card-reroll', '');
      const pass = cardAction('Pass', () => { step = { kind: 'pass' }; render(); }, blocked);
      pass.setAttribute('data-card-pass', '');
      tools.append(reroll, pass);
      const reasons = new Set([blocked, rerollProblem].filter((reason): reason is string => !!reason));
      if (decree) reasons.add('Decree picks cannot be rerolled.');
      for (const reason of reasons) scroll.append(cardProblem(reason));

      if (cw.offers.length > 1) scroll.append(pickQueue(cw.offers, displayed, next => {
        if (next === displayed) return;
        showing = next.grant;
        selectedIndex = undefined;
        outcome = '';
        back();
        scroll.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus();
      }));
      if (kept.length) {
        scroll.append(el('div', { class: 'nrl-pick-kept' },
          el('span', { text: `Kept ${kept.length} of ${kept.length + view.keepsLeft}` }),
          ...kept.map(id => el('span', { class: 'nrl-pick-kept-card', text: cardDefById(id)?.title ?? id }))));
      }

      const full = !decree && cw.hand.length >= CARD_WEEK.HAND_CAP;
      if (full) {
        const manage = cardAction('Discard a card', () => { step = { kind: 'discard' }; render(); }, blocked);
        manage.setAttribute('data-card-make-room', '');
        manage.setAttribute('aria-describedby', 'nrl-pick-hand-full');
        scroll.append(el('div', { class: 'nrl-pick-hand-full' },
          el('p', { class: 'nrl-card-pass-ask', text: 'Hand full. Play or discard a card first.', attrs: { id: 'nrl-pick-hand-full' } }),
          manage));
      }

      const row = el('div', { class: 'nrl-pick-grid' });
      const renderBar = (): void => {
        const face = view.cards.find(card => card.index === selectedIndex);
        const takeLabel = decree ? 'Adopt' : face?.upgrade ? 'Upgrade' : 'Take';
        const selectFirst = 'Select a card.';
        const take = cardAction(takeLabel, () => { if (face) choose(face.index); }, face ? face.takeRefusal : selectFirst, true);
        take.setAttribute('data-card-choice', face ? String(face.index) : '');
        const play = cardAction('Play now', () => {
          if (!face) return;
          if (face.targets) { step = { kind: 'targets', index: face.index }; problem = ''; render(); }
          else choose(face.index, true);
        }, face ? face.refusal : selectFirst);
        play.setAttribute('data-card-play-now', face ? String(face.index) : '');
        if (face) {
          take.setAttribute('aria-label', `${takeLabel} ${face.title}`);
          play.setAttribute('aria-label', `Play ${face.title} now`);
        }
        const summary = el('div', { class: 'nrl-pick-selection', attrs: { role: 'status' } },
          ...(decree ? [] : [el('span', { class: 'nrl-pick-hand-count', text: `Hand ${cw.hand.length}/${CARD_WEEK.HAND_CAP}` })]),
          face
            ? el('strong', { text: face.kind === 'player' ? face.player?.name ?? face.title : face.title })
            : el('span', { text: selectFirst }),
          ...(face ? [priceBadge({ kind: 'cash', amount: face.price }, 'long')] : []));
        if (face) {
          const takeReason = face.takeRefusal;
          const playReason = decree ? null : face.refusal;
          if (takeReason && takeReason === playReason) summary.append(cardProblem(takeReason));
          else {
            if (takeReason) summary.append(cardProblem(`${takeLabel}: ${takeReason}`));
            if (playReason) summary.append(cardProblem(`Play now: ${playReason}`));
          }
        }
        bar.replaceChildren(summary, el('div', { class: 'nrl-pick-buttons' }, ...(!decree ? [play] : []), take));
      };
      for (const face of view.cards) {
        const refused = decree ? face.takeRefusal : face.takeRefusal && face.refusal;
        const box = cardFacts(face, refused, {
          selected: face.index === selectedIndex,
          onSelect: () => {
            selectedIndex = face.index;
            for (const card of Array.from(row.querySelectorAll<HTMLButtonElement>('[data-card-select]'))) {
              const selected = card === cardButton;
              card.setAttribute('aria-pressed', String(selected));
              card.toggleAttribute('data-selected', selected);
            }
            renderBar();
          },
        });
        const cardButton = box.querySelector<HTMLButtonElement>('.nrl-cardpart-face')!;
        cardButton.setAttribute('data-card-select', String(face.index));
        cardButton.setAttribute('data-card-id', face.cardId);
        row.append(box);
      }
      scroll.append(row, lastMatchPanel(lastMatchView(state)));
      renderBar();
    }
    if (step.kind !== 'cards' && blocked) scroll.append(cardProblem(blocked));
    bar.hidden = !bar.childElementCount;
    scroll.scrollTop = 0;
    heading.focus({ preventScroll: true });

    if (displayed.grant !== undefined && !displayed.seen) {
      setState({ cardWeek: {
        ...cw, seenGrant: Math.max(cw.seenGrant, displayed.grant),
        offers: cw.offers.map(o => o === displayed ? { ...o, seen: true } : o),
      } });
      saveIfChanged(getState());
    }
  };

  const node = openScreen(content, undefined, 'card-pick');
  render();
  return node;
}

/** Wait behind the week summary, decisions, screens and tutorial. A grant is acknowledged once. */
export function initCardWeekPick(summaryPending: () => boolean = () => false): () => void {
  if (!getState().cardWeek) return () => {};
  let timer: ReturnType<typeof setTimeout> | undefined;
  let poll: ReturnType<typeof setInterval> | undefined;
  const stopPoll = (): void => { if (poll) clearInterval(poll); poll = undefined; };

  const tryShow = (): void => {
    const s = getState();
    const offer = unshownCardOffer(s);
    if (!offer || s.sacked) { stopPoll(); return; }
    if (pickBlocked(s) || advanceInProgress() || summaryPending() || dialogOpen() || activeScreen() !== null
      || isTutorialActive() || matchOnScreen() || document.querySelector('[data-expansion-intro]')) return;
    stopPoll();
    openCardPick(offer.grant);
  };
  const soon = (): void => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(tryShow, 50);
    if (!poll) poll = setInterval(tryShow, 400);
  };
  const offWeek = bus.on('week:advanced', soon);
  const offState = bus.on('state:changed', (s) => {
    if (!poll && unshownCardOffer(s) && !s.sacked) soon();
  });
  soon();
  return () => {
    offWeek();
    offState();
    if (timer) clearTimeout(timer);
    stopPoll();
  };
}

// ── Styles ────────────────────────────────────────────────────────────────────

const CARD_STYLE_ID = 'nrl-card-week-styles';

export function ensureCardStyles(): void {
  if (typeof document === 'undefined') return;
  ensureCardPartStyles();
  if (document.getElementById(CARD_STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = CARD_STYLE_ID;
  style.textContent = CARD_CSS;
  document.head.appendChild(style);
}

/** Cards in rows when there is width, stacked in portrait; rem throughout, so Larger text scales it. */
export const CARD_CSS = `
#ui-root > .nrl-card-pick.nrl-screen-region {
  inset: 0;
  max-width: none;
  z-index: 59;
  animation: none;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding: var(--nrl-safe-t) var(--nrl-safe-r) var(--nrl-safe-b) var(--nrl-safe-l);
  background: radial-gradient(ellipse at center, var(--nrl-panel) 0%, var(--nrl-ink) 85%);
  color: var(--nrl-text);
}
#ui-root:has(> .nrl-hub-chips [data-card-chip]:not([hidden])) > .nrl-screen-region.nrl-card-pick { margin-top: 0; }
#ui-root:has(> .nrl-card-pick) > :is(.nrl-dock-wrap, .nrl-hub-chips) { visibility: hidden; }
.nrl-card-head, .nrl-pick-scroll, .nrl-pick-bar {
  box-sizing: border-box;
  padding-inline: clamp(10px, 2.8vw, 24px);
}
.nrl-card-head {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  padding-block: 8px;
}
.nrl-pick-heading { flex: 1 1 auto; min-width: 0; }
.nrl-card-head h2 { margin: 0 0 3px; font-size: 1.375rem; line-height: 1.1; overflow-wrap: anywhere; }
.nrl-card-head .nrl-decisions-count { margin: 0; min-height: 0; letter-spacing: 0.05em; }
.nrl-pick-tools, .nrl-pick-queue, .nrl-pick-buttons {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
.nrl-pick-tools { justify-content: end; }
.nrl-card-pick .nrl-btn {
  height: auto;
  min-height: 44px;
  min-width: 44px;
  padding: 4px 10px;
  white-space: normal;
}
.nrl-card-head .nrl-screen-x { position: relative; inset: auto; flex: 0 0 44px; }
.nrl-card-head .nrl-screen-x::after { content: none; }
.nrl-pick-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding-block: 4px 12px;
}
.nrl-pick-scroll .nrl-card-targets { max-height: none; overflow: visible; }
.nrl-pick-queue, .nrl-pick-kept, .nrl-pick-hand-full {
  max-width: 1040px;
  margin: 0 auto 8px;
}
.nrl-pick-queue .nrl-btn { background: var(--nrl-panel); }
.nrl-pick-queue .nrl-btn[aria-pressed="true"] { color: var(--nrl-ink); background: var(--nrl-text); }
.nrl-pick-queue [aria-pressed="true"] .nrl-cards-latest { color: inherit; }
.nrl-pick-kept, .nrl-pick-hand-full {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.nrl-pick-kept { font: 600 0.75rem var(--nrl-f-label); color: var(--nrl-text-2); text-transform: uppercase; }
.nrl-pick-kept-card { padding: 4px 8px; border: 1px solid var(--nrl-line); border-radius: 6px; background: var(--nrl-panel); }
.nrl-pick-hand-full .nrl-card-pass-ask { flex: 1 1 160px; }
.nrl-pick-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: flex-start;
  gap: 16px 12px;
  padding-block: 17px 8px;
}
.nrl-pick-grid > .nrl-card-face { flex: 0 0 148px; max-width: 100%; }
.nrl-pick-bar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 6px 12px;
  padding-block: 8px;
  border-top: 1px solid var(--nrl-line);
  background: var(--nrl-ink);
}
.nrl-pick-bar[hidden] { display: none; }
.nrl-pick-selection {
  flex: 1 1 180px;
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 3px 8px;
  min-width: 0;
  font-size: 0.875rem;
  overflow-wrap: anywhere;
}
.nrl-pick-selection .nrl-card-refusal { flex: 1 1 100%; margin: 0; }
.nrl-pick-hand-count { color: var(--nrl-text-2); font: 600 0.75rem var(--nrl-f-label); text-transform: uppercase; }
.nrl-pick-buttons { justify-content: flex-end; }
.nrl-card-pick .nrl-card-last { max-width: 1040px; margin-inline: auto; }
@media (max-width: 460px) {
  .nrl-card-head { display: grid; grid-template-columns: minmax(0, 1fr) 44px; }
  .nrl-card-head .nrl-screen-x { grid-area: 1 / 2; }
  .nrl-pick-tools:not(:empty) { grid-column: 1 / -1; justify-content: flex-start; }
  .nrl-pick-selection { flex-basis: 100%; }
}
.nrl-card-outcome { margin: 4px 0 8px; padding: 6px 10px; border-radius: 8px; color: var(--nrl-pos); background: color-mix(in srgb, var(--nrl-pos) 12%, transparent); font-size: 0.875rem; overflow-wrap: anywhere; }
.nrl-card-problem { margin: 4px 0 8px; color: var(--nrl-neg); font-size: 0.875rem; overflow-wrap: anywhere; }
.nrl-card-face {
  display: flex; flex-direction: column; align-items: center; min-width: 0; gap: 6px;
}
.nrl-card-face > .nrl-cardpart { flex: 1 0 auto; }
.nrl-card-buttons { display: flex; flex-wrap: wrap; gap: 4px; margin-top: auto; width: 100%; }
.nrl-card-buttons .nrl-btn { min-height: 44px; min-width: 44px; flex: 1 1 auto; height: auto; padding: 0 6px; font-size: 0.8125rem; white-space: normal; }
.nrl-card-targets + .nrl-btn { min-height: 44px; margin-top: 0.5rem; }
.nrl-card-face > .nrl-card-refusal { margin: 0; }
.nrl-card-targets .nrl-btn { min-height: 44px; height: auto; white-space: normal; }
.nrl-card-refusal { font-size: 0.8125rem; color: var(--nrl-neg); overflow-wrap: anywhere; }
.nrl-card-pass-ask { flex: 1 1 100%; margin: 0; color: var(--nrl-text-2); font-size: 0.875rem; }
.nrl-card-targets { display: flex; flex-direction: column; gap: 6px; max-height: 50vh; overflow-y: auto; overscroll-behavior: contain; }
.nrl-btn.nrl-card-target { height: auto; min-height: 44px; display: grid; grid-template-columns: minmax(0, 1fr) auto auto; gap: 10px; align-items: center; padding: 6px 12px; text-transform: none; letter-spacing: 0; text-align: left; white-space: normal; background: var(--nrl-panel); border: 1px solid var(--nrl-line); border-radius: 10px; }
.nrl-card-target-name { font-weight: 700; overflow-wrap: anywhere; }
.nrl-card-target-pos { font-family: var(--nrl-f-num); font-size: 0.8125rem; color: var(--nrl-muted); }
.nrl-card-target-level { font-size: 0.8125rem; color: var(--nrl-pos); }
[data-booster-targets] .nrl-btn.nrl-card-target { grid-template-columns: minmax(0, 1fr) auto; row-gap: 2px; }
[data-booster-targets] .nrl-card-target-level { grid-column: 1 / -1; overflow-wrap: anywhere; }
.nrl-card-last { margin-top: 12px; border-top: 1px solid var(--nrl-line); padding-top: 8px; }
.nrl-card-last summary { cursor: pointer; font-family: var(--nrl-f-label); font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; min-height: 44px; display: flex; align-items: center; }
.nrl-card-last-list { display: flex; flex-direction: column; gap: 2px; font-size: 0.8125rem; }
.nrl-card-last-row { display: grid; grid-template-columns: minmax(0, 1fr) 2.5rem 3rem 3.5rem 3.75rem; gap: 6px; align-items: baseline; padding: 2px 0; }
.nrl-card-last-row > span:not(:first-child) { text-align: right; font-family: var(--nrl-f-num); }
.nrl-card-last-head { color: var(--nrl-muted); font-size: 0.6875rem; letter-spacing: 0.08em; text-transform: uppercase; }
.nrl-card-last-name { overflow-wrap: anywhere; }
.nrl-card-mark { display: inline-block; padding: 0 5px; border-radius: 6px; font-size: 0.6875rem; letter-spacing: 0.06em; text-transform: uppercase; color: var(--nrl-accent); border: 1px solid var(--nrl-accent); }
@media (orientation: portrait) {
  .nrl-card-last-row { grid-template-columns: minmax(0, 1fr) 2rem 2rem 2.5rem 3.5rem; }
}
.nrl-cards-content { display: grid; gap: 0.875rem; }
.nrl-cards-content > h2 { margin: 0; padding-right: 44px; }
.nrl-cards-content h3 { font-size: 1rem; margin: 0 0 0.375rem; }
.nrl-cards-content p, .nrl-cards-content ul { margin: 0.25rem 0; }
.nrl-cards-content ul { padding-left: 1.25rem; }
.nrl-cards-content li { margin: 0.25rem 0; }
.nrl-cards-content summary { cursor: pointer; min-height: 44px; align-content: center; font-weight: 700; }
.nrl-cards-picks { display: flex; gap: 0.5rem; justify-content: space-between; align-items: center; padding-right: 44px; }
.nrl-cards-picks .nrl-btn { min-height: 44px; }
.nrl-cards-offers { display: flex; flex-wrap: wrap; gap: 0.375rem; margin-top: 0.375rem; }
.nrl-cards-offers .nrl-btn { min-height: 44px; height: auto; white-space: normal; }
.nrl-cards-latest { margin-left: 0.375rem; font-size: 0.75em; color: var(--nrl-accent); }
.nrl-cards-hand { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.5rem; }
.nrl-card-hint { color: var(--nrl-muted); font-size: 0.8125rem; }
@media (orientation: portrait) {
  .nrl-cards-hand { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  body:has(.nrl-cards-screen, .nrl-card-pick) .nrl-rotate { display: none; }
}
`;
