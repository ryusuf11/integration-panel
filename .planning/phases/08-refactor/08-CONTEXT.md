# Phase 8: Two-Pass Refactor - Context

**Gathered:** 2026-04-19
**Status:** Ready for planning/execution

<domain>
## Phase Boundary

Bring the codebase to production-grade standards across two passes: (1) engineering architecture refactor and (2) full UI/UX design system audit. This is exclusively focused on code structure and design system adherence — no new capabilities are being added.

</domain>

<decisions>
## Implementation Decisions

### Design Implementation Source
- **D-01:** The UI components and structural layouts provided in `.design-ref/` (e.g., `MainViews.jsx`, `SyncReview.jsx`, `AuditLog.jsx`) represent the exact UI reference. All refactored front-end code must visually mirror this source.
- **D-02:** As a senior UI/UX designer, the assigned agent is explicitly permitted to improve and polish these references — focusing on pixel-perfect alignment, hierarchy, consistent spacing (e.g., 4px baseline grids), and premium aesthetic choices.

### Design Token Adherence
- **D-03:** Convert the legacy `DS2` tokens in the reference code into Tailwind overrides strictly adhering to the values in `.design-ref/IMPL-NOTES.md` and `.planning/PROJECT.md` (e.g., swapping `#0369a1` DS2 purple with `#533afd` Stripe purple).
- **D-04:** Enforce Stripe-inspired blue-tinted box shadows and specific border-radii (`4px` for inputs/buttons, `6px` for cards, `8px` for featured). 
- **D-05:** Apply `font-feature-settings: "ss01"` (ss01) to all `sohne-var` text. Tabular numbers should use `tnum`.

### The Agent's Discretion
- Micro-interactions (hover, active, focus-visible styling).
- Loading skeleton designs for the existing states.
- Exact mapping of `.design-ref` raw elements into Shadcn UI primitives, ensuring optimal semantic HTML/accessibility and layout composition.

</decisions>

<specifics>
## Specific Ideas

- The user explicit requested: "follow this UI implementation in `.design-ref` and improve it as senior UI/UX designer".
- The UI should feel premium, responsive, and incredibly fast, aligned with top-tier B2B tooling (like Stripe, Linear).

</specifics>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Design Guidelines & Raw Implementation
- `.design-ref/IMPL-NOTES.md` — Core mapping logic connecting token overrides and implementation strategy.
- `.design-ref/MainViews.jsx` — Core layout views (Dashboard, Integrations Card, Drawer).
- `.design-ref/SyncReview.jsx` — Resolution flows, conflicts rendering.
- `.design-ref/AuditLog.jsx` — Sync history rendering logic.
- `.design-ref/shared.jsx` — Shared utility components (buttons, badges, toast, spinner).

### Architecture Rules
- `.planning/phases/08-refactor/PLAN.md` — Enforces exact folder structures (`features/`, `api/`, `hooks/`) and validation gates (`tsc`, `eslint`).

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- The raw components in `.design-ref/` should be translated and typed in TypeScript, bridging the gap between the currently functioning logic in `src/` and the updated premium UI references.

### Established Patterns
- Pure UI vs Container: Presentational components remain pure and data-agnostic; Containers (`DetailDrawer.tsx`, `IntegrationsList.tsx`) manage React Query state and pass it down.
- Tailwind CSS class composition supplemented with `cn()` utility for conditional state resolution.

</code_context>

<deferred>
## Deferred Ideas

- None — discussion stayed within phase scope. All visual updates align cleanly with Phase 8 targets.

</deferred>

---

*Phase: 08-refactor*
*Context gathered: 2026-04-19*
