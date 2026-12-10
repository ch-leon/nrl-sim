# Project maintenance

Use the [hub](../hub/README.md) for current direction and [AGENTS.md](../../AGENTS.md)
for the development and merge process.

| When something changes | Where to put it |
| --- | --- |
| Game rules, UI behaviour, or technical contracts | Update the relevant file in [specs](../specs/) and the code or data it describes. |
| Product decisions | Record the decision, date, status, rationale, evidence and any decision it supersedes in the relevant spec or the [decision log](records/decision-log/README.md). Link the spec from the log when separate. |
| Upcoming work and unresolved product questions | Use [Roadmap](../hub/roadmap.md) for direction and GitHub issues for actionable scope and done-when criteria. Leon authorises work that needs a product decision. |
| Shipped work | Update [Features](../hub/features.md) under **Recently added** in the change PR. Move the roadmap entry when relevant and link the PR. |
| QA, playtests, balance, and release evidence | Use the PR, CI artifacts and a [status](../status/) report when evidence needs to remain readable. Include the tested SHA. See [deployment](../deployment.md) for production tags and verification and [balance](../../balance/README.md) for experiments. |
| Research, art or audio references, and design history | Save the material in the [project library](README.md) or the relevant design document. Retain citations and record asset ownership and licence where known. |

## Daily project review

1. Read the [hub](../hub/README.md), then inspect changes since the last review in
   [main](https://github.com/ch-leon/nrl-sim/commits/main/), [issues](https://github.com/ch-leon/nrl-sim/issues),
   [PRs](https://github.com/ch-leon/nrl-sim/pulls) and [Actions](https://github.com/ch-leon/nrl-sim/actions).
   Check open decisions, failed checks, release evidence and risks that affect Leon.
2. Reconcile durable facts in the owning file when a merged change, playtest or
   decision is missing. Use a scoped PR with source links for any needed update.
   Use the live links for issue, PR and build status during each review.
3. Send the usual short update when something changed or needs Leon's input.
   Distinguish merged changes, successful deployments and verified live builds.
   A successful deploy run establishes deploy status. The title-screen SHA
   identifies the build being played.

When a change supersedes an old decision or proposal, link forward from a record
someone could still follow. Preserve its date and original evidence.
