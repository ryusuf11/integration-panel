# Phase 03: Integrations List - Research

**Researched:** 2026-04-18
**Domain:** UI List & Mock API Integration
**Confidence:** HIGH

## Summary

This phase focuses on transitioning the "Integrations List" from a static prototype to a production-quality feature that handles its own data lifecycle, including loading and empty states. Key improvements include centralizing domain types, implementing version number display on cards (INTG-03), and adding a refresh mechanism (D-02). The feature will be decoupled from the global `App` state for initial data loading, although `App` will still manage the selection and review flow.

**Primary recommendation:** Move all entity types to `src/api/types.ts` first, then refactor `IntegrationsList` to manage local `loading` and `integrations` state via a new `getIntegrations()` mock API function.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Data Fetching | `IntegrationsList` | `src/api/sync.ts` | The list owns its data lifecycle per D-01. [CITED: 03-CONTEXT.md] |
| Loading State | `IntegrationsList` | `MiniSpinner` | Local UI concern for async feedback. [VERIFIED: INTG-01 / ERR-01] |
| Empty State | `IntegrationsList` | — | Handles the case when no integrations are returned. [CITED: ERR-06] |
| Service Branding | `IntLogo` | — | Maps service names to colors/icons. [VERIFIED: src/components/IntLogo.tsx] |
| Versioning | `IntegrationCard` | — | Displays version metadata for each service. [CITED: INTG-03] |

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **D-01:** `IntegrationsList` MUST NOT accept `integrations` as a prop directly from `App.tsx`. It should handle its own loading state using `getIntegrations()` from `src/api/sync.ts`.
- **D-02:** Use a "Refresh" button in the header to re-trigger `getIntegrations()`.
- **D-03:** Refactor `IntegrationsList.tsx` and `IntegrationCard.tsx` to use centralized types from `src/api/types.ts`.
- **D-04:** Implement `EmptyState` component for when `integrations.length === 0`.
- **D-05:** Ensure the summary "Needs Attention" banner in `IntegrationsList` accurately counts both `conflict` and `error` states.
- **D-06:** Ensure `IntegrationCard` displays the `version` number (INTG-03).

### the agent's Discretion
- Placement of version number on the card.
- Visual design of the `EmptyState`.

### Deferred Ideas (OUT OF SCOPE)
- **Filtering & Search:** Deferred to v2 (FILT-01, FILT-02).
- **Real-time polling:** Deferred to Phase 8 or v2 (RT-01).
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| INTG-01 | View integrations with service name, icon, and status badge. | `IntLogo` and `StatusPill` are verified as ready. [VERIFIED: src/components/] |
| INTG-02 | Status badges for Synced, Syncing, Conflict, Error. | `StatusPill` handles all states with animations. [VERIFIED: src/components/StatusPill.tsx] |
| INTG-03 | See last sync time and version number for each card. | Last sync is present; version number needs to be added. [VERIFIED: src/features/integrations/IntegrationCard.tsx] |
| INTG-05 | Summary count of conflicts/errors in list header. | Banner logic is present and verified. [VERIFIED: src/features/integrations/IntegrationsList.tsx] |
| ERR-06 | Empty state when no integrations exist. | Design planned using standard Stripe-inspired tokens. [CITED: DESIGN.md] |

</phase_requirements>

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| React | 19.2.5 | UI Library | [VERIFIED: npm registry] Latest stable. |
| TypeScript | 6.0.3 | Language | [VERIFIED: npm registry] Latest stable. |
| Vite | 8.0.8 | Build Tool | [VERIFIED: npm registry] Latest stable. |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|--------------|
| `MiniSpinner` | — | Loading feedback | During async data fetching in `IntegrationsList`. [VERIFIED: src/components/MiniSpinner.tsx] |
| `IntLogo` | — | Brand logos | Displaying service abbreviations and colors. [VERIFIED: src/components/IntLogo.tsx] |

**Installation:**
No new packages required. Existing project uses standard React/Vite.

## Architecture Patterns

### Recommended Project Structure
```
src/
├── api/
│   ├── types.ts      # NEW: Centralized domain types
│   └── sync.ts       # UPDATED: Add getIntegrations() mock function
├── components/
│   ├── EmptyState.tsx # NEW: Reusable empty state UI
│   └── MiniSpinner.tsx # Existing
└── features/
    └── integrations/
        ├── IntegrationsList.tsx # UPDATED: Async fetching & Refresh logic
        └── IntegrationCard.tsx  # UPDATED: Version number display
```

### Pattern 1: Async Data Accessor (D-01)
`IntegrationsList` will call `getIntegrations()` in a `useEffect`. This ensures the component is self-contained for data loading while keeping the actual data source (mock fixtures) isolated in the API layer.

### Anti-Patterns to Avoid
- **Hardcoding Mock Data in Component:** Components MUST NOT import `INTEGRATIONS_V2` directly. [CITED: 02-RESEARCH.md]
- **Prop Drilling for Primary Data:** `IntegrationsList` should fetch its own list rather than receiving it from `App.tsx`. [CITED: D-01]

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Spinners | Custom SVG | `MiniSpinner` | Phase 1 standard component with correct animation. |
| Status Pills | Inline badges | `StatusPill` | Encapsulates logic for colors, icons, and pulses. |
| Version Numbers | Global search/replace | `i.version` | Mock data already contains correct version strings. |

## Common Pitfalls

### Pitfall 1: Missing Version Display
**What goes wrong:** Requirements `INTG-03` specifically asks for version number, which is missing in the prototype.
**How to avoid:** Explicitly add a `version` field to the `IntegrationCard` footer.

### Pitfall 2: Sync State Mismatch
**What goes wrong:** `IntegrationsList` might show "Synced" while `App.tsx` thinks it's "Conflict" if they don't share state or re-fetch correctly.
**How to avoid:** Use a refresh button (D-02) and ensure `onSelect` returns the latest object to `App.tsx`.

## Code Examples

### Standardized `src/api/types.ts` (D-03)
```typescript
// Verified entities from mockData.ts
export type IntegrationStatus = 'synced' | 'syncing' | 'conflict' | 'error';

export interface Integration {
  id: string;
  name: string;
  category: string;
  status: IntegrationStatus;
  conflicts: number;
  lastSync: string;
  version: string;
  records: number;
  errorMsg?: string;
}

export type ReviewItemType = 'update' | 'conflict';
export type Resolution = 'keep' | 'accept' | null;

export interface ReviewItem {
  id: string;
  type: ReviewItemType;
  entity: string;
  recordName: string;
  field: string;
  label: string;
  currentValue: string;
  newValue: string;
  source: string;
  selected?: boolean;
  resolution?: Resolution;
  warning?: string | null;
  resolvedBy?: string;
  note?: string;
}
```

### IntegrationCard Version Display (INTG-03)
```tsx
<div style={{ 
  fontSize: 11, 
  color: T.label, 
  fontFamily: T.font, 
  fontFeatureSettings: '"tnum"' // Standard for numeric data [CITED: DESIGN.md]
}}>
  {i.version}
</div>
```

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | `getIntegrations()` is intended to return `INTEGRATIONS_V2` mock fixture. | Summary | Might need to support pagination or filtering early. |
| A2 | "List header" refers to the section containing the "Integrations" title. | Summary | Might be a different visual container. |
| A3 | Empty state icon should be a generic plug or service icon. | Summary | Aesthetic mismatch with "Stripe" design. |

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| React | UI Framework | ✓ | 19.2.5 | — |
| MiniSpinner | Loading State | ✓ | — | — |
| IntLogo | Service Icons | ✓ | — | — |
| T tokens | Design System | ✓ | — | — |

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest (Assumed) |
| Quick run command | `npm test` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| INTG-01 | `IntegrationsList` renders 6 cards. | Integration | `npm test` | ❌ Wave 0 |
| INTG-03 | `IntegrationCard` displays version number. | Component | `npm test` | ❌ Wave 0 |
| ERR-06 | `IntegrationsList` shows empty state for `[]`. | Component | `npm test` | ❌ Wave 0 |

## Sources

### Primary (HIGH confidence)
- `src/features/integrations/IntegrationsList.tsx` - Current prototype logic.
- `src/features/integrations/IntegrationCard.tsx` - Current card layout.
- `03-CONTEXT.md` - Phase 3 decisions.
- `REQUIREMENTS.md` - INTG-01 to INTG-05 and ERR-06.

### Secondary (MEDIUM confidence)
- `DESIGN.md` - Typography and token usage.

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - Registry verified.
- Architecture: HIGH - Follows D-01 through D-06 explicitly.
- Pitfalls: HIGH - Identified missing requirements from prototype audit.

**Research date:** 2026-04-18
**Valid until:** 2026-05-18
