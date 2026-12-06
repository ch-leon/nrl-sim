// src/ui/screens/missions.ts — the Missions screen (#999, docs/specs/club-loop-stage-3a.md:
// On screen). Opened from Squad's ⋯, beside Drills. It lists, in order: who is away and
// the week he is back for, with CALL HOME; the offers open now, each with its terms and
// the weeks left to take it, or why it can't be taken; the Skills Camp and Big Mick's two
// contests, each opening its existing screen; what else can turn up and how; and the
// last few receipts. Sending one is offer → player → the ask (the Bush Bus only) →
// confirm. Nothing on this screen works a number out: the confirm shows the preview
// captureMissionPreview took and hands it to confirmMission, and CALL HOME does the same
// with captureCallHomePreview and confirmCallHome. Cancel at any step spends nothing.
// Only in League careers with Card Week off (clubLoopOn).

import { bus } from '../../core/events';
import { getState, type GameState, type MissionReceipt, type Player } from '../../core/state';
import { CHALLENGE_EDITIONS, type ChallengeEditionId } from '../../data/individualChallengeRules';
import { MISSION_FIRST_WEEK, MISSION_IDS, MISSION_OFFER_RULES, missionCost, MISSIONS, type MissionDef, type MissionId } from '../../data/missions';
import { CLUB_CURRENCIES, FACILITY_CATALOG, type ClubCurrency } from '../../data/facility';
import { LUNCH_SPONSOR_IDS, SPONSORS } from '../../data/sponsors';
import { gearDef, type GearId } from '../../data/gear';
import { playerStars, starsForOverall, type PositionGroup } from '../../data/player';
import { clubLoopOn } from '../../systems/clubLoop';
import { eventOpportunities, type EventOpportunity } from '../../systems/eventOpportunities';
import {
  captureCallHomePreview, captureMissionPreview, confirmCallHome, confirmMission, missionHeldProblem,
} from '../../systems/missionCommit';
import { missionOfferLine, offerLastWeek, openMissionOffers } from '../../systems/missionOffers';
import {
  bushBusMaxAge, lunchOfferFor, MISSION_ASKS, missionBlockText, missionCandidates, missionGearBrought, missionGearOnOffer, missionOptionBlock,
  missionPrice, supporterGain,
  type CallHomePreview, type MissionPlayerBlock, type MissionPreview,
} from '../../systems/missions';
import { sponsorStepsPreview } from '../../systems/sponsors';
import { fmtSupporters } from '../../systems/supporters';
import { CURRENCY_LABEL } from '../../systems/drills';
import { clubReservations } from '../../systems/playerAvailability';
import { fmtMoney } from '../../utils/money';
import { balanceRow, currencyAmount, ensureLoopStyles } from '../clubLoop';
import { backButton, button, closeModal, el, openModal, openScreen, screenHead } from '../dom';
import { ensurePartsStyles, starsEl, starsLabel } from '../parts';
import { ensureDrillStyles } from './drills';
import { openIndividualChallenge } from './individualChallenges';
import { openKitBagScreen } from './kitBag';
import { openSkillsCamp } from './playerAssignments';
import { ensureScreenStyles, posShort } from './recruit';

// ── What the screen shows (pure: the tests read it) ─────────────────────────

/** The groups the Bush Bus can be asked for, as the ask step and the confirm name them. */
export const ASK_LABEL: Readonly<Record<PositionGroup, string>> = { forwards: 'Forwards', halves: 'Halves', hooker: 'Hooker', 'outside-backs': 'Outside backs' };
const ASK_ONE: Readonly<Record<PositionGroup, string>> = { forwards: 'A forward', halves: 'A half', hooker: 'A hooker', 'outside-backs': 'An outside back' };

const weeksText = (n: number): string => `${n} week${n === 1 ? '' : 's'}`;

/** Who is away on a mission now, and the week he is back for. */
export interface AwayView { missionId: MissionId; mission: string; playerId: string; playerName: string; backWeek: number }

export interface OfferView {
  missionId: MissionId;
  name: string;
  /** Mick's line, as the News line had it. */
  line: string;
  /** "One of your best nine", or for The Long Lunch "Your best player". */
  who: string;
  away: string;
  /** Smarts for the bus, Snags for a lunch; null when free. */
  price: { currency: ClubCurrency; amount: number } | null;
  back: string;
  /** "Week 9 · 3 weeks left", or "This week · last chance". */
  takeBy: string;
  /** Why it can't be taken now, or null. */
  why: string | null;
}

export interface EventRowView { id: ChallengeEditionId | 'skills-camp'; name: string; detail: string }
export interface MoreView { missionId: MissionId; name: string; how: string; terms: string; needs: string | null; missing: boolean }
interface ReceiptView { text: string; gearId: GearId | null }

export interface MissionsView {
  away: AwayView | null;
  offers: OfferView[];
  events: EventRowView[];
  more: MoreView[];
  receipts: ReceiptView[];
}

const stepsText = (n: number): string => `${n} step${n === 1 ? '' : 's'}`;

/** What a mission asks for in who goes. */
const whoText = (mission: MissionDef): string => (mission.who === 'best' ? 'Your best player' : 'One of your best nine');

/** The first currency a price is in (a mission is priced in one), or null when it is free. */
function priceOf(cost: Readonly<Record<ClubCurrency, number>>): { currency: ClubCurrency; amount: number } | null {
  const currency = CLUB_CURRENCIES.find(c => cost[c] > 0);
  return currency ? { currency, amount: cost[currency] } : null;
}

/** The Long Lunch's steps as the offer and the confirm say them: "2 steps with Bolts & All Hardware (3 of 5 → 5 of 5 · signs)". */
export function lunchText(r: Extract<MissionPreview['reward'], { kind: 'sponsorProgress' }>): string {
  return `${stepsText(r.steps)} with ${SPONSORS[r.sponsorId].name} (${r.stepsBefore} of ${r.sitDowns} → ${r.stepsAfter} of ${r.sitDowns}${r.signs ? ' · signs' : ''})`;
}

/**
 * Show and Tell's supporters as the offer and the confirm say them: "+90 supporters
 * (1,290 → 1,380 · The Hill Has Regulars, +20 Snags)", then Nan's Scarf and what it
 * does while the club doesn't own it (#1013).
 */
export function supportersText(r: Omit<Extract<MissionPreview['reward'], { kind: 'supporters' }>, 'kind'>): string {
  const reached = r.milestones.length ? ` · ${r.milestones.map(m => m.name).join(', ')}, +${r.gift} Snags` : '';
  const gear = r.gear ? ` and ${gearDef(r.gear).name}. ${gearDef(r.gear).effect}` : '';
  return `+${fmtSupporters(r.amount)} supporters (${fmtSupporters(r.supportersBefore)} → ${fmtSupporters(r.supportersAfter)}${reached})${gear}`;
}

/** What a mission brings back, before anyone is picked. */
function backText(mission: MissionDef, state: GameState): string {
  if (mission.reward.kind === 'cash') return fmtMoney(mission.reward.amount);
  // Show and Tell (#1001): the supporters it would add as the club stands, milestones included, and the scarf while it's on offer.
  if (mission.reward.kind === 'supporters')
    return supportersText({ ...supporterGain(state, mission.reward.amount), gear: missionGearOnOffer(state, mission.id) });
  if (mission.reward.kind === 'sponsorProgress') {
    // The steps the open offer would add as the club stands, by the sit-down's own rule; with no offer, the catalogue's.
    const sponsorId = lunchOfferFor(state);
    if (!sponsorId) return `${stepsText(mission.reward.steps)} with the sponsor that asks`;
    const bar = sponsorStepsPreview(state, sponsorId, mission.reward.steps);
    return lunchText({ kind: 'sponsorProgress', sponsorId, steps: bar.stepsAfter - bar.stepsBefore, ...bar });
  }
  const young = bushBusMaxAge(state);
  return `A recruit in the position you pick${young === null ? '' : `, ${young} or under`}`;
}

/** The mission out now, from the one list of who is away. */
export function awayView(state: GameState): AwayView | null {
  const out = clubLoopOn(state) ? state.clubLoop.missions.out : null;
  if (!out || out.season !== state.season) return null;
  const trip = clubReservations(state).find(r => r.playerId === out.playerId && r.title === MISSIONS[out.missionId].name);
  return { missionId: out.missionId, mission: MISSIONS[out.missionId].name, playerId: out.playerId, playerName: out.playerName,
    backWeek: (trip?.lastWeek ?? state.week + out.weeksToGo - 1) + 1 };
}

/** The calendar count the career is on, to put a receipt's counts into weeks. */
const calendarCount = (state: GameState): number => state.competitions?.calendar?.elapsedIntervals ?? 0;

/** One receipt as a line: "Open the New Roundabout · Jake Smith · back Week 7 with $3,000". */
export function receiptText(state: GameState, r: MissionReceipt): string {
  return receiptView(state, r).text;
}

function receiptView(state: GameState, r: MissionReceipt): ReceiptView {
  const when = r.season === state.season ? `Week ${state.week - (calendarCount(state) - r.backAt)}` : `Season ${r.season}`;
  const what = r.calledHome || !r.reward ? 'called home, came back with nothing'
    : r.reward.kind === 'cash' ? `came back with ${fmtMoney(r.reward.amount)}`
    : r.reward.kind === 'sponsorProgress' ? `moved ${SPONSORS[r.reward.sponsorId].name} ${stepsText(r.reward.steps)}`
    : r.reward.kind === 'supporters' ? `came back with +${fmtSupporters(r.reward.amount)} supporters`
    : `came back with a recruit, ${r.reward.playerName}`;
  // The scarf is kept in the kit bag, not on the receipt (#1013); the receipt line still says it came back.
  const gearId = missionGearBrought(state, r);
  const text = `${MISSIONS[r.missionId].name} · ${r.playerName} · ${when} · ${what}${gearId ? ` and ${gearDef(gearId).name}` : ''}`;
  return { text, gearId };
}

/** How each mission turns up (MISSION_OFFER_RULES, and #996's long-injury trigger). */
const HOW: Readonly<Record<MissionId, string>> = {
  roundabout: 'Turns up now and then.',
  bushBus: 'Turns up now and then, or when someone’s out for three weeks or more.',
  longLunch: `From Week ${MISSION_FIRST_WEEK}, ${LUNCH_SPONSOR_IDS.map(id => SPONSORS[id].name).join(', ')} can each ask once. Get their bar at least half full with 2 or more steps to go and keep a sign space free. There are at least ${MISSION_OFFER_RULES.longLunch.gapWeeks} weeks between lunch offers.`,
  showAndTell: `Can turn up the week after an outreach day, from Week ${MISSION_FIRST_WEEK}.`,
};

/** The last few receipts shown. */
export const RECEIPTS_SHOWN = 5;

/** Everything the screen lists, as it stands on `state`. */
export function missionsView(state: GameState): MissionsView {
  const held = missionHeldProblem(state);
  const offers = openMissionOffers(state).map((offer): OfferView => {
    const mission = MISSIONS[offer.missionId];
    const block = missionOptionBlock(state, mission.id);
    const last = offerLastWeek(state, offer);
    const left = last - state.week + 1;
    return {
      missionId: mission.id, name: mission.name, line: missionOfferLine(offer), who: whoText(mission),
      away: weeksText(mission.weeks), price: priceOf(missionPrice(state, mission.id)), back: backText(mission, state),
      takeBy: `Week ${last} · ${left === 1 ? 'last chance' : `${weeksText(left)} left`}`,
      why: block ? missionBlockText(block) : held?.message ?? null,
    };
  });
  const m = state.clubLoop.missions;
  const busy = new Set<MissionId>([...m.offers.map(o => o.missionId), ...(m.out ? [m.out.missionId] : [])]);
  const more = MISSION_IDS.filter(id => !busy.has(id)).map((id): MoreView => {
    const mission = MISSIONS[id];
    const price = priceOf(missionCost(id));
    // A lunch costs what one sit-down with its sponsor does, so the catalogue has no one price for it.
    const terms = mission.reward.kind === 'sponsorProgress'
      ? `Your best player, ${weeksText(mission.weeks)} away · the Snags of one sit-down · ${stepsText(mission.reward.steps)} of that sponsor’s bar`
      : `${weeksText(mission.weeks)} away · ${price ? `${price.amount} ${CURRENCY_LABEL[price.currency]}` : 'free'} · ${mission.reward.kind === 'cash' ? fmtMoney(mission.reward.amount)
        : mission.reward.kind === 'supporters' ? `+${fmtSupporters(mission.reward.amount)} supporters` : 'a recruit'}`;
    const missing = !!mission.building && !state.facilities.some(f => f.defId === mission.building);
    return { missionId: id, name: mission.name, how: HOW[id], terms,
      needs: mission.building ? `${missing ? 'Needs a' : 'In place:'} ${FACILITY_CATALOG[mission.building].name}.` : null,
      missing };
  });
  // The camp and the two contests: the Events list's own rows, each opening its own screen.
  const ids = new Set<string>(['skills-camp', ...Object.keys(CHALLENGE_EDITIONS)]);
  const events = eventOpportunities(state).filter((e): e is EventOpportunity & { id: EventRowView['id'] } => ids.has(e.id))
    .map(e => ({ id: e.id, name: e.name, detail: e.detail }));
  return { away: awayView(state), offers, events, more,
    receipts: m.log.slice(-RECEIPTS_SHOWN).reverse().map(r => receiptView(state, r)) };
}

/** The Bush Bus's recruit as the confirm says it: "A forward, about ★★★½, give or take · 21 or under". Never who. */
export function rewardText(preview: MissionPreview): string {
  const r = preview.reward;
  if (r.kind === 'cash') return fmtMoney(r.amount);
  if (r.kind === 'sponsorProgress') return lunchText(r);
  if (r.kind === 'supporters') return supportersText(r);
  return `${ASK_ONE[r.group]}, about ${starsLabel(starsForOverall(r.rating.target)).toLowerCase()}, give or take${r.maxAge === null ? '' : ` · ${r.maxAge} or under`}`;
}

/** The Events list's mission rows (#999): each open offer with the weeks left, and whoever is out. */
export function missionEventRows(state: GameState): { key: string; name: string; detail: string; offerId?: MissionId }[] {
  // A raw older save read before migration has no missions part: nothing to list.
  if (!clubLoopOn(state) || !state.clubLoop?.missions) return [];
  const view = missionsView(state);
  return [
    ...(view.away ? [{ key: `away:${view.away.missionId}`, name: view.away.mission, detail: `${view.away.playerName} is away · back Week ${view.away.backWeek}` }] : []),
    ...view.offers.map(o => ({ key: `offer:${o.missionId}`, name: o.name, detail: `On offer · take it by ${o.takeBy}${o.why ? ` · ${o.why}` : ''}`, offerId: o.missionId })),
  ];
}

// ── The screen ──────────────────────────────────────────────────────────────

/** Open the Missions screen. Returns null (opening nothing) outside the club loop. */
export function openMissionsScreen(back?: () => void, from?: { label: string; offer: MissionId }): HTMLElement | null {
  if (!clubLoopOn(getState())) return null;
  ensureScreenStyles();
  ensureLoopStyles();
  ensurePartsStyles();
  ensureDrillStyles(); // the confirm is the Drills dialog
  ensureMissionStyles();

  let message = '';
  const sub = el('div', { class: 'nrl-screen-sub nrl-drills-bank' });
  const status = el('p', { class: 'nrl-drills-status nrl-missions-status', attrs: { role: 'status', 'data-missions-status': '' } });
  const left = el('div', { class: 'nrl-missions-col' });
  const right = el('div', { class: 'nrl-missions-col' });

  const section = (title: string, attr: string, ...rows: Node[]): HTMLElement =>
    el('section', { class: 'nrl-missions-section', attrs: { [attr]: '' } }, el('h3', { class: 'nrl-missions-h', text: title }), ...rows);
  const empty = (text: string): HTMLElement => el('p', { class: 'nrl-missions-empty', text });
  const term = (label: string, attr: string, ...value: (Node | string)[]): HTMLElement =>
    el('span', { class: 'nrl-missions-term', attrs: { [attr]: '' } }, el('span', { class: 'nrl-missions-label', text: label }), el('span', { class: 'nrl-missions-value' }, ...value));

  function offerCard(o: OfferView, snags: number): HTMLElement {
    const send = button('Send someone', () => pickPlayer(o.missionId), { class: 'nrl-btn-primary nrl-missions-send' });
    send.setAttribute('data-mission-send', o.missionId);
    send.disabled = !!o.why;
    return el('article', { class: `nrl-missions-card${o.why ? ' nrl-missions-blocked' : ''}`, attrs: {
      'data-mission-offer': o.missionId, ...(from?.offer === o.missionId ? { tabindex: '-1', 'aria-label': o.name } : {}),
    } },
      el('div', { class: 'nrl-missions-top' }, el('span', { class: 'nrl-missions-name', text: o.name }), send),
      el('p', { class: 'nrl-missions-line', text: o.line }),
      el('div', { class: 'nrl-missions-terms' },
        term('Who', 'data-term-who', o.who),
        term('Away', 'data-term-away', o.away),
        term('Price', 'data-term-price', ...(o.price ? [currencyAmount(o.price.currency, o.price.amount)] : ['Free'])),
        ...(o.price?.currency === 'snags' ? [term('In bank', 'data-term-bank', currencyAmount('snags', snags))] : []),
        term('Brings back', 'data-term-back', o.back),
        term('Take it by', 'data-term-by', o.takeBy)),
      ...(o.why ? [el('p', { class: 'nrl-missions-why', text: o.why, attrs: { 'data-mission-why': '' } })] : []));
  }

  function awayCard(a: AwayView): HTMLElement {
    const call = button('Call home', () => callHome(), { class: 'nrl-btn-outline nrl-missions-call' });
    call.setAttribute('data-mission-call-home', '');
    return el('article', { class: 'nrl-missions-card', attrs: { 'data-mission-away': a.playerId } },
      el('div', { class: 'nrl-missions-top' }, el('span', { class: 'nrl-missions-name', text: a.playerName }), call),
      el('p', { class: 'nrl-missions-line', text: a.mission }),
      el('p', { class: 'nrl-missions-line', text: `Back for Week ${a.backWeek}`, attrs: { 'data-mission-back': '' } }));
  }

  function eventRow(e: EventRowView): HTMLElement {
    const open = button('Open', () => {
      const opener = (): HTMLElement | null => document.querySelector<HTMLElement>(`[data-missions-event="${e.id}"]`)?.querySelector<HTMLElement>('.nrl-btn') ?? null;
      if (e.id === 'skills-camp') openSkillsCamp(opener);
      else openIndividualChallenge(e.id, opener);
    }, { class: 'nrl-btn-outline' });
    open.setAttribute('aria-haspopup', 'dialog');
    open.setAttribute('aria-label', `Open ${e.name}`);
    return el('div', { class: 'nrl-missions-row', attrs: { 'data-missions-event': e.id } },
      el('span', { class: 'nrl-missions-who' }, el('span', { class: 'nrl-missions-name', text: e.name }), el('span', { class: 'nrl-missions-line', text: e.detail })),
      open);
  }

  function receiptRow({ text, gearId }: ReceiptView): HTMLElement {
    return el('div', { class: 'nrl-missions-receipt', attrs: { 'data-mission-receipt': '' } },
      el('span', { text }),
      ...(gearId ? [button('View gear', () => {
        openKitBagScreen({ gearId, backLabel: 'Missions', back: () => openMissionsScreen(back, from) });
      }, { class: 'nrl-btn-outline' })] : []));
  }

  function render(): void {
    const s = getState();
    if (!clubLoopOn(s)) return;
    const view = missionsView(s);
    sub.replaceChildren(el('span', { class: 'nrl-drills-bank-label', text: 'Bank ' }), balanceRow(s.clubLoop));
    status.textContent = message;
    status.classList.toggle('nrl-drills-warn', !!message);
    const selected = view.offers.find(o => o.missionId === from?.offer);
    const offers = selected ? [selected, ...view.offers.filter(o => o !== selected)] : view.offers;
    const onOffer = section('On offer', 'data-missions-offers', ...(offers.length ? offers.map(o => offerCard(o, s.clubLoop.snags))
      : [empty('No jobs on. They turn up when they turn up; you can’t go looking.')]));
    const away = section('Away now', 'data-missions-away', ...(view.away ? [awayCard(view.away)]
      : [empty('Nobody’s away. The whole squad’s home eating the oranges.')]));
    left.replaceChildren(...(selected ? [onOffer, away] : [away, onOffer]));
    right.replaceChildren(
      section('Camp and contests', 'data-missions-events', ...(view.events.length ? view.events.map(eventRow) : [empty('Nothing on the calendar this season.')])),
      section('Could turn up', 'data-missions-more', ...(view.more.length ? view.more.map(m => el('div', { class: 'nrl-missions-row nrl-missions-more', attrs: { 'data-missions-more-row': m.missionId } },
        el('span', { class: 'nrl-missions-who' }, el('span', { class: 'nrl-missions-name', text: m.name }),
          el('span', { class: 'nrl-missions-line', text: `${m.how} ${m.terms}.` }),
          ...(m.needs ? [el('span', { class: `nrl-missions-line${m.missing ? ' nrl-missions-needs' : ''}`, text: m.needs, attrs: m.missing ? { 'data-mission-needs': '' } : {} })] : [])))) : [empty('Every job’s on offer or out.')])),
      section('Receipts', 'data-missions-receipts', ...(view.receipts.length ? view.receipts.map(receiptRow)
        : [empty('Nobody’s been anywhere yet.')])));
  }

  /** Close the step's dialog and say why on the screen. Nothing was spent. */
  function stop(text: string): void {
    closeModal();
    message = text;
    render();
  }

  const dialog = (label: string, attr: string, ...children: Node[]): HTMLElement =>
    el('div', { class: 'nrl-drills-dialog nrl-missions-dialog', attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': label, [attr]: '' } }, ...children);
  const cancelButton = (): HTMLButtonElement => {
    const cancel = button('Cancel', () => closeModal(), { class: 'nrl-btn-outline' });
    cancel.setAttribute('data-mission-cancel', '');
    return cancel;
  };

  /** Step one: who goes. Everyone in the squad, those who can go first; the rest say why not. */
  function pickPlayer(missionId: MissionId): void {
    message = '';
    const mission = MISSIONS[missionId];
    const candidates = missionCandidates(getState(), missionId);
    const free = candidates.filter(c => !c.block);
    const row = (player: Player, block: MissionPlayerBlock | null): HTMLElement => {
      const b = el('button', { class: `nrl-drills-player nrl-missions-player${block ? ' nrl-drills-blocked' : ''}`,
        attrs: { type: 'button', 'data-mission-player': player.id, ...(block ? { 'aria-disabled': 'true', 'data-mission-block': block.reason } : {}) } },
      el('span', { class: 'nrl-drills-who' }, el('span', { class: 'nrl-drills-pname', text: player.name }),
        el('span', { class: 'nrl-drills-pos' }, `${posShort(player.position)} · ${player.age} · `, starsEl(playerStars(player), { size: 10 }))),
      block ? el('span', { class: 'nrl-drills-why', text: missionBlockText(block), attrs: { 'data-mission-player-why': '' } })
        : el('span', { class: 'nrl-missions-pick', text: 'Pick ▸' }));
      b.addEventListener('click', () => {
        if (block) return;
        if (mission.reward.kind === 'recruit') pickAsk(missionId, player);
        else review(missionId, player.id, null);
      });
      return b;
    };
    openModal(dialog(`Who goes on ${mission.name}`, 'data-mission-pick',
      // The heading and its line side by side, so the list keeps three rows on a short phone at large text.
      el('div', { class: 'nrl-missions-dhead' }, el('h2', { text: 'Who goes?' }),
        el('p', { class: 'nrl-scouts-line', text: `${mission.name}: ${weeksText(mission.weeks)} away from this week. ${mission.who === 'best' ? 'They asked for your best player, and nobody else.' : 'Only your best nine will do.'}` })),
      el('div', { class: 'nrl-drills-dlist' },
        ...(free.length ? [] : [el('p', { class: 'nrl-drills-none', text: 'Nobody can go right now.' })]),
        ...[...free, ...candidates.filter(c => c.block)].map(c => row(c.player, c.block))),
      el('div', { class: 'nrl-drills-actions' }, cancelButton())), { region: true, class: 'nrl-drills-modal' });
  }

  /** Step two, the Bush Bus only: what the bus is looking for. */
  function pickAsk(missionId: MissionId, player: Player): void {
    openModal(dialog('What the bus is looking for', 'data-mission-ask',
      el('h2', { text: 'What are we after?' }),
      el('p', { class: 'nrl-scouts-line', text: `${player.name} comes home with one recruit in the position you pick. Who he is, you find out when the bus gets back.` }),
      el('div', { class: 'nrl-missions-asks' }, ...MISSION_ASKS.map(group => {
        const b = button(ASK_LABEL[group], () => review(missionId, player.id, group), { class: 'nrl-btn-outline' });
        b.setAttribute('data-mission-ask-group', group);
        return b;
      })),
      el('div', { class: 'nrl-drills-actions' }, cancelButton())), { region: true, class: 'nrl-drills-modal' });
  }

  /** Step three: the preview the rules took, then Confirm. */
  function review(missionId: MissionId, playerId: string, ask: PositionGroup | null): void {
    const captured = captureMissionPreview(missionId, playerId, ask);
    if (!captured.ok) { stop(captured.message); return; }
    openConfirm(captured.preview);
  }

  function openConfirm(preview: MissionPreview, notice = ''): void {
    const mission = MISSIONS[preview.missionId];
    const paid = priceOf(preview.cost);
    const note = el('p', { class: `nrl-drills-status${notice ? ' nrl-drills-warn' : ''}`, text: notice, attrs: { role: 'status', 'data-mission-confirm-status': '' } });
    const go = button('Send him', () => {
      const result = confirmMission(preview);
      if (result.ok) {
        closeModal();
        message = '';
        render();
        bus.emit('ui:notify', { text: `${result.preview.playerName} is off: ${mission.name}. Back for Week ${result.preview.backWeek}.`, kind: 'success' });
        return;
      }
      // Something moved since the preview: nothing was spent; confirm the new one or cancel.
      if (result.reason === 'changed') { openConfirm(result.preview, result.message); return; }
      stop(result.message);
    }, { class: 'nrl-btn-primary' });
    go.setAttribute('data-mission-confirm', '');
    const line = (label: string, attr: string, ...value: (Node | string)[]): HTMLElement =>
      el('div', { class: 'nrl-missions-cline', attrs: { [attr]: '' } }, el('span', { class: 'nrl-drills-sumlabel', text: label }), el('span', { class: 'nrl-missions-cvalue' }, ...value));
    openModal(dialog(`Send ${preview.playerName}`, 'data-mission-dialog',
      el('h2', { text: `Send ${preview.playerName}?` }),
      el('div', { class: 'nrl-drills-dlist nrl-missions-clist' },
        line('Job', 'data-confirm-mission', mission.name),
        line('Misses', 'data-confirm-matches', ...(preview.matches.length
          ? preview.matches.map(m => el('span', { class: 'nrl-missions-match', text: `Week ${m.week} · ${m.label}`, attrs: { 'data-confirm-match': m.id } }))
          : ['No matches'])),
        line('Back for', 'data-confirm-back', `Week ${preview.backWeek}`),
        // The price and the Smarts left share a line, so a short phone at large text shows every line at once.
        // A lunch and Show and Tell are priced in Snags, so their line counts Snags.
        line('Price', 'data-confirm-price', ...(paid ? [currencyAmount(paid.currency, paid.amount)] : ['Free']),
          el('span', { class: 'nrl-missions-left', attrs: { 'data-confirm-left': '' } }, '· ', currencyAmount(paid?.currency ?? 'smarts', preview.balanceAfter[paid?.currency ?? 'smarts']), ' left')),
        line('Brings back', 'data-confirm-reward', ...(preview.reward.kind === 'recruit'
          ? [`${ASK_ONE[preview.reward.group]}, about `, starsEl(starsForOverall(preview.reward.rating.target), { size: 12 }), `, give or take${preview.reward.maxAge === null ? '' : ` · ${preview.reward.maxAge} or under`}`]
          : [rewardText(preview)]))),
      note,
      el('div', { class: 'nrl-drills-actions' }, cancelButton(), go)), { region: true, class: 'nrl-drills-modal' });
    go.focus();
  }

  /** CALL HOME: its own confirm. Back for the next match, nothing comes back, the Smarts stay spent. */
  function callHome(): void {
    message = '';
    const captured = captureCallHomePreview();
    if (!captured.ok) { stop(captured.message); return; }
    openCallHome(captured.preview);
  }

  function openCallHome(preview: CallHomePreview, notice = ''): void {
    const note = el('p', { class: `nrl-drills-status${notice ? ' nrl-drills-warn' : ''}`, text: notice, attrs: { role: 'status', 'data-mission-confirm-status': '' } });
    const go = button('Call him home', () => {
      const result = confirmCallHome(preview);
      if (result.ok) { closeModal(); message = ''; render(); return; }
      if (result.reason === 'changed') { openCallHome(result.preview, result.message); return; }
      stop(result.message);
    }, { class: 'nrl-btn-primary' });
    go.setAttribute('data-mission-call-confirm', '');
    const line = (label: string, attr: string, ...value: (Node | string)[]): HTMLElement =>
      el('div', { class: 'nrl-missions-cline', attrs: { [attr]: '' } }, el('span', { class: 'nrl-drills-sumlabel', text: label }), el('span', { class: 'nrl-missions-cvalue' }, ...value));
    openModal(dialog(`Call ${preview.playerName} home`, 'data-mission-call-dialog',
      el('h2', { text: `Call ${preview.playerName} home?` }),
      el('p', { class: 'nrl-scouts-line', text: `He’s back for the next match and comes home with nothing. ${MISSIONS[preview.missionId].name} is off.` }),
      el('div', { class: 'nrl-drills-dlist nrl-missions-clist' },
        line('Back for', 'data-call-back', `Week ${preview.backWeek}`),
        line('Brings back', 'data-call-reward', 'Nothing'),
        preview.snagsPaid
          ? line('Snags', 'data-call-snags', currencyAmount('snags', preview.snagsPaid),
            preview.missionId === 'longLunch' ? ' paid, not refunded. That sponsor’s lunch is used up' : ' paid, not refunded')
          : line('Smarts', 'data-call-smarts', ...(preview.smartsPaid ? [currencyAmount('smarts', preview.smartsPaid), ' paid, not refunded'] : ['None paid']))),
      note,
      el('div', { class: 'nrl-drills-actions' }, cancelButton(), go)), { region: true, class: 'nrl-drills-modal' });
    go.focus();
  }

  const lead = back ? [backButton(from?.label ?? 'Squad', back)] : [];
  const screen = el('div', { class: 'nrl-screen nrl-missions', attrs: { 'data-missions-screen': '' } },
    screenHead('Missions', { lead, sub }),
    status,
    el('div', { class: 'nrl-missions-body' }, left, right));
  const off = bus.on('state:changed', () => { if (screen.isConnected) render(); });
  openScreen(screen, off, 'squad');
  render();
  if (from) screen.querySelector<HTMLElement>(`[data-mission-offer="${from.offer}"]`)?.focus();
  return screen;
}

const MISSIONS_STYLE_ID = 'nrl-missions-styles';
function ensureMissionStyles(): void {
  if (typeof document === 'undefined' || document.getElementById(MISSIONS_STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = MISSIONS_STYLE_ID;
  style.textContent = MISSIONS_CSS;
  document.head.appendChild(style);
}

/**
 * Two columns on a phone on its side (away and offers; the camp, what else and the
 * receipts), each scrolling on its own, so who is away and the offers stay in sight; one
 * column on anything narrower. The header holds still. Every term wraps rather than
 * cuts: a phone at large text reads each one whole.
 */
export const MISSIONS_CSS = `
.nrl-missions-body { flex: 1 1 auto; min-height: 0; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); gap: 8px 10px; }
.nrl-missions-col { display: flex; flex-direction: column; gap: 8px; min-width: 0; min-height: 0; overflow-y: auto; overscroll-behavior: contain; }
.nrl-missions-section { flex: 0 0 auto; }
@media (max-width: 600px) {
  .nrl-missions-body { grid-template-columns: minmax(0, 1fr); grid-template-rows: none; overflow-y: auto; }
  .nrl-missions-col { overflow: visible; }
}
.nrl-missions-section { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.nrl-missions-h { margin: 0; padding: 0 4px; font-family: var(--nrl-f-num); font-size: 0.6875rem; font-weight: 400; letter-spacing: 0.1em; text-transform: uppercase; color: var(--nrl-muted); }
.nrl-missions-card, .nrl-missions-row { border-radius: 10px; background: var(--nrl-panel); box-shadow: inset 0 0 0 1px var(--nrl-line); padding: 6px 10px; box-sizing: border-box; min-width: 0; }
.nrl-missions-card { display: flex; flex-direction: column; gap: 4px; }
.nrl-missions-row { display: flex; align-items: center; gap: 8px; min-height: 44px; }
.nrl-missions-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-width: 0; }
.nrl-missions-who { display: flex; flex-direction: column; gap: 1px; min-width: 0; flex: 1 1 auto; }
.nrl-missions-name { font-family: var(--nrl-f-label); font-weight: 700; font-size: 0.875rem; letter-spacing: 0.03em; text-transform: uppercase; line-height: 1.15; overflow-wrap: anywhere; min-width: 0; }
.nrl-missions-line { margin: 0; font-size: 0.75rem; line-height: 1.3; color: var(--nrl-text-2); overflow-wrap: anywhere; }
.nrl-missions-terms { display: flex; flex-wrap: wrap; gap: 2px 12px; }
.nrl-missions-term { display: inline-flex; align-items: baseline; flex-wrap: wrap; gap: 0 5px; font-size: 0.75rem; line-height: 1.3; min-width: 0; max-width: 100%; }
.nrl-missions-label { font-family: var(--nrl-f-num); font-size: 0.625rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--nrl-muted); white-space: nowrap; }
.nrl-missions-value { color: var(--nrl-text); overflow-wrap: anywhere; min-width: 0; }
.nrl-missions-why { margin: 0; font-size: 0.75rem; line-height: 1.3; color: var(--nrl-neg); overflow-wrap: anywhere; }
.nrl-missions-needs { color: var(--nrl-neg); }
.nrl-missions-blocked .nrl-missions-name, .nrl-missions-blocked .nrl-missions-line, .nrl-missions-blocked .nrl-missions-terms { opacity: 0.6; }
.nrl-missions-send, .nrl-missions-call, .nrl-missions-row > .nrl-btn { flex: 0 0 auto; min-height: 40px; }
.nrl-missions-empty { margin: 0; padding: 4px; font-size: 0.75rem; color: var(--nrl-text-2); }
.nrl-missions-receipt { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; padding: 4px 10px; font-size: 0.75rem; line-height: 1.3; color: var(--nrl-text-2); border-radius: 8px; background: var(--nrl-panel); overflow-wrap: anywhere; }
.nrl-missions-receipt > span { flex: 1 1 12rem; min-width: 0; }
.nrl-missions-receipt > .nrl-btn { min-height: 44px; }
.nrl-missions-status { margin: 0 0 4px; }
/* The steps: who goes, the ask, the confirm. */
.nrl-missions-player { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px; align-items: center; width: 100%; }
.nrl-missions-player .nrl-drills-why { text-align: right; max-width: 60%; overflow-wrap: anywhere; }
.nrl-missions-player .nrl-drills-pos { display: inline-flex; align-items: center; gap: 0; }
.nrl-missions-pick { font-size: 0.75rem; color: var(--nrl-accent); white-space: nowrap; }
/* The four groups in one row on a phone on its side (two by two on anything narrower), so the ask fits a short screen at large text. */
.nrl-missions-asks { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; flex: 0 0 auto; }
@media (max-width: 600px) { .nrl-missions-asks { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.nrl-missions-asks .nrl-btn { min-height: 44px; white-space: normal; line-height: 1.1; padding-left: 6px; padding-right: 6px; }
.nrl-missions-clist { gap: 2px; padding: 4px 10px; border-radius: 10px; background: var(--nrl-panel); }
.nrl-missions-cline { display: grid; grid-template-columns: 6.5em minmax(0, 1fr); gap: 2px 10px; align-items: baseline; padding: 1px 0; flex: 0 0 auto; }
.nrl-missions-left { display: inline-flex; align-items: center; gap: 4px; white-space: nowrap; color: var(--nrl-text-2); }
.nrl-missions-cvalue { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 4px; min-width: 0; overflow-wrap: anywhere; }
.nrl-missions-cline[data-confirm-matches] .nrl-missions-cvalue { flex-direction: column; align-items: flex-start; }
.nrl-missions-dialog .nrl-scouts-line { flex: 0 0 auto; }
/* Who goes: the heading and its line share a row, so three players show on a short phone at large text. */
.nrl-missions-dhead { display: flex; align-items: baseline; gap: 4px 12px; flex: 0 0 auto; min-width: 0; }
.nrl-missions-dhead > h2 { white-space: nowrap; }
.nrl-missions-dhead > .nrl-scouts-line { margin: 0; min-width: 0; flex: 1 1 auto; }
@media (max-width: 600px) { .nrl-missions-dhead { flex-wrap: wrap; } }
@media (max-height: 340px) {
  .nrl-missions .nrl-screen-head { margin-bottom: 4px; }
  .nrl-missions-card, .nrl-missions-row { padding: 4px 8px; }
}
`;
