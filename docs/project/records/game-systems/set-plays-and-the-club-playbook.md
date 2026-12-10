# Set plays and the club playbook

[Project library](../../README.md) · [Game Systems](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Purpose and current behaviour

Purpose: turn the owned playbook and selected match plays into contextual attacking choices. With the ball, the COACH tray shows up to three taken-in plays and their weakest fielded player’s footy IQ. A tapped play waits for the next eligible play-the-ball/tap; the result tag reports the outcome. Plays can lapse, break down or be intercepted. The simulation resolves outcomes through seeded rules. A side with no plays avoids the new branch/roll, preserving prior behaviour. Dependencies: playbook ownership, selected match sheet, player IQ, possession, launch restrictions and coach-call plumbing. The older roadmap entry listing set plays as Later is superseded by PR #517. Source: current-main [features.md](http://features.md), setPlays.ts and matchOverlay.ts; this is not a deployed-build playtest.

## Implementation and verification

Implemented in main e8e626d (#517). Source review only; Leon’s ×1/×2 feel check remains outstanding in the merge description.

Source revision: <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Checked on 2026-11-07 by source review. Runtime behaviour on the deployed build was not tested in this pass.

[Primary code source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/match/league/live/setPlays.ts)

## Code map

- [src/data/plays.ts](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/plays.ts)
- [src/systems/playbook.ts](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/systems/playbook.ts)
- [src/match/league/plays.ts](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/match/league/plays.ts)
- [src/match/league/live/setPlays.ts](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/match/league/live/setPlays.ts)
- [src/ui/screens/matchOverlay.ts](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/ui/screens/matchOverlay.ts)

## Related knowledge

[Game Design Bible](../workspace-pages/game-design-bible.md) · [QA & Playtesting](../workspace-pages/qa-playtesting.md)

Add tuning/content/work-item relations as actual work needs them.

## Record properties

- **Tactics & coach calls.** [Block play](../tactics-coach-calls/block-play.md), [Inside ball](../tactics-coach-calls/inside-ball.md), [Short-side raid](../tactics-coach-calls/short-side-raid.md), [Cut-out to the winger](../tactics-coach-calls/cut-out-to-the-winger.md), [Second-man play](../tactics-coach-calls/second-man-play.md), [Block shift](../tactics-coach-calls/block-shift.md), [Kick-pass to the corner](../tactics-coach-calls/kick-pass-to-the-corner.md), [Chip and chase](../tactics-coach-calls/chip-and-chase.md), [The Rambo](../tactics-coach-calls/the-rambo.md), [The long ball](../tactics-coach-calls/the-long-ball.md)
- **Summary.** Buy and select up to three plays, then call an available play from the match’s COACH tray while attacking.
- **Status.** Live
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/match/league/live/setPlays.ts
- **Code paths.** src/data/plays.ts<br />src/systems/playbook.ts<br />src/match/league/plays.ts<br />src/match/league/live/setPlays.ts<br />src/ui/screens/matchOverlay.ts
- **Area.** Match
- **System.** Set plays and the club playbook
- **Last verified.** 2026-11-07
