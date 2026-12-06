// src/ui/screens/sponsors.ts — Office ▸ Sponsors (#1023, docs/specs/club-loop-stage-3b-sponsors.md,
// On screen). Club loop careers only (League, Card Week off). The left column is the
// board and the bank: sign spaces used and free and what the next board level adds, the
// Snags balance and whether this week's sit-down can still run, what the sponsors add
// each week and what they have paid this season. The right column is the eight sponsors,
// each with its gag, what it pays in dollars at the club's league, its perk, and one of:
// how to unlock it, its bar and the next sit-down's price, or Signed. With no Sponsor
// Board the list shows greyed under a line saying to build one. SIT DOWN in the header
// (as Supporters' BOOK DAY) asks to confirm with the preview captureSitDownPreview took;
// Confirm hands it to confirmSitDown, then the bar, or the sign going up, shows. With a
// signed sponsor picked, TAKE SIGN DOWN stands in SIT DOWN's place (#1062): a confirm
// says what stops, the gear that stays and what happens to the space.
import { bus } from '../../core/events';
import { getState, type GameState } from '../../core/state';
import { drillDef } from '../../data/drills';
import { gearDef } from '../../data/gear';
import { FINANCE_TIERS } from '../../data/financeRules';
import { lunchOfferSponsor, MISSIONS } from '../../data/missions';
import { SIGN_DOWN_COPY, SPONSOR_GAGS, SPONSOR_SIGNED_LINES } from '../../data/sponsorCopy';
import { LUNCH_SPONSOR_IDS, SIGN_SPACES, SPONSORS, type SponsorDef, type SponsorId, type SponsorPerk } from '../../data/sponsors';
import { clubLoopOn } from '../../systems/clubLoop';
import { CURRENCY_LABEL } from '../../systems/drills';
import { matchIncomeTier } from '../../systems/matchIncome';
import { offerLastWeek } from '../../systems/missionOffers';
import {
  captureSignDownPreview, captureSitDownPreview, confirmSignDown, confirmSitDown, signDownHeldProblem, sitDownHeldProblem,
} from '../../systems/sponsorCommit';
import {
  signSpaces, sitDownUsed, sponsorBoardLevel, sponsorOptions, sponsorPayAmount, sponsorPerkOn, sponsorSeasonPaid, sponsorWeekly,
  type SignDownPreview, type SitDownPreview, type SponsorMissing, type SponsorOption,
} from '../../systems/sponsors';
import { fmtSupporters } from '../../systems/supporters';
import { fmtMoney } from '../../utils/money';
import { currencyAmount, ensureLoopStyles } from '../clubLoop';
import { button, closeModal, el, openModal, openScreen, screenHead } from '../dom';
import { openBuildScreen } from './build';
import { ensureDrillStyles } from './drills';
import { openMissionsScreen } from './missions';
import { ensureScreenStyles } from './recruit';

export const SPONSORS_TITLE = 'Sponsors';

/** Mick, at the top of the screen. */
export const SPONSORS_MICK = 'Sponsors, coach. You don\'t ask them for money. You turn up with a tray of snags and let them think it was their idea.';
/** Over the greyed list, with no Sponsor Board. */
export const NO_BOARD_TEXT = 'Build a Sponsor Board. Nobody signs with a club that has nowhere to hang the sign.';
/** Every sign space taken. */
export const BOARD_FULL_TEXT = 'The board\'s full, coach. Either buy a bigger board or stop being so popular.';
/** After a sit-down that did not sign. */
const STEP_LINE = 'They took the snags and kept talking. That\'s a yes so far.';

const plural = (n: number, one: string, many = `${one}s`): string => `${n} ${n === 1 ? one : many}`;

/** The Office tile's line: "1 of 3 signs up · 14 Snags", or "No Sponsor Board · 14 Snags". */
export function sponsorsStatus(state: Pick<GameState, 'clubLoop' | 'facilities'>): string {
  const spaces = signSpaces(state);
  const signed = state.clubLoop.sponsors.signed.length;
  return `${spaces ? `${Math.min(signed, spaces)} of ${plural(spaces, 'sign')} up` : 'No Sponsor Board'} · ${state.clubLoop.snags} Snags`;
}

/** The match base of the league the club is in: what the sponsors' percentages are of. */
export function clubMatchBase(state: GameState): number {
  return FINANCE_TIERS[matchIncomeTier(state)].matchBase;
}

/** "$160 a match", "$320 a home game", "$400 a win", or "No cash". */
export function sponsorPayText(def: Pick<SponsorDef, 'pay'>, matchBase: number): string {
  const amount = sponsorPayAmount(def, matchBase);
  if (!def.pay || amount === null) return 'No cash';
  return `${fmtMoney(amount)} ${def.pay.when === 'home' ? 'a home game' : def.pay.when === 'win' ? 'a win' : 'a match'}`;
}

/** A perk in a line: "Chase the Ute costs 6 Electrolytes, not 8". */
export function sponsorPerkText(perk: SponsorPerk): string {
  switch (perk.kind) {
    case 'drillPrice': {
      const drill = drillDef(perk.drill);
      const usual = drill?.cost.electrolytes;
      const name = drill?.name ?? 'A drill';
      // "Ice baths cost", "Chase the Ute costs".
      const verb = /[^s]s$/.test(name) ? 'cost' : 'costs';
      return `${name} ${verb} ${perk.electrolytes} ${CURRENCY_LABEL.electrolytes}${usual === undefined ? '' : `, not ${usual}`}`;
    }
    case 'weekly': return `+${perk.amount} ${CURRENCY_LABEL[perk.currency]} a week`;
    case 'winElectrolytes': return `A feed after a win: +${perk.amount} ${CURRENCY_LABEL.electrolytes}`;
    case 'outreachSupporters': return `Every outreach day brings ${perk.amount} more supporters`;
    case 'buildDiscount': return `Buildings and upgrades cost ${perk.percent}% less`;
    // The pair itself is the sponsor's gear line (sponsorGearText).
    case 'boots': return 'A pair of boots for the kit bag';
  }
}

/** The gear a sponsor hands over when it signs, with what it does: "Industrial Strapping Tape for the kit bag. An injured wearer heals one extra week each week." Null for a sponsor with none. */
export function sponsorGearText(def: Pick<SponsorDef, 'gear'>): string | null {
  if (!def.gear) return null;
  const item = gearDef(def.gear);
  return `${item.name} for the kit bag. ${item.effect}`;
}

/** What a sponsor gives, a line each: its perk, then its gear. The store's perk is its boots, so its gear line stands alone. */
export function sponsorGivesLines(def: Pick<SponsorDef, 'perk' | 'gear'>): { perk: string | null; gear: string | null } {
  const gear = sponsorGearText(def);
  return { perk: def.perk.kind === 'boots' && gear ? null : `${sponsorPerkText(def.perk)}.`, gear };
}

/** How a locked sponsor unlocks, with what is still to go: supporters, or its quest and count. */
export function sponsorUnlockLine(state: Pick<GameState, 'league' | 'facilities'>, m: SponsorMissing): string {
  if (m.kind === 'supporters') return m.need > 0
    ? `Opens at ${fmtSupporters(m.supporters)} supporters: ${fmtSupporters(m.need)} to go`
    // The count is there; the milestone is marked by the slot that settles.
    : `${fmtSupporters(m.supporters)} supporters reached. Opens when the week settles`;
  const p = m.progress;
  const count = `${p.count} of ${p.target}`;
  switch (m.quest) {
    case 'winDerby': {
      const rival = p.rivalId ? state.league.clubs.find(c => c.id === p.rivalId)?.name : undefined;
      // A finals win over them counts too, so the row says so.
      return rival ? `${p.name}: beat ${rival} in the league or the finals (${count})` : `${p.name} (${count})`;
    }
    case 'outreachDays': return `${p.name}: ${count} outreach days`;
    case 'physioCentre': return state.facilities.some(f => f.defId === 'physioCentre')
      ? `${p.name}: Physio Centre placed. Opens when the week settles`
      : `${p.name}: place a Physio Centre (${count})`;
  }
}

/** Why a sponsor can't be approached, as the screen says it; null when it can. Signed is not a reason here. */
export function sponsorWhyText(state: Pick<GameState, 'league' | 'facilities'>, o: Pick<SponsorOption, 'block' | 'missing'>): string | null {
  const block = o.block;
  if (!block || block.reason === 'signed') return null;
  switch (block.reason) {
    // With no board a locked sponsor still says how it unlocks.
    case 'no-board': return o.missing ? sponsorUnlockLine(state, o.missing) : 'Needs a Sponsor Board';
    case 'locked': return sponsorUnlockLine(state, block.missing);
    case 'at-lunch': return 'He’s at lunch with them now';
    case 'no-space': return block.boardLevel === null ? BOARD_FULL_TEXT
      : `${BOARD_FULL_TEXT} A level ${block.boardLevel} board holds ${SIGN_SPACES[block.boardLevel]} signs.`;
    case 'too-soon': return 'One sit-down a week, coach. Next one once this week settles';
    case 'short': return `Need ${block.need} more Snags`;
  }
}

/** The board's lines: spaces used and free (and any signed sponsor left without one), then what the next level adds. */
export function signSpaceLines(state: Pick<GameState, 'clubLoop' | 'facilities'>): string[] {
  const level = sponsorBoardLevel(state);
  const spaces = signSpaces(state);
  const signed = state.clubLoop.sponsors.signed.length;
  if (level === 0) return [`No Sponsor Board, so no sign spaces. A level 1 board holds ${SIGN_SPACES[1]} signs.`];
  const used = Math.min(signed, spaces);
  const over = signed - used;
  const next = SIGN_SPACES[level + 1];
  return [
    `Sign spaces: ${used} of ${spaces} used, ${spaces - used || 'none'} free.`,
    ...(over > 0 ? [`${plural(over, 'signed sponsor has', 'signed sponsors have')} no space: no cash and no perk until the board has room.`] : []),
    next === undefined ? `Level ${level} is as big as the board gets.` : `A level ${level + 1} board holds ${next}: ${next - spaces} more.`,
  ];
}

/** Whether a sit-down can still run this week, in a line. */
export function sitDownLine(state: GameState): string {
  const held = sitDownHeldProblem(state);
  if (held) return held.message;
  if (sponsorBoardLevel(state) === 0) return 'No sit-downs until there\'s a Sponsor Board.';
  return sitDownUsed(state)
    ? 'This week\'s sit-down is done. The next one can run once this week settles.'
    : 'One sit-down a week, across all sponsors. This week\'s is still to run.';
}

/** "2 Snags and 3 Smarts", what the signed sponsors add each week; null when nothing. */
export function sponsorWeeklyText(state: GameState): string | null {
  const weekly = sponsorWeekly(state);
  const parts = (['electrolytes', 'smarts', 'snags'] as const).filter(c => weekly[c] > 0).map(c => `${weekly[c]} ${CURRENCY_LABEL[c]}`);
  return parts.length ? parts.join(' and ') : null;
}

/**
 * The confirm's lines for taking a sign down (#1062), each with its test hook: what
 * stops, that they can be courted again, the gear that stays (if any), and what
 * happens to the space: who goes up in its place, a space freed, or none.
 */
export function signDownLines(p: SignDownPreview): [key: 'stops' | 'back' | 'gear' | 'space', text: string][] {
  const def = SPONSORS[p.sponsorId];
  const space = p.slidesIn ? SIGN_DOWN_COPY.slidesIn(SPONSORS[p.slidesIn].name)
    : p.freesSpace ? SIGN_DOWN_COPY.frees : !p.hadSpace ? SIGN_DOWN_COPY.noSpace : null;
  return [
    ['stops', SIGN_DOWN_COPY.stops(def.pay !== null)],
    ['back', SIGN_DOWN_COPY.back],
    ...(p.gearKept ? [['gear', SIGN_DOWN_COPY.gear(gearDef(p.gearKept).name)] as ['gear', string]] : []),
    ...(space ? [['space', space] as ['space', string]] : []),
  ];
}

let selected: SponsorId | null = null;

/** Open Office ▸ Sponsors. Returns null (opening nothing) outside the club loop. */
export function openSponsorsScreen(): HTMLElement | null {
  if (!clubLoopOn(getState())) return null;
  ensureScreenStyles();
  ensureLoopStyles();
  ensureDrillStyles();
  ensureSponsorsStyles();
  let message = '';

  const sub = el('div', { class: 'nrl-screen-sub nrl-drills-bank', attrs: { 'data-sponsors-sub': '' } });
  const info = el('div', { class: 'nrl-sup-info nrl-spon-info', attrs: { 'data-sponsors-info': '', tabindex: '0', 'aria-label': 'Sponsors' } });
  const list = el('div', { class: 'nrl-drills-list', attrs: { role: 'radiogroup', 'aria-label': 'Sponsors', 'data-sponsors-list': '' } });
  const status = el('p', { class: 'nrl-drills-status', attrs: { role: 'status', 'data-sponsors-status': '' } });
  const summary = el('div', { class: 'nrl-drills-summary', attrs: { 'data-sponsors-summary': '' } });
  const sit = button('Sit down', () => review(), { class: 'nrl-btn-primary' });
  sit.setAttribute('data-sponsors-sit', '');
  const build = button('Build Sponsor Board', () => openBuildScreen(undefined, 'club'), { class: 'nrl-btn-primary' });
  build.setAttribute('data-sponsors-build', '');
  // In SIT DOWN's place while a signed sponsor is picked (#1062).
  const drop = button('Take sign down', () => reviewDrop(), { class: 'nrl-btn-outline' });
  drop.setAttribute('data-sponsor-drop', '');
  drop.hidden = true;
  const bar = el('div', { class: 'nrl-drills-bar' }, summary, status);

  /** The bar as pips and words: "▮▯ 1 of 2 sit-downs". */
  function stepBar(steps: number, total: number): HTMLElement {
    const pips = el('span', { class: 'nrl-spon-pips', attrs: { 'aria-hidden': 'true' } });
    for (let i = 1; i <= total; i++) pips.append(el('i', i <= steps ? { class: 'nrl-spon-pip-on' } : {}));
    return el('span', { class: 'nrl-spon-bar', attrs: { 'data-sponsor-bar': `${steps}/${total}` } }, pips,
      el('span', { class: 'nrl-num', text: `${steps} of ${plural(total, 'sit-down')}` }));
  }

  function tile(o: SponsorOption, s: GameState, base: number, paid: number | undefined, lunchBy?: number): HTMLElement {
    const def = o.sponsor;
    const on = def.id === selected;
    const noBoard = o.block?.reason === 'no-board';
    const locked = noBoard || o.block?.reason === 'locked';
    const why = sponsorWhyText(s, o);
    const gives = sponsorGivesLines(def);
    const lunchName = MISSIONS.longLunch.name;
    const lunch = lunchBy !== undefined ? `${lunchName} invitation · take it by Week ${lunchBy} · up to 2 steps`
      : !locked && !o.signed && LUNCH_SPONSOR_IDS.some(id => id === def.id) && !s.clubLoop.sponsors.lunched.includes(def.id)
        ? `${lunchName} needs a half-full bar, at least 2 steps to go and a free sign space.` : null;
    const node = el('button', {
      class: `nrl-drills-drill nrl-spon-tile${on ? ' nrl-drills-on' : ''}${locked ? ' nrl-drills-locked' : ''}${o.signed ? ' nrl-spon-signed' : ''}`,
      attrs: { type: 'button', role: 'radio', 'aria-checked': String(on), 'data-sponsor': def.id,
        'data-sponsor-state': o.signed ? 'signed' : o.block?.reason ?? 'open', ...(locked ? { 'aria-disabled': 'true' } : {}) },
    },
    el('span', { class: 'nrl-drills-name', text: def.name }),
    el('span', { class: 'nrl-drills-effect', text: sponsorPayText(def, base), attrs: { 'data-sponsor-pays': '' } }),
    el('span', { class: 'nrl-spon-row nrl-spon-gag', text: SPONSOR_GAGS[def.id] }),
    ...(gives.perk ? [el('span', { class: 'nrl-spon-row nrl-spon-perk', text: gives.perk, attrs: { 'data-sponsor-perk': '' } })] : []),
    // The item and what it does, before the coach signs (#1014).
    ...(gives.gear ? [el('span', { class: 'nrl-spon-row nrl-spon-perk', text: gives.gear, attrs: { 'data-sponsor-gear': def.gear! } })] : []),
    ...(o.signed
      ? [el('span', { class: 'nrl-spon-row nrl-spon-state', attrs: { 'data-sponsor-signed': '' } },
        // A signed sponsor past the last sign space pays nothing and gives nothing until there is room.
        sponsorPerkOn(s, def.id) ? `Signed${paid ? ` · ${fmtMoney(paid)} this season` : ''}` : 'Signed. No sign space: no cash and no perk until the board has room'),
        el('span', { class: 'nrl-spon-row nrl-spon-manage', text: 'Manage sign ▸' })]
      : o.unlocked && !noBoard
        ? [el('span', { class: 'nrl-spon-row nrl-loop-balance' }, stepBar(o.steps, def.sitDowns), currencyAmount('snags', def.price, { suffix: ' next' }))]
        : []),
    ...(why ? [el('span', { class: 'nrl-drills-why', text: why, attrs: { 'data-sponsor-why': '' } })] : []),
    ...(lunch ? [el('span', { class: 'nrl-spon-row nrl-spon-note', text: lunch, attrs: { 'data-sponsor-lunch': '' } })] : []));
    node.addEventListener('click', () => {
      selected = def.id;
      message = '';
      render();
      if (o.signed && !drop.disabled) drop.focus();
    });
    if (lunchBy === undefined) return node;
    const view = button('View lunch offer', () => {
      selected = def.id;
      openMissionsScreen(() => openSponsorsScreen(), { label: SPONSORS_TITLE, offer: 'longLunch' });
    }, { class: 'nrl-btn-outline' });
    view.setAttribute('data-sponsor-lunch-offer', def.id);
    return el('div', { class: 'nrl-spon-invited' }, node, view);
  }

  function renderInfo(s: GameState): void {
    const season = sponsorSeasonPaid(s);
    const signed = s.clubLoop.sponsors.signed;
    const weekly = sponsorWeeklyText(s);
    info.replaceChildren(
      el('p', { class: 'nrl-sup-mick', text: SPONSORS_MICK }),
      el('h3', { class: 'nrl-sup-h', text: 'The board' }),
      ...signSpaceLines(s).map((t, i) => el('p', { class: 'nrl-sup-line', text: t, attrs: i === 0 ? { 'data-sponsors-spaces': '' } : { 'data-sponsors-board': '' } })),
      el('h3', { class: 'nrl-sup-h', text: 'Snags' }),
      el('p', { class: 'nrl-sup-line nrl-sup-snags' }, el('span', { text: 'Bank ' }), currencyAmount('snags', s.clubLoop.snags, { attr: 'data-sponsors-snags' })),
      el('p', { class: 'nrl-sup-line', text: sitDownLine(s), attrs: { 'data-sponsors-week': '' } }),
      el('h3', { class: 'nrl-sup-h', text: 'What they bring' }),
      el('p', { class: 'nrl-sup-line', attrs: { 'data-sponsors-paid': '' } },
        // A sign taken down (#1062) keeps what it paid on the season's total.
        signed.length || season.total ? `Signed sponsors have paid ${fmtMoney(season.total)} this season.` : 'Nobody\'s signed yet, so nobody\'s paid.'),
      ...(season.paid.length > 1 ? [el('ul', { class: 'nrl-sup-list', attrs: { 'data-sponsors-paid-list': '' } },
        ...season.paid.map(p => el('li', { text: `${SPONSORS[p.id].name}: ${fmtMoney(p.amount)}` })))] : []),
      // Big Reg's Smarts are paid with the week and show nowhere else.
      ...(weekly ? [el('p', { class: 'nrl-sup-line', text: `Each week the sponsors add ${weekly}.`, attrs: { 'data-sponsors-weekly': '' } })] : []),
      el('p', { class: 'nrl-sup-line nrl-spon-note', text: 'A signed sponsor stays signed until you take its sign down. It pays from the next match that kicks off, and its perk starts at once.' }));
  }

  function render(): void {
    const s = getState();
    if (!clubLoopOn(s)) return;
    const spaces = signSpaces(s);
    sub.replaceChildren(
      el('span', { class: 'nrl-num', text: spaces ? `${Math.min(s.clubLoop.sponsors.signed.length, spaces)} of ${plural(spaces, 'sign')} up` : 'No Sponsor Board' }),
      currencyAmount('snags', s.clubLoop.snags));
    renderInfo(s);
    const options = sponsorOptions(s);
    const base = clubMatchBase(s);
    const paid = new Map(sponsorSeasonPaid(s).paid.map(p => [p.id, p.amount]));
    const lunch = s.clubLoop.missions.offers.find(o => o.missionId === 'longLunch');
    const lunchBy = lunch ? offerLastWeek(s, lunch) : 0;
    const host = lunchBy >= s.week ? lunchOfferSponsor(lunch?.why) : null;
    list.replaceChildren(
      ...(spaces ? [] : [el('p', { class: 'nrl-spon-noboard', text: NO_BOARD_TEXT, attrs: { 'data-sponsors-noboard': '' } })]),
      ...options.map(o => tile(o, s, base, paid.get(o.sponsor.id), o.sponsor.id === host && !o.signed ? lunchBy : undefined)));
    const picked = selected ? options.find(o => o.sponsor.id === selected) : undefined;
    const held = sitDownHeldProblem(s);
    const open = picked && !picked.block;
    summary.replaceChildren(...(picked && open ? [
      el('span', { class: 'nrl-drills-sumline' }, el('span', { class: 'nrl-drills-sumlabel', text: 'Price ' }), currencyAmount('snags', picked.sponsor.price)),
      el('span', { class: 'nrl-drills-sumline', attrs: { 'data-sponsors-left': '' } }, el('span', { class: 'nrl-drills-sumlabel', text: 'Left after ' }),
        currencyAmount('snags', Math.max(0, s.clubLoop.snags - picked.sponsor.price))),
      el('span', { class: 'nrl-drills-sumline nrl-num', attrs: { 'data-sponsors-after': '' } },
        `${picked.steps} of ${picked.sponsor.sitDowns} → ${picked.steps + 1} of ${picked.sponsor.sitDowns}${picked.steps + 1 >= picked.sponsor.sitDowns ? ' · signs' : ''}`),
    ] : picked ? [el('span', { class: 'nrl-drills-sumlabel', text: picked.sponsor.name })]
      : [el('span', { class: 'nrl-drills-sumlabel', text: 'One sit-down a week. Pick a sponsor.' })]));
    const dropHeld = picked?.signed ? signDownHeldProblem(s) : null;
    const why = picked?.signed ? dropHeld?.message ?? SPONSOR_SIGNED_LINES[picked.sponsor.id]
      : picked?.block?.reason === 'no-board' ? NO_BOARD_TEXT
        : (open ? held?.message : null) ?? (picked ? sponsorWhyText(s, picked) : null);
    sit.disabled = !open || !!held;
    // A signed sponsor picked: TAKE SIGN DOWN in SIT DOWN's place (#1062).
    sit.hidden = !spaces || !!picked?.signed;
    build.hidden = !!spaces;
    drop.hidden = !picked?.signed;
    drop.disabled = !!dropHeld;
    status.textContent = message || (why ?? '');
    status.classList.toggle('nrl-drills-warn', !!message || !!dropHeld || (!!why && !picked?.signed));
  }

  function review(): void {
    if (!selected) return;
    const captured = captureSitDownPreview(selected);
    if (!captured.ok) { message = captured.message; render(); return; }
    openConfirm(captured.preview);
  }

  /** What the sponsor pays and gives, on the step that signs. */
  function signLines(p: SitDownPreview): HTMLElement[] {
    if (!p.signs) return [];
    const base = clubMatchBase(getState());
    // The gear it hands over, by name and effect; the store's perk is that pair of boots, so one line says both.
    const item = p.signs.gear ? gearDef(p.signs.gear) : null;
    const perk = item && p.signs.perk.kind === 'boots' ? null : sponsorPerkText(p.signs.perk);
    return [
      el('div', { class: 'nrl-drills-dline', attrs: { 'data-sitdown-pays': '' } },
        el('span', { text: 'Pays' }), el('span', { class: 'nrl-num', text: p.signs.pay ? `${sponsorPayText(p.signs, base)}, from the next kick-off` : 'No cash' })),
      ...(perk ? [el('div', { class: 'nrl-drills-dline nrl-spon-gives', attrs: { 'data-sitdown-gives': '' } },
        el('span', { text: 'Gives' }), el('span', { text: perk }))] : []),
      ...(item ? [el('div', { class: 'nrl-drills-dline nrl-spon-gives', attrs: { 'data-sitdown-gear': item.id } },
        el('span', { text: 'Kit bag' }), el('span', { text: `${item.name}. ${item.effect}` }))] : []),
    ];
  }

  function previewLines(p: SitDownPreview, done: boolean): HTMLElement[] {
    return [
      el('div', { class: 'nrl-drills-dline', attrs: { 'data-sitdown-bar': '' } },
        el('span', { text: 'The bar' }),
        el('span', { class: 'nrl-num' }, `${p.stepsBefore} of ${p.sitDowns} → ${p.stepsAfter} of ${p.sitDowns}`,
          // The step that signs says so on the bar, so what it pays and gives fit under it on a phone.
          ...(p.signs ? [el('span', { class: 'nrl-pos', text: done ? ' · signed' : ' · signs them', attrs: { 'data-sitdown-signs': '' } })] : []))),
      // The price and what is left share a row.
      el('div', { class: 'nrl-drills-dline' }, el('span', { text: done ? 'Paid' : 'Price' }),
        el('span', { class: 'nrl-loop-balance' }, currencyAmount('snags', p.price),
          el('span', { class: 'nrl-drills-sumlabel', text: done ? 'Bank' : 'Left after' }), currencyAmount('snags', p.snagsAfter, { attr: 'data-sitdown-left' }))),
      ...signLines(p),
    ];
  }

  function openConfirm(preview: SitDownPreview, notice = ''): void {
    const def = SPONSORS[preview.sponsorId];
    const note = el('p', { class: `nrl-drills-status${notice ? ' nrl-drills-warn' : ''}`, text: notice, attrs: { role: 'status', 'data-sitdown-confirm-status': '' } });
    const confirm = button('Confirm', () => {
      const result = confirmSitDown(preview);
      if (result.ok) {
        message = '';
        closeModal();
        render();
        openApplied(result.preview);
        return;
      }
      if (result.reason === 'changed') { openConfirm(result.preview, result.message); return; }
      closeModal();
      message = result.message;
      render();
    }, { class: 'nrl-btn-primary' });
    confirm.setAttribute('data-sitdown-confirm', '');
    const cancel = button('Cancel', () => closeModal(), { class: 'nrl-btn-outline' });
    cancel.setAttribute('data-sitdown-cancel', '');
    openModal(el('div', { class: 'nrl-drills-dialog', attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': `Sit down with ${def.name}`, 'data-sitdown-dialog': '' } },
      el('h2', { text: `Sit down with ${def.name}?` }),
      el('div', { class: 'nrl-drills-dlist' }, ...previewLines(preview, false)),
      note,
      el('div', { class: 'nrl-drills-actions' }, cancel, confirm)), { region: true, class: 'nrl-drills-modal' });
    confirm.focus();
  }

  function reviewDrop(): void {
    if (!selected) return;
    const captured = captureSignDownPreview(selected);
    if (!captured.ok) { message = captured.message; render(); return; }
    openDropConfirm(captured.preview);
  }

  /** Taking a sign down (#1062): what stops, that they can come back, the gear that stays, and the space. */
  function openDropConfirm(preview: SignDownPreview, notice = ''): void {
    const def = SPONSORS[preview.sponsorId];
    const note = el('p', { class: `nrl-drills-status${notice ? ' nrl-drills-warn' : ''}`, text: notice, attrs: { role: 'status', 'data-sponsor-drop-status': '' } });
    const confirm = button(SIGN_DOWN_COPY.confirm, () => {
      const result = confirmSignDown(preview);
      if (result.ok) {
        message = '';
        closeModal();
        render();
        return;
      }
      if (result.reason === 'changed') { openDropConfirm(result.preview, result.message); return; }
      closeModal();
      message = result.message;
      render();
    }, { class: 'nrl-btn-primary' });
    confirm.setAttribute('data-sponsor-drop-confirm', '');
    const cancel = button('Cancel', () => closeModal(), { class: 'nrl-btn-outline' });
    cancel.setAttribute('data-sponsor-drop-cancel', '');
    const title = SIGN_DOWN_COPY.title(def.name);
    openModal(el('div', { class: 'nrl-drills-dialog', attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': title, 'data-sponsor-drop-dialog': '' } },
      el('h2', { text: title }),
      el('div', { class: 'nrl-spon-drop-lines' }, ...signDownLines(preview).map(([key, text]) => el('p', { class: 'nrl-drills-status', text, attrs: { [`data-sponsor-drop-${key}`]: '' } }))),
      note,
      el('div', { class: 'nrl-drills-actions' }, cancel, confirm)), { region: true, class: 'nrl-drills-modal' });
    confirm.focus();
  }

  function openApplied(preview: SitDownPreview): void {
    const def = SPONSORS[preview.sponsorId];
    const done = button('Done', () => closeModal(), { class: 'nrl-btn-primary' });
    done.setAttribute('data-sitdown-done', '');
    const title = preview.signs ? `${def.name}: signed` : `${def.name}: ${preview.stepsAfter} of ${preview.sitDowns}`;
    openModal(el('div', { class: 'nrl-drills-dialog', attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': title, 'data-sitdown-applied': preview.signs ? 'signed' : 'step' } },
      el('h2', { text: title }),
      el('p', { class: 'nrl-drills-status', text: preview.signs ? SPONSOR_SIGNED_LINES[def.id] : STEP_LINE }),
      el('div', { class: 'nrl-drills-dlist' }, ...previewLines(preview, true)),
      el('div', { class: 'nrl-drills-actions' }, done)), { region: true, class: 'nrl-drills-modal' });
    done.focus();
  }

  const screen = el('div', { class: 'nrl-screen nrl-drills nrl-sponsors', attrs: { 'data-sponsors-screen': '' } },
    screenHead(SPONSORS_TITLE, { sub, controls: [sit, build, drop] }),
    bar,
    el('div', { class: 'nrl-drills-body nrl-spon-body' }, info, list));
  const off = bus.on('state:changed', () => { if (screen.isConnected) render(); });
  openScreen(screen, off, 'sponsors');
  render();
  return screen;
}

const SPONSORS_STYLE_ID = 'nrl-sponsors-styles';
function ensureSponsorsStyles(): void {
  if (typeof document === 'undefined' || document.getElementById(SPONSORS_STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = SPONSORS_STYLE_ID;
  style.textContent = SUPPORTERS_INFO_CSS + SPONSORS_CSS;
  document.head.appendChild(style);
}

/** The Supporters screen's left column, which this screen shares (its sheet may never have opened). */
const SUPPORTERS_INFO_CSS = `
.nrl-spon-info { min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 4px; padding-right: 4px; }
.nrl-spon-info .nrl-sup-mick { margin: 0; font-size: 0.8125rem; font-style: italic; color: var(--nrl-text-2); }
.nrl-spon-info .nrl-sup-h { margin: 6px 0 0; font-family: var(--nrl-f-num); font-size: 0.625rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--nrl-muted); font-weight: 700; }
.nrl-spon-info .nrl-sup-line { margin: 0; font-size: 0.8125rem; line-height: 1.3; color: var(--nrl-text); overflow-wrap: anywhere; }
.nrl-spon-info .nrl-sup-snags { display: flex; align-items: center; gap: 6px; }
.nrl-spon-info .nrl-sup-list { margin: 0; padding-left: 1.1em; font-size: 0.75rem; line-height: 1.3; color: var(--nrl-text-2); display: flex; flex-direction: column; gap: 2px; }
`;

/** The Drills screen's two columns: the board and the bank (scrolls), then the eight sponsors. */
export const SPONSORS_CSS = `
.nrl-spon-body { grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); }
.nrl-spon-invited { display: grid; gap: 4px; }
.nrl-spon-invited > .nrl-btn { justify-self: start; }
.nrl-spon-tile .nrl-spon-row, .nrl-spon-tile .nrl-drills-why { grid-column: 1 / -1; }
.nrl-spon-tile .nrl-drills-effect { white-space: nowrap; color: var(--nrl-text); font-family: var(--nrl-f-num); }
.nrl-spon-gag { font-size: 0.75rem; font-style: italic; color: var(--nrl-text-2); line-height: 1.25; }
.nrl-spon-perk { font-size: 0.75rem; line-height: 1.25; }
.nrl-spon-state { font-size: 0.75rem; font-weight: 700; color: var(--nrl-pos, var(--nrl-accent)); }
.nrl-spon-manage { justify-self: start; font-size: 0.8125rem; font-weight: 700; color: var(--nrl-accent); }
.nrl-spon-bar { display: inline-flex; align-items: center; gap: 6px; }
.nrl-spon-pips { display: inline-flex; gap: 2px; }
.nrl-spon-pips i { width: 10px; height: 6px; border-radius: 1px; box-shadow: inset 0 0 0 1px var(--nrl-outline, var(--nrl-line)); }
.nrl-spon-pips i.nrl-spon-pip-on { background: var(--nrl-accent); box-shadow: none; }
.nrl-drills-locked .nrl-spon-gag, .nrl-drills-locked .nrl-spon-perk { opacity: 0.55; }
.nrl-spon-noboard { margin: 0 0 2px; font-size: 0.8125rem; font-weight: 600; color: var(--nrl-neg); line-height: 1.3; flex: 0 0 auto; }
.nrl-spon-note { color: var(--nrl-text-2); font-size: 0.75rem; }
.nrl-spon-gives { align-items: baseline; }
.nrl-spon-gives > span:last-child { text-align: right; }
.nrl-sponsors .nrl-screen-tools > .nrl-btn[hidden] { display: none; }
.nrl-spon-drop-lines { display: flex; flex-direction: column; gap: 4px; }
.nrl-spon-drop-lines > p { margin: 0; }
`;
