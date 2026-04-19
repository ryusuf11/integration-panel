# Phase 2: Mock Data Layer - Context

**Gathered:** 2026-04-18
**Status:** Ready for planning (Refinement)

<domain>
## Phase Boundary

All non-real data is available via simulated async API functions, typed with zero `any`, covering integrations in all four states (Synced, Syncing, Conflict, Error), sync history events, and conflict scenarios.

</domain>

<decisions>
## Implementation Decisions

### Type & Data Organization
- **D-01:** Centralize all API contract types (e.g., `IntegrationStatus`, `Integration`, `HistoryEvent`, `ReviewItem`, `AuditEvent`) to `src/api/types.ts`.
- **D-02:** Keep hardcoded mock fixtures in `src/lib/mockData.ts`. These fixtures MUST import their types from `src/api/types.ts`.

### Async Simulation Strategy
- **D-03:** All mock API functions in `src/api/` (e.g., `getIntegrations()`, `getHistory()`, `fetchSync()`) MUST return a `Promise` and use a `setTimeout` (approx 500-800ms) to simulate realistic network latency and allow testing of loading states.

### Mock Data Scalability
- **D-04:** Stick to hardcoded fixtures for simplicity and determinism. Avoid dynamic generators (like Faker) unless a specific stress test requirement arises.

### Fetcher Pattern
- **D-05:** Components MUST NOT import `INTEGRATIONS_V2` or other fixtures directly. Instead, they MUST use async functions in `src/api/` that wrap these fixtures. This ensures a clean transition to a real backend later.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Configuration
- `init.md` — Tech stack and architecture constraints.
- `ROADMAP.md` — Phase goals and success criteria.

### Design System
- `DESIGN.md` — Theme tokens and UI components that will consume this data.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/lib/mockData.ts` contains comprehensive hardcoded fixtures (`INTEGRATIONS_V2`, `HISTORY_V2`, `CONFLICTS_V2`, `ALL_EVENTS`) that cover the required scenarios.

### Established Patterns
- `src/api/sync.ts` already implements a `fetchSync` function with simulation modes (200/4xx/5xx). This should be the template for other mock API functions.

### Integration Points
- `src/features/integrations/IntegrationsList.tsx` will be the first consumer of `getIntegrations()`.
- `src/features/detail/DetailDrawer.tsx` will consume `fetchSync()` and `getHistory()`.

</code_context>

<deferred>
## Deferred Ideas

- **Faker Generation:** Postponed until bulk data testing is explicitly requested.
- **MSW Implementation:** Replaced by direct mock async functions as per project-level decision in `STATE.md`.

</deferred>

---

*Phase: 02-mock-data-layer*
*Context gathered: 2026-04-18*
