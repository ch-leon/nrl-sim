// src/match/league/whatWon.ts — what a match's traits and specials did, tallied off the
// sim's own events for the report's "What won it" (#1585, docs/specs/specials.md, Full time).
// A read: no dice, no sim change, nothing in the recorded events. The recorder feeds it every
// tick's events (match.ts), so a watched match, a skipped one and a resumed one all tally the
// same way, from the same events, and agree.
//
// A trait is credited to the player the event names. Three kinds are left out because the
// name on the event is not the player the trait belongs to, or the trait did not win anything:
// a tackle (it credits the carrier's Wrecking Ball to the tackler's event), a penalty and a
// missed gamble (Hothead's and the Gambler's costs). A double-edged trait's own credits are
// dropped too: Razzle Dazzle's flick sparkles whether it sticks or spills.
//
// A set play (#1820) is credited with the try or line break its side makes before the next
// tackle, turnover or stoppage. Only plays the side brought to the match count: every club
// runs the ones off a scrum.
import { TRAITS, traitOfLabel } from '../../data/traits';
import { isSpecialId } from '../../data/specials';
import type { Side, SimEvent } from '../core/snapshot';
import { PLAYS_BY_ID, type PlayId } from '../../data/plays';
import type { PlayCredit, SpecialRecord, TeamSheet, TraitCredit, WhatWon } from '../../sim/events';
import { matchSideActors } from '../../sim/matchActors';
import { playOfDetail, sheetPlays } from './plays';

/** Sim event kinds whose trait label is not a win for the player the event names. */
const NOT_A_WIN: ReadonlySet<string> = new Set(['tackle', 'penalty', 'gamble']);

/** What ends the run a set play opened: after these a try or a break is somebody else's work. */
const ENDS_PLAY: ReadonlySet<string> = new Set([
  'tackle', 'big-hit', 'held-up', 'handover', 'intercept', 'strip', 'error', 'drop', 'penalty', 'scrum', 'touch', 'dead-ball', 'on-full',
  'play-breaks-down', 'play-falls-apart', 'kickoff', 'half-time', 'full-time',
]);

interface PlayTallied { side: Side; play: PlayId; launched: number; cameOff: number; tries: number; breaks: number; player?: string; playerId?: string }

export class WhatWonTally {
  private readonly traits = new Map<string, TraitCredit>();
  private readonly specials: SpecialRecord[] = [];
  private readonly plays = new Map<string, PlayTallied>();
  private readonly brought: Record<Side, readonly PlayId[]>;
  /** The latest set play: whether its run is still going, whether it has its line break, and the tally before a break or try off it, with when that was. */
  private running: { tally: PlayTallied; open: boolean; broke: boolean; undo?: { tick: number; was: PlayTallied } } | null = null;
  private readonly actors: Record<Side, ReturnType<typeof matchSideActors>>;

  constructor(sheets?: Readonly<Record<Side, TeamSheet>>) {
    this.actors = { home: matchSideActors(sheets?.home), away: matchSideActors(sheets?.away) };
    this.brought = { home: sheetPlays(sheets?.home.plays), away: sheetPlays(sheets?.away.plays) };
  }

  note(e: SimEvent): void {
    this.notePlay(e);
    if (e.recalled || e.side === undefined || (!e.player && e.playerId === undefined)) return;
    const fired = e.kind === 'signature-play' || e.kind === 'special';
    const success = e.kind === 'signature-success' || e.kind === 'special-success';
    if (!fired && !success && (!e.trait || NOT_A_WIN.has(e.kind))) return;
    const actor = this.actors[e.side](e);
    if (!actor) return;
    const { player, playerId, key } = actor;
    const idField = playerId === undefined ? {} : { playerId };
    if (fired) {
      // Posts charge launches as `signature-play`, Flat chat (no script of its own) as `special`, as in
      // specialCard.specialFired. Detail: `posts-charge:coach` when the coach called it, `posts-charge` when the player or a rival's rule did (live/setPlays.ts).
      const [id, by] = (e.detail ?? '').split(':');
      if (player && isSpecialId(id)) this.specials.push({ side: e.side, player, ...idField, special: id, byCoach: by === 'coach', cameOff: false });
      return;
    }
    if (success) {
      // The man's latest firing of it that has not come off yet.
      for (let i = this.specials.length - 1; i >= 0; i--) {
        const s = this.specials[i]!;
        const samePlayer = s.playerId === playerId && (playerId !== undefined || s.player === player);
        if (s.side === e.side && samePlayer && s.special === e.detail && !s.cameOff) {
          s.cameOff = true;
          return;
        }
      }
      return;
    }
    if (!player || !e.trait) return;
    const t = traitOfLabel(e.trait);
    if (!t || TRAITS[t.id].bad) return;
    const traitKey = JSON.stringify([e.side, key, e.trait]);
    const seen = this.traits.get(traitKey);
    if (seen) seen.count++;
    else this.traits.set(traitKey, { side: e.side, player, ...idField, trait: e.trait, count: 1 });
  }

  private notePlay(e: SimEvent): void {
    if (e.kind === 'set-play') {
      this.running = null;
      const play = playOfDetail(e.detail)?.id;
      if (!e.side || !play || !this.brought[e.side].includes(play)) return;
      const key = `${e.side}:${play}`;
      const tally = this.plays.get(key) ?? { side: e.side, play, launched: 0, cameOff: 0, tries: 0, breaks: 0 };
      this.plays.set(key, tally);
      tally.launched++;
      this.running = { tally, open: true, broke: false };
      return;
    }
    const run = this.running;
    if (!run) return;
    const { tally } = run;
    // Called back for an earlier infringement: what the play led to since then never happened.
    if (e.calledBackFrom !== undefined && run.undo && run.undo.tick > e.calledBackFrom) {
      if (run.undo.was.player === undefined) delete tally.player;
      Object.assign(tally, run.undo.was);
      delete run.undo;
      run.open = false;
    }
    if (!run.open) return;
    if (e.side === tally.side && !e.recalled) {
      if (e.kind === 'play-comes-off' && e.detail === tally.play) tally.cameOff++;
      if (e.kind === 'try' || (e.kind === 'line-break' && !run.broke)) {
        run.undo ??= { tick: e.tick, was: { ...tally } };
        const actor = this.actors[e.side](e);
        // The first scorer is the man on the card; a man who broke the line is, until somebody scores.
        if (actor?.player && (tally.player === undefined || (e.kind === 'try' && tally.tries === 0))) {
          tally.player = actor.player;
          if (actor.playerId === undefined) delete tally.playerId;
          else tally.playerId = actor.playerId;
        }
        if (e.kind === 'try') tally.tries++;
        else {
          tally.breaks++;
          run.broke = true;
        }
      }
    }
    // A kick is the end of it unless the play is the kick.
    if (e.kind === 'try' || ENDS_PLAY.has(e.kind) || (e.kind === 'kick' && !PLAYS_BY_ID[tally.play].kick)) run.open = false;
  }

  /** The tally so far, copied; undefined when no trait was credited, no special fired and no play led to anything. */
  result(): WhatWon | undefined {
    const plays: PlayCredit[] = [...this.plays.values()].flatMap(({ player, ...p }) => (player && (p.tries || p.breaks) ? [{ ...p, player }] : []));
    if (!this.traits.size && !this.specials.length && !plays.length) return undefined;
    return {
      traits: [...this.traits.values()].map((c) => ({ ...c })), specials: this.specials.map((s) => ({ ...s })),
      ...(plays.length ? { plays } : {}),
    };
  }
}
