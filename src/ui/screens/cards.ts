import { BOARD } from '../../config';
import { bus } from '../../core/events';
import { getState, type CardHistoryEntry, type GameState } from '../../core/state';
import { CARDS, CARD_WEEK, SIGNATURE_TRAIT, cardDefById, type CardDef } from '../../data/cards';
import { PLAYS_BY_ID } from '../../data/plays';
import { fmtMoney } from '../../utils/money';
import { overallRating } from '../../data/player';
import { ROMAN, TRAITS, traitLevel, type TraitLevel } from '../../data/traits';
import { activeCard, cardHandView, discardHeldCard, pickBlocked, playChosenCard, preferredCardOffer, rerollCost, strikeText, openingCardAction, openingCardView, useOpeningCard, type CardFaceView } from '../../systems/cardWeek';
import { POSITION_SHORT } from '../../systems/lineup';
import { staffTitle } from '../../systems/staff';
import { sponsorProgressLine, sponsorResultLine } from '../../systems/sponsorDeals';
import { cardAction, cardFacts, cardProblem, cardTargets, cardWeekPlayer, ensureCardStyles, openCardPick, picksWaitingText } from '../cardWeek';
import { cardFace, type CardView } from '../cards';
import { el, openModal } from '../dom';

interface ActiveFace {
  def: CardDef | undefined;
  level: TraitLevel;
  text: string;
  recruit?: Pick<CardView, 'player' | 'title'>;
}

function activeFaces(state: GameState): ActiveFace[] {
  const cw = state.cardWeek!;
  const players = new Map(state.squad.map(p => [p.id, p]));
  const newestFirst = [...cw.active].reverse();
  return [
    ...cw.cardPlayers.flatMap(id => {
      const player = players.get(id);
      if (!player) return [];
      const recruit = newestFirst.find(c => (c.kind === 'player' || c.kind === 'dilemma') && c.playerId === id);
      const signature = SIGNATURE_TRAIT[player.position];
      const trait = recruit?.kind === 'player' && traitLevel(player.traits, signature) ? ` · ${TRAITS[signature].name}` : '';
      const spells = player.clubHistory?.spells ?? [];
      const origin = spells[spells.length - 2];
      const fromClubId = recruit && 'playerId' in recruit && 'fromClubId' in recruit ? recruit.fromClubId : undefined;
      const sourceId = fromClubId ?? (recruit?.cardId.startsWith('steal-player:') ? origin?.clubId : undefined);
      const source = sourceId && (state.league.clubs.find(c => c.id === sourceId)?.name ?? sourceId);
      const def = recruit && cardDefById(recruit.cardId);
      const originLine = source ? `From ${source}` : 'Joined from a card';
      const rating = overallRating(player);
      return [{
        def, level: recruit?.level ?? 1,
        ...(def?.kind === 'player' ? {
          recruit: { player: cardWeekPlayer(player, rating, def.title), title: player.name },
          text: originLine + trait,
        } : {
          text: `${player.name} · ${originLine} · ${POSITION_SHORT[player.position]} · ${Math.round(rating)}${trait}`,
        }),
      }];
    }),
    ...cw.cardTraits.flatMap(({ playerId, trait }) => {
      const player = players.get(playerId);
      const level = player && traitLevel(player.traits, trait);
      const def = CARDS.find(card => card.kind === 'trait' && card.trait === trait);
      return player && level ? [{ def, level, text: `${TRAITS[trait].name} ${ROMAN[level]} on ${player.name}` }] : [];
    }),
    ...cw.active.flatMap(card => {
      if (activeCard(state, card.cardId) !== card) return [];
      const def = cardDefById(card.cardId);
      const level = card.level;
      if (card.kind === 'staff') {
        const discount = (1 - CARD_WEEK.STAFF_WAGE_FACTOR[card.level]) * 100;
        return [{ def, level, text: `${card.member.name} · ${staffTitle(card.member)}${discount ? ` · Wage −${discount}%` : ''}` }];
      }
      if (def?.kind === 'decree') return [{ def, level, text: def.effect }];
      if (card.kind === 'setPlay') return [{ def, level, text: PLAYS_BY_ID[card.playId].name }];
      return [];
    }),
  ];
}

const HISTORY_ACTION: Record<NonNullable<CardHistoryEntry['action']>, string> = {
  take: 'Took', play: 'Played', discard: 'Discarded', pass: 'Passed a pick', expire: 'Pick expired', reroll: 'Rerolled a pick',
};

function historyLine(state: GameState, entry: CardHistoryEntry): string {
  const match = state.competitions?.instances.find(instance => instance.season === entry.season && instance.definition.format.kind === 'league'
    && instance.fixtures.some(f => f.slot === entry.week && (f.homeId === state.clubId || f.awayId === state.clubId)));
  const fixture = match?.fixtures.find(f => f.slot === entry.week && (f.homeId === state.clubId || f.awayId === state.clubId));
  const stage = fixture && match?.definition.stages.find(s => s.id === fixture.stageId);
  const date = fixture && stage
    ? stage.kind === 'knockout' ? `${stage.name} · Round ${fixture.round}` : `Round ${fixture.round}`
    : `Week ${entry.week}`;
  const action = entry.action ?? (entry.cardId === 'pass' ? 'pass' : 'take');
  const card = ['take', 'play', 'discard'].includes(action) ? ` ${cardDefById(entry.cardId)?.title ?? entry.cardId}` : '';
  return `Season ${entry.season} · ${date} · ${entry.cardId === 'decree-pick' ? 'Decree pick expired' : HISTORY_ACTION[action]}${card}`;
}

export function openCardsScreen(): HTMLElement | null {
  if (!getState().cardWeek) return null;
  ensureCardStyles();
  const content = el('div', { class: 'nrl-cards-content', attrs: { 'data-cards-screen': '' } });
  let target: { face: CardFaceView; opening?: string } | undefined;
  let historyOpen = false;
  let problem = '';

  const play = (face: CardFaceView, id?: string, openingId?: string): void => {
    target = undefined;
    const result = openingId ? useOpeningCard(openingId, 'play', id) : playChosenCard('hand', face.index, id);
    problem = result.ok ? '' : result.reason;
    render();
  };

  const render = (): void => {
    const state = getState();
    const cw = state.cardWeek;
    if (!cw) return;
    const blocked = pickBlocked(state);
    content.replaceChildren(el('h2', { text: 'Cards' }));
    if (problem) content.append(el('p', { class: 'nrl-card-problem', text: problem, attrs: { role: 'alert' } }));
    if (target) {
      const { face, opening } = target;
      content.append(cardTargets(state, face, (id) => play(face, id, opening), () => { target = undefined; render(); }));
      return;
    }

    const count = cw.offers.length;
    const pick = cardAction('Pick', () => openCardPick(undefined, openCardsScreen), blocked, true);
    pick.setAttribute('data-cards-pick', '');
    const waiting = el('section', {},
      el('div', { class: 'nrl-cards-picks' },
        el('div', {}, el('h3', { text: 'Picks waiting' }),
          el('p', { text: count ? picksWaitingText(count, cw.starterLeft) : 'No picks waiting.' })),
        ...(count ? [pick] : [])));
    if (count > 1) {
      const preferred = preferredCardOffer(state);
      const list = el('div', { class: 'nrl-cards-offers' });
      for (const [index, offer] of cw.offers.entries()) {
        const label = offer.kind === 'starter' ? `Starter pick ${index + 1}`
          : `${offer.kind === 'decree' ? 'Decree pick' : 'Match pick'} · Season ${offer.season}, Week ${offer.week}`;
        const open = cardAction(label, () => openCardPick(offer.grant, openCardsScreen), blocked);
        open.setAttribute('data-cards-offer', String(offer.grant));
        if (offer === preferred && offer.kind !== 'starter') open.append(el('span', { class: 'nrl-cards-latest', text: 'Latest' }));
        list.append(open);
      }
      waiting.append(list);
    } else if (count === 1) {
      pick.setAttribute('data-cards-offer', String(cw.offers[0]!.grant));
    }
    if (count) {
      const reroll = cw.offers.some(o => o.kind !== 'decree') ? `Next reroll ${fmtMoney(rerollCost(state))}` : 'Decree picks cannot be rerolled.';
      waiting.append(el('p', { class: 'nrl-card-hint', text: reroll }));
    }
    content.append(waiting);
    if (count && blocked) content.append(cardProblem(blocked));

    const opening = state.roguelite?.opening;
    if (opening?.confirmed && opening.remaining.length) {
      const cards = [...opening.pack, ...opening.library].filter(card => opening.remaining.includes(card.cardId));
      const grid = el('div', { class: 'nrl-cards-hand' });
      for (const [index, card] of cards.entries()) {
        const face = openingCardView(state, card, index);
        const box = cardFacts(face, blocked ?? face.refusal);
        box.setAttribute('data-opening-card', card.cardId);
        const act = (action: 'take' | 'discard'): void => {
          const result = useOpeningCard(card.cardId, action);
          problem = result.ok ? '' : result.reason;
          render();
        };
        const take = blocked ?? openingCardAction(state, card.cardId, 'take');
        if (typeof take === 'string' && take !== (blocked ?? face.refusal)) box.append(cardProblem(take));
        box.append(el('div', { class: 'nrl-card-buttons' },
          cardAction('Play', () => {
            if (face.targets) { target = { face, opening: card.cardId }; render(); }
            else play(face, undefined, card.cardId);
          }, blocked ?? face.refusal, true),
          cardAction('Move to hand', () => act('take'), typeof take === 'string' ? take : null),
          cardAction('Discard', () => act('discard'), blocked)));
        grid.append(box);
      }
      content.append(el('section', {}, el('h3', { text: 'Opening cards' }), grid));
    }

    const hand = cardHandView(state);
    const grid = el('div', { class: 'nrl-cards-hand' });
    for (const face of hand) {
      const box = cardFacts(face);
      box.setAttribute('data-hand-card', face.cardId);
      box.append(el('span', { class: 'nrl-card-hint', text: face.hint }));
      const use = cardAction('Play', () => {
        if (face.targets) { target = { face }; render(); }
        else play(face);
      }, face.refusal, true);
      use.setAttribute('data-hand-play', String(face.index));
      const discard = cardAction('Discard', () => {
        const result = discardHeldCard(face.index);
        problem = result.ok ? '' : result.reason;
        render();
      }, blocked);
      discard.setAttribute('data-hand-discard', String(face.index));
      box.append(el('div', { class: 'nrl-card-buttons' }, use, discard));
      grid.append(box);
    }
    const active = activeFaces(state).map(({ def, level, text, recruit }) => def
      ? el('div', { class: 'nrl-card-face' }, cardFace({
        family: def.family, type: def.type, tier: def.tier,
        title: def.title, ...recruit, effect: text,
        ...(def.kind === 'decree' ? { promise: 'Rest of season' } : { level: { current: level } }),
      }))
      : el('p', { text }));
    const sponsor = cw.sponsorDeal;
    const sponsorDef = sponsor && cardDefById(sponsor.cardId);
    if (sponsor && sponsorDef?.kind === 'sponsor') {
      active.unshift(el('div', { class: 'nrl-card-face', attrs: { 'data-active-sponsor': '' } }, cardFace({
        family: sponsorDef.family, type: sponsorDef.type, tier: sponsorDef.tier, title: sponsorDef.title,
        effect: sponsorProgressLine(state)!, price: { kind: 'pays', amount: sponsor.payout },
      })));
    }
    const { count: strikes, log } = cw.strikes;
    const lastStrike = log[log.length - 1];
    const dots = '●'.repeat(Math.min(strikes, 3)) + '○'.repeat(Math.max(0, 3 - strikes));
    const list = (lines: readonly string[]) => el('ul', {}, ...lines.map(text => el('li', { text })));
    const history = el('details', {}, el('summary', { text: 'History' }),
      cw.history.length ? list([...cw.history].reverse().map(h => historyLine(state, h))) : el('p', { text: 'No card activity yet.' }));
    history.open = historyOpen;
    history.addEventListener('toggle', () => { historyOpen = history.open; });
    content.append(
      el('section', {}, el('h3', { text: `Hand (${hand.length}/${CARD_WEEK.HAND_CAP})` }), hand.length ? grid : el('p', { text: 'Take cards to keep them here.' })),
      el('section', { attrs: { 'data-cards-active': '' } }, el('h3', { text: 'Active' }),
        active.length ? el('div', { class: 'nrl-cards-hand' }, ...active) : el('p', { text: 'No active cards.' }),
        ...(cw.sponsorResult?.season === state.season ? [el('p', { text: sponsorResultLine(cw.sponsorResult) })] : [])),
      el('section', { attrs: { 'data-card-strikes': '' } }, el('h3', { text: 'Strikes this season' }),
        el('p', {}, el('span', { text: dots, attrs: { 'aria-hidden': 'true' } }), ` ${strikes} ${strikes === 1 ? 'strike' : 'strikes'}`),
        ...(lastStrike ? [el('p', { text: strikeText(lastStrike, false)
          + (lastStrike.absorbed ? ' · Strike absorbed' : '') })] : []),
        el('p', { text: `Board patience ${state.boardPatience}/${BOARD.MAX_PATIENCE}` })),
      history,
    );
  };

  render();
  const unsubscribe = bus.on('state:changed', () => { if (!target) render(); });
  return openModal(content, { screen: true, key: 'cards', class: 'nrl-cards-screen', closeButton: true, onRemove: unsubscribe });
}
