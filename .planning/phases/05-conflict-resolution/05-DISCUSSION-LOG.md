# Phase 5: Conflict Resolution - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-04-18
**Phase:** 05-conflict-resolution
**Areas discussed:** Conflict entry point, Conflict view scope, Post-resolution flow, Progress UX

---

## Conflict Entry Point

| Option | Description | Selected |
|--------|-------------|----------|
| Drawer CTA | Open DetailDrawer → 'Resolve X Conflicts' button instead of/alongside Sync Now | ✓ |
| Card-level CTA | Integration card shows Resolve button directly, no drawer needed | |
| Conflict badge click | Clicking the amber badge launches resolution flow | |

**User's choice:** Drawer CTA — "Resolve X Conflicts" in the DetailDrawer.

---

| Option | Description | Selected |
|--------|-------------|----------|
| Replace Sync Now | When status is conflict, show only Resolve button; Sync Now hidden | ✓ |
| Show both | Both buttons visible, Resolve is primary | |

**User's choice:** Replace Sync Now — when status is 'conflict', only "Resolve X Conflicts" is shown.

---

## Conflict View Scope

| Option | Description | Selected |
|--------|-------------|----------|
| Conflicts only | Load CONFLICTS_V2 directly, no API call, show only conflict items | ✓ |
| Trigger new sync first | Run Sync Now, then show result merged with conflicts | |

**User's choice:** Conflicts only — direct load from CONFLICTS_V2, no API call.

---

## Post-Resolution Flow

| Option | Description | Selected |
|--------|-------------|----------|
| Dashboard + toast | Return to integrations list with success toast | ✓ |
| Back to drawer | Return to DetailDrawer showing updated Synced status | |
| Success state on review page | Intermediate success screen before navigating away | |

**User's choice:** Dashboard + toast — consistent with existing handleApplyReview behavior.

---

## Progress UX

| Option | Description | Selected |
|--------|-------------|----------|
| Header count (current) | Sticky top bar shows 'X conflicts need a decision', Apply disabled until resolved | ✓ |
| Progress bar | Visual progress bar showing N of M resolved | |
| You decide | Claude picks best approach | |

**User's choice:** Header count — keep existing SyncReview behavior.

---

## Claude's Discretion

- Exact wording of the Resolve button label
- Whether to add a subtle resolve affordance on the integration card

## Deferred Ideas

None.
