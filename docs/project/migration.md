# Project documentation migration

The repository is the source of truth for NRL Sim's product direction, design,
decisions and evidence. Start at the [hub](../hub/README.md). Use the
[maintenance guide](maintenance.md) to maintain the files through the same PR
process as the game. GitHub issues, PRs and Actions are the current record for
work and checks.

## Import and cutover

1. Inventory the project home and its descendants, dated plans, linked research,
   source databases and review discussions. Match shared rows to the NRL Sim
   project record and preserve related records and original dates.
2. Save the readable records in [the library](README.md), including record
   properties, relations, comments and project file attachments where
   retrievable. Keep a private source backup with the exported payloads,
   database definitions and saved views.
3. Update the hub and agent instructions and replace old references in specs,
   plans and evidence reports with their repository destinations. Match the
   imported backlog against existing issues before anyone files new work.
4. Verify record counts and relative links against the
   [inventory](records/inventory.json). Check access to the old project once more
   for any new edits or remaining files before retiring the old source.
5. Point the scheduled NRL Sim review at the versioned
   [daily project review](maintenance.md#daily-project-review). Check the first
   run after the switch for links to the hub, issues and evidence.

## Import on 10 December 2026

- The inventory covers 228 pages and records, including 199 rows from 18
  collections, and 66 comments across 66 discussions. It contains the source
  IDs and SHA-256 checksums of the rendered records at the time of import.
  [Collection definitions](records/collections.json) retain the properties,
  relations and settings for 28 saved views.
- In the shared project databases the query returned 21 work items, five
  product-document rows and zero delivery runs for NRL Sim. Project pages and
  plans cited those same records. The view checks found zero visible archived
  rows in the imported collections. The source snapshot includes existing
  drafts and older decisions with their original statuses.
- The import checked the NRL Sim pages, project relations, relevant backlinks and
  saved views. The backup captures the current accessible records. Older page
  revisions and deleted items in the source trash fall outside this snapshot.
- All 21 imported work items map to [existing repository work](work-item-reconciliation.md).
  The instructions and references in 15 open GitHub issues were redirected
  to repository specs and evidence. The saved **Define NRL Sim unlocks** task
  now points to repository docs and remains inactive.
- The [player feedback record](records/workspace-pages/player-feedback-competitor-reviews-8-nov-2026.md)
  cites a 4,130-row `corpus.csv`. The page and its competitor summaries were captured,
  and the CSV still needs to be recovered from the original research files or
  through a workspace export.

## Verify the handover

- Open the hub and the design records from a fresh checkout and follow their
  links, including the card and career review discussions.
- Check that active schedules and integration prompts write durable NRL Sim
  changes through the repository and that they use the appropriate GitHub
  evidence. The documented 7:15 am Brisbane sweep still needs to be retargeted
  in the scheduler that owns it.
- Keep the private backup available during cutover. The GitHub repository is
  public, so confirm the publication scope before pushing imported material.
