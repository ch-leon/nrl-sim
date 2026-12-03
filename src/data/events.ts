// src/data/events.ts — the random events deck (GitHub #75). Pure data: each card
// says when it can turn up, who it is about and what each choice does. The rules
// that draw, resolve and expire cards live in src/systems/events.ts. No Phaser,
// no store.
//
// Text placeholders: {player} = the card's subject (a squad player, or a rival's
// player for 'rivalStar'), {club} = the player's club name; rival-player cards
// also have {rival}, {ovr}, {position} and {fee}. A chance that picks its own
// player fills {player} with him. Money is in dollars; morale and reputation
// in points.
import type { TraitId } from './traits';
import { WILDCARDS } from '../config';
import { activePack, onPackChange } from '../content';
import type { CardText } from '../content/pack';
import type { OutreachDayId } from './outreach';
import type { SponsorId } from './sponsors';

/** The season-end trip's text is the content pack's (#361); its id and flag stay here. */


/** Where a ban came from. #328's Club Lawyer will tell these apart. */
export type BanSource = 'event' | 'trip' | 'judiciary';

/** A certain effect. "The player" is the card's subject, or the player a chance picked. */
export type ImmediateEffect =
  | { kind: 'money'; amount: number }
  | { kind: 'reputation'; amount: number }
  | { kind: 'squadMorale'; amount: number }
  | { kind: 'playerMorale'; amount: number }
  /** Pay rise (or cut) as a fraction of the current weekly wage, e.g. 0.15. */
  | { kind: 'playerWage'; pct: number }
  /** Adds the trait at level I, or raises it one level (never above III). */
  | { kind: 'playerTrait'; trait: TraitId }
  /** Sign the card's rival-player subject for the fee quoted on the card (#74). */
  | { kind: 'signSubject' }
  /** Unavailable for this many weeks (or a rolled inclusive range). Not an injury. */
  | { kind: 'suspend'; weeks: number | readonly [number, number]; source: BanSource }
  /** The board's patience, clamped to 0..MAX. A season review still does the sacking. */
  | { kind: 'boardPatience'; amount: number }
  /** Remember this choice so a later card can require it. */
  | { kind: 'flag'; id: string }
  /** No crowd or ticket income at the fixture this card was drawn for. */
  | { kind: 'closeGates' };

/** What a temporary modifier may fire. A ban is not one of these. */
export type ModifierEffect = Exclude<ImmediateEffect, { kind: 'suspend' } | { kind: 'boardPatience' } | { kind: 'flag' } | { kind: 'closeGates' }>;

/** A roll on the events deck's own rng. `risk` is halved while a Welfare Manager is hired. */
export interface ChanceEffect {
  kind: 'chance';
  /** Probability in 0..1 before the Welfare Manager. */
  p: number;
  /** The Welfare Manager halves this (#324, #325). */
  risk?: boolean;
  /** Who it lands on. 'incident' weighs hotheads and low morale, and can be a star. */
  pick?: 'incident';
  hit: ImmediateEffect[];
  /** One line is posted when it hits. {player} is who it landed on. */
  hitNews: readonly string[];
  /** Posted when it doesn't. */
  missNews?: string;
}

/** One thing a choice does. Effects on "the player" target the card's subject. */
export type EventEffect =
  | ImmediateEffect
  /** A temporary modifier: `effects` fire on each matching week for `weeks` weeks. */
  | { kind: 'modifier'; label: string; trigger: ModifierTrigger; weeks: number; effects: ModifierEffect[] }
  | ChanceEffect;

/** When a modifier's effects fire: every week, or only on a week the club wins / loses. */
export type ModifierTrigger = 'weekly' | 'win' | 'loss';

export interface EventChoice {
  /** Button label, short enough for a phone. */
  label: string;
  effects: EventEffect[];
  /** News line once chosen (placeholders allowed). */
  outcome: string;
}

/** Which squad player a card is about. Cards with a subject skip when nobody fits. */
export type SubjectRule =
  | 'star'       // the best fit player by overall
  | 'youngster'  // the youngest fit player aged 21 or under
  | 'veteran'    // the oldest fit player aged 30 or over
  | 'unhappy'    // the lowest-morale fit player, if under 45
  | 'any'        // any fit player (seeded pick)
  | 'rivalStar'; // a rival club's best player, if they'd walk into your side (#74)

/** Conditions for a card to be drawn. Every listed condition must hold. */
export interface EventConditions {
  /**
   * Inclusive season-week range on the Classic calendar (AU regular season is
   * 1–24, finals 25–27). A League career maps that scale onto its 25-week year,
   * so 1–4 stays the pre-season block and 1–24 stays outside the finals.
   */
  weeks?: [number, number];
  /** Inclusive reputation range. */
  reputation?: [number, number];
  minMoney?: number;
  minFacilities?: number;
  /** The club must have a match next week (and, if set, at home / away). */
  nextMatch?: 'any' | 'home' | 'away';
  /** Drawn only after a choice set this flag. */
  flag?: string;
  /**
   * 'rollover' cards are offered by the season hook, once, and never by the
   * weekly draw. Unanswered, the default is taken before that week's match.
   */
  offer?: 'rollover';
}

export interface EventCardDef {
  id: string;
  title: string;
  text: string;
  /** Relative draw weight among the eligible cards. */
  weight: number;
  /** Weeks before this card can be drawn again. */
  cooldown: number;
  when?: EventConditions;
  subject?: SubjectRule;
  choices: EventChoice[];
  /** Index into `choices` taken if the card is left unanswered. */
  defaultChoice: number;
  /**
   * Stage 2 (#988): the coach books this as an outreach day instead, so a club loop
   * career never draws it. The card and its id stay, so one already waiting in a save
   * is answered as written, and Card Week careers draw it as before.
   */
  bookedAsOutreach?: OutreachDayId;
  /**
   * Stage 3b (#1024): the coach signs this business as a named sponsor instead, so a
   * club loop career never draws it. The card and its id stay, so one already waiting
   * in a save is answered as written, a payment already running finishes its weeks,
   * and Card Week careers draw it as before.
   */
  signedAsSponsor?: SponsorId;
}

/** The starter deck. Order is irrelevant; ids must be unique and stable (saves keep them). */
const makeDeck = (TRIP = activePack().events.trip): readonly EventCardDef[] => [
  {
    id: 'billboardSponsor',
    title: 'Car yard on the hill',
    text: 'The local car yard has $5,000 for {club} if we give it a billboard on the hill. Reckons it\'ll get a better view than the paying members.',
    weight: 10, cooldown: 20, signedAsSponsor: 'dazzasUtes',
    choices: [
      { label: 'Take the $5k', effects: [{ kind: 'money', amount: 5_000 }], outcome: 'The car yard billboard is up. The cheque cleared before the paint dried.' },
      { label: 'Keep the view', effects: [{ kind: 'reputation', amount: 1 }], outcome: 'The hill\'s still for watching footy. The regulars can still see both corners.' },
    ],
    defaultChoice: 0,
  },
  {
    id: 'starPayRise',
    title: 'The star wants a raise',
    text: '{player} wants a 15% pay rise. By the look on his face, he\'s already had the meeting in his head.',
    weight: 8, cooldown: 30, subject: 'star',
    choices: [
      { label: 'Give him the 15%', effects: [{ kind: 'playerWage', pct: 0.15 }, { kind: 'playerMorale', amount: 15 }], outcome: '{player} got his raise. First smile we\'ve seen all week.' },
      { label: 'Hold firm', effects: [{ kind: 'playerMorale', amount: -20 }], outcome: '{player} didn\'t get his raise. Everybody in the sheds knows about it.' },
    ],
    defaultChoice: 1,
  },
  {
    id: 'tvFeature',
    title: 'Cameras in the sheds',
    text: 'A TV crew wants in this week. Win and we\'re on the highlights. Lose and we\'re still on the highlights.',
    weight: 8, cooldown: 12, when: { nextMatch: 'any', weeks: [1, 24] },
    choices: [
      {
        label: 'Let the crew in',
        effects: [
          { kind: 'modifier', label: 'TV feature: win next week', trigger: 'win', weeks: 1, effects: [{ kind: 'reputation', amount: 4 }] },
          { kind: 'modifier', label: 'TV feature: lose next week', trigger: 'loss', weeks: 1, effects: [{ kind: 'reputation', amount: -1 }] },
        ],
        outcome: 'The cameras are in. Even the tape jobs are getting close-ups.',
      },
      { label: 'Keep the doors shut', effects: [], outcome: 'The TV crew packed up. The sheds are ours this week.' },
    ],
    defaultChoice: 1,
  },
  {
    id: 'fanDay',
    title: 'Put the snags on',
    text: 'The supporters want an open training day and a sausage sizzle. It\'ll cost $5,000 to put on.',
    weight: 8, cooldown: 16, when: { minMoney: 5_000 }, bookedAsOutreach: 'sausageSizzle',
    choices: [
      { label: 'Fire it up ($5k)', effects: [{ kind: 'money', amount: -5_000 }, { kind: 'squadMorale', amount: 6 }, { kind: 'reputation', amount: 1 }], outcome: 'The boys stayed to sign jumpers. Even the forwards got a turn on the tongs.' },
      { label: 'Skip the sizzle', effects: [], outcome: 'Fan day is off. The barbecue can stay under its cover.' },
    ],
    defaultChoice: 1,
  },
  {
    id: 'charityGala',
    title: 'A night for the hospital',
    text: 'The children\'s hospital wants {player} to say a few words at its gala. Clean shirt, short speech.',
    weight: 6, cooldown: 20, subject: 'any',
    choices: [
      { label: 'Send him along', effects: [{ kind: 'playerMorale', amount: 5 }, { kind: 'reputation', amount: 2 }], outcome: '{player} had the whole room with him at the hospital gala.' },
      { label: 'Stick to training', effects: [], outcome: '{player} stayed back for training. The fancy shirt stayed on the hanger.' },
    ],
    defaultChoice: 1,
  },
  {
    id: 'homesick',
    title: 'A long way from home',
    text: '{player} misses home and he\'s barely sleeping. $2,000 gets his family here for a week.',
    weight: 6, cooldown: 20, subject: 'youngster',
    choices: [
      { label: 'Book flights ($2k)', effects: [{ kind: 'money', amount: -2_000 }, { kind: 'playerMorale', amount: 15 }], outcome: 'A week with the family and {player} came back to the sheds grinning.' },
      { label: 'Let him settle', effects: [{ kind: 'playerMorale', amount: -10 }], outcome: '{player} is still missing home. It\'s been a long week.' },
    ],
    defaultChoice: 1,
  },
  {
    id: 'veteranMentor',
    title: 'The old head offers a hand',
    text: '{player} wants to put on extra sessions for the young fellas. It\'ll cost the club $3,000.',
    weight: 5, cooldown: 24, subject: 'veteran', when: { minMoney: 3_000 },
    choices: [
      { label: 'Back the sessions ($3k)', effects: [{ kind: 'money', amount: -3_000 }, { kind: 'squadMorale', amount: 3 }, { kind: 'playerMorale', amount: 5 }], outcome: '{player} ran the extras. The young fellas listened and the whole squad got a lift.' },
      { label: 'Pass on the extras', effects: [{ kind: 'playerMorale', amount: -5 }], outcome: '{player} had the sessions lined up. He\'s flat they won\'t go ahead.' },
    ],
    defaultChoice: 1,
  },
  {
    id: 'preseasonCamp',
    title: 'Pre-season by the beach',
    text: 'A beach place wants ten grand to take the boys away for a camp. Call it training if it makes the board happier.',
    weight: 8, cooldown: 27, when: { weeks: [1, 4], minMoney: 10_000 },
    choices: [
      { label: 'Book camp ($10k)', effects: [{ kind: 'money', amount: -10_000 }, { kind: 'squadMorale', amount: 8 }], outcome: 'The boys came back closer. The bus home was loud enough to prove it.' },
      { label: 'Stay on our paddock', effects: [], outcome: 'Pre-season stays at home. Same hill sprints, less sand in the socks.' },
    ],
    defaultChoice: 1,
  },
  {
    id: 'radioGaffe',
    title: 'A spray before breakfast',
    text: '{player} gave the refs a serve on breakfast radio. It sounded even worse when they played it back.',
    weight: 6, cooldown: 20, subject: 'any',
    choices: [
      { label: 'Dock him $600', effects: [{ kind: 'money', amount: 600 }, { kind: 'playerMorale', amount: -10 }, { kind: 'reputation', amount: 1 }], outcome: '{player} is $600 lighter after his turn on breakfast radio.' },
      { label: 'Stand by him', effects: [{ kind: 'playerMorale', amount: 8 }, { kind: 'reputation', amount: -3 }], outcome: 'The club backed {player}. The back page had its own view.' },
    ],
    defaultChoice: 0,
  },
  {
    id: 'merchDeal',
    title: 'Jumpers for sale',
    text: 'A merch mob wants the rights to the {club} jumper. They\'ll pay $7,000 up front or $900 a week for 12 weeks.',
    weight: 6, cooldown: 40, when: { reputation: [30, 100] },
    choices: [
      { label: 'Bank $7k now', effects: [{ kind: 'money', amount: 7_000 }], outcome: 'The jumper deal put $7,000 straight in the tin.' },
      { label: 'Take $900 a week', effects: [{ kind: 'modifier', label: 'Merch royalties', trigger: 'weekly', weeks: 12, effects: [{ kind: 'money', amount: 900 }] }], outcome: 'The jumper deal is in. That\'s $900 a week for 12 weeks.' },
    ],
    defaultChoice: 0,
  },
  {
    id: 'stormDamage',
    title: 'The storm got in',
    text: 'Last night\'s storm tore through the ground. A proper fix is $6,000.',
    weight: 5, cooldown: 30, when: { minFacilities: 1 },
    choices: [
      { label: 'Fix it properly ($6k)', effects: [{ kind: 'money', amount: -6_000 }], outcome: 'The ground\'s fixed. The gear can come out from under the tarp.' },
      { label: 'Make do with a patch', effects: [{ kind: 'squadMorale', amount: -5 }, { kind: 'reputation', amount: -1 }], outcome: 'The patch is holding. The boys are already sick of training around it.' },
    ],
    defaultChoice: 1,
  },
  {
    id: 'councilClinics',
    title: 'Juniors on the paddock',
    text: 'Council\'s offering $3,000 for the boys to run junior clinics. It\'s on their day off.',
    weight: 6, cooldown: 24, bookedAsOutreach: 'chaosHour',
    choices: [
      { label: 'Coach the kids (+$3k)', effects: [{ kind: 'money', amount: 3_000 }, { kind: 'squadMorale', amount: -2 }, { kind: 'reputation', amount: 1 }], outcome: 'The boys ran the council clinics. The juniors wanted another game. The boys wanted a sit-down.' },
      { label: 'Keep the day off', effects: [], outcome: 'The boys kept their day off. The boots can dry out for once.' },
    ],
    defaultChoice: 1,
  },
  {
    id: 'specialistCoach',
    title: 'A week with the fitness guru',
    text: 'A big-name conditioning coach is in town. He\'ll give {player} a week of one-on-one work for $8,000.',
    weight: 4, cooldown: 40, subject: 'youngster', when: { minMoney: 8_000 },
    choices: [
      { label: 'Book the coach ($8k)', effects: [{ kind: 'money', amount: -8_000 }, { kind: 'playerTrait', trait: 'workhorse' }], outcome: '{player} came back a workhorse. He\'s asking for another lap.' },
      { label: 'Save the cash', effects: [], outcome: 'The club passed on the fitness guru. The regular whistle will do.' },
    ],
    defaultChoice: 1,
  },
  {
    id: 'shortsSponsor',
    title: 'Pizza on the shorts',
    text: 'A pizza chain wants its logo on the shorts. For the next 4 weeks, every win puts $2,000 in the tin.',
    weight: 7, cooldown: 20, when: { weeks: [1, 20] }, signedAsSponsor: 'dummyHalfPizza',
    choices: [
      { label: 'Wear the logo', effects: [{ kind: 'modifier', label: 'Pizza win bonus', trigger: 'win', weeks: 4, effects: [{ kind: 'money', amount: 2_000 }] }], outcome: 'The pizza logo\'s on the shorts. That\'s $2,000 a win for 4 weeks.' },
      { label: 'Keep the shorts plain', effects: [], outcome: 'The shorts are staying plain. The boys can still order pizza.' },
    ],
    defaultChoice: 1,
  },
  {
    id: 'unhappyTalk',
    title: 'A word in the sheds',
    text: '{player} has had a gutful and wants a word with the coach.',
    weight: 7, cooldown: 12, subject: 'unhappy',
    choices: [
      { label: 'Hear him out', effects: [{ kind: 'playerMorale', amount: 12 }, { kind: 'squadMorale', amount: -1 }], outcome: '{player} got it off his chest. The rest of the boys had a fair wait.' },
      { label: 'Let it sit', effects: [{ kind: 'playerMorale', amount: -8 }], outcome: '{player} is still waiting for that chat. He\'s noticed.' },
    ],
    defaultChoice: 1,
  },
  {
    id: 'foodTruck',
    title: 'A feed by the gate',
    text: 'A food truck wants a spot at home games. It\'ll pay $250 a week for 8 weeks. The canteen\'s already heard.',
    weight: 6, cooldown: 30, when: { nextMatch: 'home' }, signedAsSponsor: 'wanderingDimSim',
    choices: [
      { label: 'Give it a spot', effects: [{ kind: 'modifier', label: 'Food truck rent', trigger: 'weekly', weeks: 8, effects: [{ kind: 'money', amount: 250 }] }], outcome: 'Match day has a food truck. That\'s $250 a week for 8 weeks.' },
      { label: 'Back the canteen', effects: [{ kind: 'squadMorale', amount: 1 }], outcome: 'The club canteen kept the match-day trade. The crew behind the counter are chuffed.' },
    ],
    defaultChoice: 0,
  },
  {
    id: 'rivalUnsettled',
    title: 'A rival wants out',
    text: '{player}, a {ovr}-rated {position}, wants out of {rival}. A {fee} signing fee gets him to {club}.',
    weight: 6, cooldown: 30, subject: 'rivalStar', when: { weeks: [1, 24] },
    choices: [
      { label: 'Bring him over', effects: [{ kind: 'signSubject' }], outcome: '{player} has swapped {rival} colours for {club}. That\'ll get a run in both group chats.' },
      { label: 'Leave him there', effects: [], outcome: '{player} is still in {rival} colours. For now.' },
    ],
    defaultChoice: 1,
  },
  {
    id: 'nightOut',
    title: 'Karaoke before kickoff',
    text: '{player} wants a night out before the game. The group chat\'s already picked a karaoke bar.',
    weight: 5, cooldown: 18, subject: 'star', when: { nextMatch: 'any' },
    choices: [
      { label: 'Tell him to stay in', effects: [{ kind: 'playerMorale', amount: -8 }], outcome: '{player} stayed in. He\'s filthy, and the group chat knows it.' },
      {
        label: 'Give him the night',
        effects: [
          { kind: 'playerMorale', amount: 10 },
          { kind: 'flag', id: 'nightOut' },
          {
            kind: 'chance', p: WILDCARDS.INCIDENT_CHANCE, risk: true, pick: 'incident',
            hit: [
              { kind: 'suspend', weeks: WILDCARDS.BAN_WEEKS, source: 'event' },
              { kind: 'reputation', amount: -2 },
            ],
            hitNews: ['{player} closed the bar with a ballad and somebody else\'s hat. The clip\'s everywhere. The club has stood him down.'],
            missNews: '{player} got home at a decent hour. Even the group chat went quiet.',
          },
        ],
        outcome: '{player} is out for the night. The group\'s got a song list ready.',
      },
    ],
    defaultChoice: 0,
  },
  {
    id: 'nightClip',
    title: 'Someone sent the clip',
    text: 'There\'s {player} on video in a borrowed hat, trying to find the high notes in a ballad. Nobody got hurt. The comments are brutal.',
    weight: 7, cooldown: 40, subject: 'any', when: { flag: 'nightOut' },
    choices: [
      { label: 'Dock him $800', effects: [{ kind: 'money', amount: 800 }, { kind: 'playerMorale', amount: -8 }, { kind: 'reputation', amount: 1 }], outcome: 'The karaoke clip cost {player} $800 in fines.' },
      { label: 'Have a laugh', effects: [{ kind: 'playerMorale', amount: 5 }, { kind: 'reputation', amount: -2 }], outcome: 'The sheds had a laugh about the clip. The comments are still going.' },
    ],
    defaultChoice: 0,
  },
  {
    id: 'pressSpray',
    title: 'A spray from across town',
    text: 'The coach across town got on breakfast radio. Reckons we\'re soft and our captain couldn\'t run a sausage sizzle.',
    weight: 4, cooldown: 16,
    choices: [
      { label: 'Leave it alone', effects: [{ kind: 'reputation', amount: 2 }], outcome: 'The club stayed quiet. By Thursday even breakfast radio had moved on.' },
      {
        label: 'Give it back',
        effects: [
          { kind: 'squadMorale', amount: 5 },
          { kind: 'reputation', amount: -1 },
          {
            kind: 'chance', p: 0.2, risk: true,
            hit: [{ kind: 'boardPatience', amount: -1 }, { kind: 'reputation', amount: -1 }],
            hitNews: ['The reply made the back page. The board would like us off it next week.'],
            missNews: 'The reply got a laugh on air. That was the end of it.',
          },
        ],
        outcome: 'The club gave it back on breakfast radio. The boys loved it.',
      },
    ],
    defaultChoice: 0,
  },
  {
    id: 'sponsorJitters',
    title: 'The sponsor\'s on the phone',
    text: 'The jersey sponsor\'s read the headline. They want a sit-down before anyone brings up next year.',
    weight: 4, cooldown: 20,
    choices: [
      { label: 'Leave them waiting', effects: [{ kind: 'reputation', amount: -3 }, { kind: 'squadMorale', amount: -2 }], outcome: 'The sponsor\'s still waiting. The boys can feel it in the sheds.' },
      { label: 'Lunch on us ($2k)', effects: [{ kind: 'money', amount: -2_000 }, { kind: 'reputation', amount: 1 }], outcome: 'Lunch with the sponsor came to $2,000. At least we\'re talking again.' },
    ],
    defaultChoice: 0,
  },
  {
    id: 'matchDayStorm',
    title: 'Bring your gumboots',
    text: 'The storm\'s parked over the ground. We can still open the gates. Finding the car park is another matter.',
    weight: 5, cooldown: 20, when: { nextMatch: 'any' },
    choices: [
      { label: 'Open the gates', effects: [{ kind: 'squadMorale', amount: -3 }, { kind: 'reputation', amount: 1 }], outcome: 'Kickoff\'s on and the diehards have waded in.' },
      { label: 'Refund fans ($4,000)', effects: [{ kind: 'closeGates' }, { kind: 'money', amount: -4_000 }, { kind: 'squadMorale', amount: 2 }, { kind: 'reputation', amount: 1 }], outcome: 'The members got $4,000 back. The only thing in the stands was the weather.' },
    ],
    defaultChoice: 0,
  },
  {
    id: 'captainFuming',
    title: 'Filthy about the whistle',
    text: '{player} is still filthy about last week\'s whistle. He wants to get it off his chest at training, right where the cameras are.',
    weight: 5, cooldown: 18, subject: 'star', when: { nextMatch: 'any' },
    choices: [
      { label: 'Talk in the sheds', effects: [{ kind: 'playerMorale', amount: 6 }], outcome: '{player} got it off his chest in the sheds. Then he got stuck into training.' },
      {
        label: 'Let him sound off',
        effects: [
          { kind: 'playerMorale', amount: 4 },
          { kind: 'squadMorale', amount: 3 },
          {
            kind: 'chance', p: WILDCARDS.INCIDENT_CHANCE, risk: true,
            hit: [{ kind: 'suspend', weeks: WILDCARDS.BAN_WEEKS, source: 'event' }, { kind: 'reputation', amount: -1 }],
            hitNews: ['{player} took his spray out on a sponsor\'s sign after training. The club has stood him down.'],
            missNews: '{player} worked it out on the tackling bags. They copped the lot.',
          },
        ],
        outcome: '{player} gave his spray at training. The boys were listening.',
      },
    ],
    defaultChoice: 0,
  },
  {
    id: 'jetSki',
    title: 'Club cap, jet ski',
    text: '{player} put up a photo from his day off. Jet ski, club cap backwards. The comments have clocked the club colours.',
    weight: 4, cooldown: 22, subject: 'any',
    choices: [
      { label: 'Take the photo down', effects: [{ kind: 'playerMorale', amount: -4 }, { kind: 'reputation', amount: 1 }], outcome: 'A word in the sheds and the jet-ski photo came down.' },
      {
        label: 'Keep the photo up',
        effects: [
          { kind: 'playerMorale', amount: 4 },
          // No incident pick: the crash is the man in the photo's, not a hothead's (#409).
          {
            kind: 'chance', p: WILDCARDS.INCIDENT_CHANCE, risk: true,
            hit: [
              { kind: 'suspend', weeks: WILDCARDS.BAN_WEEKS, source: 'event' },
              { kind: 'reputation', amount: -2 },
              { kind: 'boardPatience', amount: -1 },
            ],
            hitNews: ['{player} came off the jet ski on his next day off. The video\'s doing the rounds. The club has stood him down.'],
            missNews: 'By Monday the comments had found something else to carry on about.',
          },
        ],
        outcome: 'The photo stayed up. It\'s a hit in the sheds.',
      },
    ],
    defaultChoice: 0,
  },
  {
    id: 'missedCurfew',
    title: 'Curfew went missing',
    text: '{player} missed curfew and was last seen giving a ballad a hiding at karaoke. He made training. Just.',
    weight: 5, cooldown: 16, subject: 'youngster',
    choices: [
      { label: 'Talk it through', effects: [{ kind: 'playerMorale', amount: 6 }], outcome: '{player} looked relieved after a quiet word in the sheds.' },
      {
        label: 'Stand him down',
        effects: [
          { kind: 'suspend', weeks: 1, source: 'event' },
          { kind: 'playerMorale', amount: -8 },
          { kind: 'reputation', amount: 1 },
        ],
        outcome: '{player} will sit out a week for missing curfew.',
      },
    ],
    defaultChoice: 0,
  },
  {
    id: 'dodgyTattoo',
    title: 'Crest the wrong way up',
    text: '{player} got the club crest on his shoulder. It\'s upside down. Someone\'s already flipped the photo in the group chat.',
    weight: 4, cooldown: 24, subject: 'any',
    choices: [
      { label: 'Keep the ink', effects: [{ kind: 'playerMorale', amount: -3 }, { kind: 'squadMorale', amount: 4 }], outcome: 'The crest stayed upside down. The boys kept asking him to do a handstand.' },
      { label: 'Fix the ink ($1,200)', effects: [{ kind: 'money', amount: -1_200 }, { kind: 'playerMorale', amount: 8 }], outcome: '$1,200 and the crest is the right way up. {player} can take his jumper off again.' },
    ],
    defaultChoice: 0,
  },
  {
    id: 'baliTrip',
    title: TRIP.title,
    text: TRIP.text,
    weight: 1, cooldown: activePack().league.seasonRounds + activePack().league.finalsWeeks, when: { offer: 'rollover' },
    choices: [
      {
        label: 'Give them the trip',
        effects: [
          { kind: 'squadMorale', amount: 6 },
          {
            kind: 'chance', p: WILDCARDS.INCIDENT_CHANCE, risk: true, pick: 'incident',
            hit: [
              { kind: 'suspend', weeks: WILDCARDS.BAN_WEEKS, source: 'trip' },
              { kind: 'money', amount: -2_500 },
              { kind: 'reputation', amount: -2 },
              { kind: 'boardPatience', amount: -1 },
              { kind: 'flag', id: 'baliIncident' },
            ],
            hitNews: TRIP.hitNews,
            missNews: TRIP.missNews,
          },
        ],
        outcome: TRIP.outcome,
      },
      { label: 'Call the trip off', effects: [{ kind: 'squadMorale', amount: -8 }], outcome: 'The trip\'s off. The senior boys are filthy.' },
    ],
    defaultChoice: 1,
  },
  {
    id: 'baliHangover',
    title: 'The sponsor got the video',
    text: 'The trip footage made it to a sponsor. They\'d like a season with less of us on their phone.',
    weight: 8, cooldown: 40, when: { flag: 'baliIncident', weeks: [1, 8] },
    choices: [
      { label: 'Shout lunch ($3,000)', effects: [{ kind: 'money', amount: -3_000 }, { kind: 'reputation', amount: 1 }], outcome: 'The $3,000 lunch went down well. The sponsor will see how the season starts.' },
      { label: 'Let it blow over', effects: [{ kind: 'reputation', amount: -2 }, { kind: 'boardPatience', amount: -1 }], outcome: 'The club let the footage run its course. The sponsor took note. So did the board.' },
    ],
    defaultChoice: 1,
  },
];

/** A deck with the pack's text in place of the cards' own; the same deck when the pack changes none. */
export function withCardText(deck: readonly EventCardDef[], text: Readonly<Record<string, CardText>>): readonly EventCardDef[] {
  if (Object.keys(text).length === 0) return deck;
  return deck.map((c) => {
    const t = text[c.id];
    return t ? { ...c, ...(t.title !== undefined ? { title: t.title } : {}), ...(t.text !== undefined ? { text: t.text } : {}) } : c;
  });
}

/** The deck the game draws from: the starter deck in the active pack's words. */
export let EVENT_CARDS: readonly EventCardDef[] = withCardText(makeDeck(), activePack().events.cardText);
onPackChange(() => { EVENT_CARDS = withCardText(makeDeck(), activePack().events.cardText); });

/** Card by id (undefined for an id no longer in the deck, e.g. from an old save). */
export function cardById(id: string): EventCardDef | undefined {
  return EVENT_CARDS.find((c) => c.id === id);
}

/** Match-specific marker in the existing deck flags; safe across saves and season rollovers. */
export const closedGatesFlag = (season: number, round: number): string => `gatesClosed:s${season}w${round}`;
