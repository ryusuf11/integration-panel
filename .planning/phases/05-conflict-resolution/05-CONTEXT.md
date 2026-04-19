# Phase 5: Conflict Resolution - Context

**Gathered:** 2026-04-18
**Status:** Ready for planning

<domain>
## Phase Boundary

Operator can resolve every field conflict for an integration in "conflict" state and see it return to "Synced" — via a dedicated entry point in the DetailDrawer, loading existing conflicts directly (no new sync required), and landing back on the dashboard with a success toast.

This phase does NOT add new conflict detection logic — it adds the entry path and wires the existing `ConflictRow`/`SyncReview` components into a complete, navigable conflict resolution flow.

</domain>

<decisions>
## Implementation Decisions

### Conflict Entry Point
- **D-01:** "Resolve X Conflicts" button appears in the DetailDrawer when `integration.status === 'conflict'`. It replaces the "Sync Now" button — Sync Now is hidden while conflicts are pending.
- **D-02:** Resolve button label includes the conflict count: "Resolve 3 Conflicts". Uses primary purple styling.
- **D-03:** Non-conflict integrations show Sync Now only (no resolve button). Status: syncing/error/synced → Sync Now only.

### Conflict View Scope
- **D-04:** Clicking "Resolve Conflicts" loads `CONFLICTS_V2` directly — no API call, no new sync triggered. Shows conflict items only (not mixed with updates). Clean, focused resolution flow.
- **D-05:** Integration source for the view is the integration's name (e.g., "HubSpot"). `setReviewSource(integration.name)`.

### Post-Resolution Flow
- **D-06:** After "Apply Resolution" succeeds → navigate to dashboard (`setView('dashboard')`). Integration status updates to 'synced', conflicts → 0. Success toast: "X changes applied from [Source]." Consistent with existing `handleApplyReview` behavior.
- **D-07:** No intermediate success screen on the review page — go straight to dashboard.

### Progress UX During Resolution
- **D-08:** Keep existing header count approach ("X conflicts need a decision"). The sticky top bar already shows this. Apply button remains disabled until all conflicts resolved. No progress bar needed.

### Claude's Discretion
- The exact wording of the "Resolve" button label (could be "Resolve Conflicts", "Resolve 3 Conflicts", or "Review Conflicts") — use whichever reads most clearly in context.
- Whether to show a small "resolve" affordance on the integration card itself (tooltip, subtle link) — acceptable if it doesn't clutter the card.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Existing Implementation (read before planning)
- `src/features/review/ConflictRow.tsx` — Side-by-side conflict field component with keep/accept choices. Reuse as-is.
- `src/features/review/SyncReview.tsx` — Full review/conflict orchestration component. Entry point for conflict resolution. The `unresolvedCount` and `canApply` logic already handles CONF-04/CONF-05.
- `src/features/detail/DetailDrawer.tsx` — Where "Resolve Conflicts" button must be added. Props interface needs a new `onResolveConflicts` callback alongside `onSyncNow`.
- `src/App.tsx` — State orchestration: `handleApplyReview` already handles CONF-06 (status → 'synced'). `handleSyncNow` is the model for the new `handleResolveConflicts` function.
- `src/lib/mockData.ts` — `CONFLICTS_V2` is the data source for the conflict resolution flow. Check its export and type shape.

### Requirements
- `.planning/REQUIREMENTS.md` — CONF-01 through CONF-06

### Design System
- `src/lib/tokens.ts` — All color/style tokens. Use `T.warning`/`T.warningBg`/`T.warningBorder` for conflict indicators; `T.purple` for primary CTA.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `ConflictRow` (src/features/review/ConflictRow.tsx): Fully implements CONF-02, CONF-03. Props: `item`, `readonly`, `onResolve`, `source`. Ready to use.
- `SyncReview` (src/features/review/SyncReview.tsx): Handles CONF-04 (`unresolvedCount`), CONF-05 (Apply button), grouping by entity. Accepts `items`, `source`, `onApply`, `onCancel`, `readonly`.
- `handleApplyReview` in App.tsx: Already implements CONF-06 — maps source name to integration ID, sets `status: 'synced'`, `conflicts: 0`, `lastSync: 'Just now'`, shows toast.
- `Btn` component (src/components/Btn.tsx): Use `variant="primary"` for the Resolve CTA.

### Established Patterns
- View routing via `AppView` type union + `setView()` in App.tsx — same pattern for 'review' view applies to conflict resolution.
- Drawer callback props pattern: `onSyncNow: () => void` — add `onResolveConflicts: () => void` following the same pattern.
- State management: `setReviewItems`, `setReviewSource`, `setView('review')` sequence in App.tsx — replicate for conflict entry.

### Integration Points
- `DetailDrawer` props interface needs: `onResolveConflicts: () => void` (new)
- `App.tsx` needs: `handleResolveConflicts` function that loads `CONFLICTS_V2` and navigates to review
- `App.tsx` needs: conditional prop passing to `DetailDrawer` — pass both callbacks, drawer decides which to show based on `integration.status`

### Key Gap
- Currently no direct path from `status: 'conflict'` integration to the conflict resolution UI without triggering a new sync. `CONFLICTS_V2` is merged into review items only during `handleSyncNow` for HubSpot.

</code_context>

<specifics>
## Specific Ideas

- The "Resolve X Conflicts" button should feel like a clear action CTA — not a warning. Purple primary, same size as Sync Now.
- The drawer should visually reflect the conflict state — the amber "Conflict" badge already exists; the button swap is the main change needed.

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 05-conflict-resolution*
*Context gathered: 2026-04-18*
