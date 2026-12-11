# Sim Sprint Oct 2026 — Plans & Runbook

[Project library](../../README.md) · [Sprint plans](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

NRL Sim excerpt from the October 2026 multi-project sprint.

## Status at the time

- <b>N1, NRL match</b> (Phase 2 owner): [https://claude.ai/code/session\_01LMJqLHQDuYkD2nGzhrcrzz](https://claude.ai/code/session_01LMJqLHQDuYkD2nGzhrcrzz). Reviewing and merging 2c (#121), then 2d–2g, coach calls (all 7 recommendations approved), then Phase 3.
- <b>N2, NRL club</b> (QA pass): [https://claude.ai/code/session\_01N7338N8opitSS6Cinrbj6Y](https://claude.ai/code/session_01N7338N8opitSS6Cinrbj6Y). All four club features are merged; it is now running a full-season playthrough and soak test.
- <b>Leon's original session</b> "BAK-208 section F: fatigue mechanic" has stood down. Don't start NRL match work there.
- [ ] Confirm running sessions are on <b>Auto</b> mode (bot is switching N1/N2 on Mon 19 Oct).

## Plans

| ID | Plan | Repo | Status |
| --- | --- | --- | --- |
| N1 | NRL SIM: merge the PR stack, BAK-207 Phase 2 (2b–2g), Phase 3 balance | nrl-sim | <b>RUNNING</b> since Mon 19 Oct |
| N2 | NRL SIM: club side (random events, move and demolish facilities, rival squads, kits). Can run alongside N1 | nrl-sim | <b>RUNNING</b> since Mon 19 Oct |
| N3 | NRL SIM: lineup screen, sin-bins, coach calls (after N1 finishes 2g) | nrl-sim | Queued |

## NRL Sim queue

| Track | Order | Notes |
| --- | --- | --- |
- At most <b>one session per track</b> at a time, except <b>N1 and N2</b>, which can run together on nrl-sim (they touch different code).
| NRL match | <b>N1</b> (running) → N3 | Start N3 only after N1's status file says 2a–2g are merged |
| NRL club | N2 | Can run alongside N1; start when there's spare capacity |

## Detailed NRL Sim plans

[NRL SIM plans (N1-N4)](nrl-sim-plans-n1-n4.md)

[NRL SIM next plans (N5–N9)](nrl-sim-next-plans-n5n9.md)

[NRL SIM next plans (N10–N12)](nrl-sim-next-plans-n10n12.md)

[NRL SIM next plans (N13–N15)](nrl-sim-next-plans-n13n15.md)
