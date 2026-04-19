# Phase 3: Integrations List - Context

**Gathered:** 2026-04-18
**Status:** Ready for planning

<domain>
## Phase Boundary

Operator can browse all integrations, see their status badges (Synced, Syncing, Conflict, Error), last sync time, version number, and navigate to any detail view. Includes a summary count of integrations with conflicts or errors in the list header and an empty state when no integrations exist.

</domain>

<decisions>
## Implementation Decisions

### Data Fetching
- **D-01:** `IntegrationsList` MUST NOT accept `integrations` as a prop directly from `App.tsx` (once Phase 2 is executed). It should handle its own loading state using `getIntegrations()` from `src/api/sync.ts`.
- **D-02:** Use a "Pull-to-refresh" or simple "Refresh" button in the header to re-trigger `getIntegrations()`.

### Layout & Components
- **D-03:** Refactor `IntegrationsList.tsx` and `IntegrationCard.tsx` to use centralized types from `src/api/types.ts`.
- **D-04:** Implement `EmptyState` component for when `integrations.length === 0`.

### UI Polish
- **D-05:** Ensure the summary "Needs Attention" banner in `IntegrationsList` accurately counts both `conflict` and `error` states.
- **D-06:** Ensure `IntegrationCard` displays the `version` number (INTG-03), which is currently missing from the prototype.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Configuration
- `ROADMAP.md` — Phase 3 goals and success criteria.
- `REQUIREMENTS.md` — INTG-01 through INTG-05 and ERR-06.

### Design System
- `DESIGN.md` — Card styling, spacing, and status badge colors.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `IntegrationCard.tsx` — Solid base, needs version number display and type update.
- `IntegrationsList.tsx` — Has the "Needs Attention" banner logic, needs refactor for async data.
- `src/components/IntLogo.tsx` — Handles service icons.
- `src/components/StatusPill.tsx` — Handles status badges.

### Established Patterns
- Grid layout with `minmax(260px, 1fr)`.
- Hover effects with `useState` and manual style manipulation (inline styles).

### Integration Points
- `src/App.tsx` — Will likely host the `IntegrationsList` as the main view.

</code_context>

<deferred>
## Deferred Ideas

- **Filtering & Search:** Deferred to v2 (FILT-01, FILT-02).
- **Real-time polling:** Deferred to Phase 8 or v2 (RT-01).

</deferred>

---

*Phase: 03-integrations-list*
*Context gathered: 2026-04-18*
