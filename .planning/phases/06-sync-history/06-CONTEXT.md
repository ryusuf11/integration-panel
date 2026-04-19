# Phase 6: Sync History - Context

**Gathered:** 2026-04-19
**Status:** Ready for research

<domain>
## Phase Boundary

The operator can trace every past sync event for an integration, including successful syncs, conflicts, and errors. This involves a global "Audit Log" view and a contextual "Recent Activity" list within the integration's DetailDrawer. The focus is on providing high-fidelity visibility into what changed, when, and by whom, with the ability to drill down into specific field-level differences using the existing `SyncReview` (readonly) view.

This phase refactors the existing `AuditLog.tsx` to match the project's established React Query patterns and elevates the visual polish to a "Premium Stripe-like" aesthetic.

</domain>

<decisions>
## Implementation Decisions

### Navigation & Context (HIST-04)
- **D-01: Contextual Entry Path.** Add a "View full history →" link at the bottom of the "Recent Activity" list in the `DetailDrawer`. 
- **D-02: Pre-filtering.** When navigating from the `DetailDrawer` to the `AuditLog`, the log must be automatically filtered to show only events for that specific integration.
- **D-03: Return Path.** The "Cancel" or "Back" action in the `AuditLog` should return the user to the `DetailDrawer` if they arrived via the contextual link, or to the dashboard if they arrived via the global navigation.

### Field Detail Depth (HIST-03)
- **D-04: Two-Stage Inspection.** 
    1. **Inline Expansion:** Clicking a timeline item in the `AuditLog` expands it to show the list of affected *field names* only.
    2. **Deep Dive:** A "View changes →" button (visible on items that support it) opens the full `SyncReview` (readonly) to show the actual before/after values. This reuses the existing `readonly` pattern in `SyncReview`.

### Data Architecture
- **D-05: React Query Standardization.** Refactor the `AuditLog` to use a `useAuditLog` hook. This ensures consistency with the data fetching and loading patterns used in Phases 3-5.
- **D-06: Event Detail Hook.** Create a `useEventDetail(eventId)` hook to fetch (mock) the specific changes for a given sync event, powering the `SyncReview` readonly view.

### Visual Polish & Aesthetics
- **D-07: Premium Timeline UI.** Elevate the `AuditLog` aesthetics:
    - Use multi-layer shadows for expanded items.
    - Replace Unicode icons with custom SVG status icons (or stylized CSS-based icons).
    - Apply `sohne-var` (ss01) typography for section headers and integration names.
    - Perform an 8px spacing audit to ensure perfect alignment and "Stripe-like" rhythm.

### Claude's Discretion
- The exact layout of the "View all history" link in the drawer (e.g., text link vs. secondary button).
- Whether to include a "Search by note/actor" filter in the Audit Log.
- The specific visual treatment of the timeline "line" (e.g., solid vs. dashed vs. gradient).

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Existing Implementation (read before planning)
- `src/features/history/AuditLog.tsx` — Current implementation to be refactored.
- `src/features/detail/DetailDrawer.tsx` — Where the contextual link must be added.
- `src/features/review/SyncReview.tsx` — Handles the "View changes" readonly view via `readonly` prop.
- `src/App.tsx` — Orchestrates the navigation between 'dashboard', 'audit', and 'review-readonly' views.
- `src/lib/mockData.ts` — Source for `ALL_EVENTS` and `READONLY_EVENTS`.

### Requirements
- `.planning/REQUIREMENTS.md` — HIST-01 through HIST-04.

### Design System
- `src/lib/tokens.ts` — Color and shadow tokens. Use `T.shadow.md` for expanded items; `T.purple` for primary actions.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `IntLogo` (src/components/IntLogo.tsx): Used for displaying integration logos in the timeline.
- `StatusPill` (src/components/StatusPill.tsx): Consider if this can be reused for the timeline status badges.
- `ALL_EVENTS` & `READONLY_EVENTS` (src/lib/mockData.ts): The primary data sources for this phase.

### Established Patterns
- View routing via `AppView` type in `App.tsx`.
- React Query hooks (`useIntegrations`, `useSyncMutation`) — `useAuditLog` should follow this pattern.
- Prop-based view switching: `readonly={true}` for `SyncReview`.

### Integration Points
- `App.tsx` navigation logic: Needs to handle the `integrationFilter` state when navigating from the drawer.
- `DetailDrawer.tsx`: Needs a new prop or action to trigger the filtered Audit Log view.

### Key Gap
- The current `AuditLog` uses direct imports of mock data, which lacks the loading/error states provided by React Query.
- The visual treatment of the timeline is currently "Standard Clean" and needs to be elevated to "Premium Stripe-like".

</code_context>

<specifics>
## Specific Ideas

- The timeline "line" should feel connected and continuous, with the status icon acting as a node.
- Use a subtle background color change or a left-border accent for expanded timeline items to distinguish them from the rest of the list.

</specifics>

<deferred>
## Deferred Ideas

- Advanced date-range filtering (FILT-03) — remains in v2 scope.
- Real-time updates (RT-01/RT-02) — remains in v2 scope.

</deferred>

---

*Phase: 06-sync-history*
*Context gathered: 2026-04-19*
