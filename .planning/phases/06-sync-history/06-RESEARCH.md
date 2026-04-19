# Phase 06: Sync History - Research

**Researched:** 2026-04-19
**Domain:** Audit Logs, React Query Integration, Premium UI/UX
**Confidence:** HIGH

## Summary

This phase focuses on elevating the `AuditLog` from a simple list to a "Premium Stripe-like" experience. This involves both an architectural shift to React Query for data management and a significant UI/UX polish. Key deliverables include a refactored `AuditLog` with pre-filtering, two-stage change inspection, and a refined visual aesthetic using layered shadows and stylistic typography.

**Primary recommendation:** Use React Query for both the chronological log and the field-level detail fetch. Introduce an `integrationFilter` parameter to the `useAuditLog` hook to enable seamless contextual navigation from the `DetailDrawer`.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **D-01: Contextual Entry Path.** Add a "View full history →" link at the bottom of the "Recent Activity" list in the `DetailDrawer`. 
- **D-02: Pre-filtering.** When navigating from the `DetailDrawer` to the `AuditLog`, the log must be automatically filtered to show only events for that specific integration.
- **D-03: Return Path.** The "Cancel" or "Back" action in the `AuditLog` should return the user to the `DetailDrawer` if they arrived via the contextual link, or to the dashboard if they arrived via the global navigation.
- **D-04: Two-Stage Inspection.** 
    1. **Inline Expansion:** Clicking a timeline item in the `AuditLog` expands it to show the list of affected *field names* only.
    2. **Deep Dive:** A "View changes →" button (visible on items that support it) opens the full `SyncReview` (readonly) to show the actual before/after values.
- **D-05: React Query Standardization.** Refactor the `AuditLog` to use a `useAuditLog` hook. This ensures consistency with the data fetching and loading patterns used in Phases 3-5.
- **D-06: Event Detail Hook.** Create a `useEventDetail(eventId)` hook to fetch (mock) the specific changes for a given sync event, powering the `SyncReview` readonly view.
- **D-07: Premium Timeline UI.** Elevate the `AuditLog` aesthetics:
    - Use multi-layer shadows for expanded items.
    - Replace Unicode icons with custom SVG status icons.
    - Apply `sohne-var` (ss01) typography for section headers and integration names.
    - Perform an 8px spacing audit to ensure perfect alignment and "Stripe-like" rhythm.

### the agent's Discretion
- The exact layout of the "View all history" link in the drawer (e.g., text link vs. secondary button).
- Whether to include a "Search by note/actor" filter in the Audit Log.
- The specific visual treatment of the timeline "line" (e.g., solid vs. dashed vs. gradient).

### Deferred Ideas (OUT OF SCOPE)
- Advanced date-range filtering (FILT-03).
- Real-time updates (RT-01/RT-02).
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| HIST-01 | User can view a chronological list of past sync events for an integration | `useAuditLog` hook with `integration` filter; `ALL_EVENTS` mock source. |
| HIST-02 | User can see event metadata: timestamp, version, status, trigger | `statusConfig` and SVG status icons; `version` badge in row. |
| HIST-03 | User can expand a sync event to inspect what fields changed | Two-stage expansion logic: inline `fields` list + `SyncReview` readonly. |
| HIST-04 | User can navigate to Sync History from integration detail | `onOpenHistory` callback in `DetailDrawer`; pre-filtering logic in `App.tsx`. |
</phase_requirements>

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Audit Data Fetching | API / Backend (Mock) | Browser (React Query) | Server-side truth, client-side caching/sync. |
| Event Filtering | Browser (UI State) | Browser (React Query) | Filters passed as query keys for instant UI updates. |
| Navigation Context | Browser (App State) | — | Tracks entry source ('dashboard' vs 'drawer') for return path. |
| Field-Level Detail | API / Backend (Mock) | Browser (React Query) | On-demand fetch of heavy change objects (`ReviewItem[]`). |
| Premium Visuals | Client (CSS/Tailwind) | — | Implementation of `ss01` and multi-layered shadows. |

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| React | 19.x | UI Library | Project baseline. |
| @tanstack/react-query | 5.99.0 | Server State Mgmt | Mandatory per D-05. [VERIFIED: npm registry] |
| TypeScript | 6.x | Type Safety | Ensures schema compliance for mock events. |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|--------------|
| Tailwind CSS | 4.x | Styling | Utility-first layout and spacing audit. |
| Custom Icons | — | Status Icons | SVG implementation of `synced`, `error`, `conflict`. |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| React Query | `useEffect` + `useState` | No automatic caching, loading states, or refetching. Contradicts D-05. |
| Lucide Icons | Custom SVG | Custom SVG (D-07) allows for pixel-perfect Stripe matching. |

**Installation:**
```bash
npm install @tanstack/react-query
```

## Architecture Patterns

### Recommended Project Structure
```
src/
├── api/
│   └── history.ts      # New: API functions for audit events
├── hooks/
│   ├── useAuditLog.ts  # New: React Query wrapper for the log
│   └── useEventDetail.ts # New: React Query wrapper for detail fetch
├── features/
│   ├── history/
│   │   ├── AuditLog.tsx # Refactored: Uses hooks, premium UI
│   │   └── AuditRow.tsx # New: Encapsulates row state (expanded)
```

### Pattern 1: Parameterized Audit Query
Filters (integration, status) should be part of the `queryKey`. This allows for cached results per filter and automatic refetching when filters change.

```typescript
// Pattern: Key includes filter object
export function useAuditLog(filters: AuditFilters) {
  return useQuery({
    queryKey: ['auditLog', filters],
    queryFn: () => getAuditLog(filters),
  });
}
```

### Pattern 2: Two-Stage Inspection Flow
- **Stage 1 (Inline):** Lightweight list of strings (`fields: string[]`). Loaded with the main log.
- **Stage 2 (Deep Dive):** Heavy array of objects (`items: ReviewItem[]`). Fetched on demand via `useEventDetail`.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Data Caching | Custom `Map` or `useState` | React Query | Handles stale-while-revalidate, query keys, and deduplication. |
| Loading Skeletons | Custom `if (loading)` logic | React Query `isLoading` | Provides consistent status across the app. |
| Multi-layered Shadows | Raw CSS values | `T.shadow.md` tokens | Ensures consistency with the project's design system. |

## Common Pitfalls

### Pitfall 1: Navigation Source Ambiguity
**What goes wrong:** User clicks "Back" in Audit Log and gets sent to Dashboard, even if they came from a specific integration's Drawer.
**How to avoid:** Track `navigationSource` in `App.tsx` state or pass a `returnTo` parameter.

### Pitfall 2: Stale Detail Data
**What goes wrong:** Opening a "View changes" for event A, then event B, and briefly seeing event A's data.
**How to avoid:** Ensure `useEventDetail` includes the `eventId` in the `queryKey` and use `enabled: !!eventId`.

### Pitfall 3: Typographic Inconsistency
**What goes wrong:** Mixing Inter (standard) with Inter (ss01) in headings, breaking the "Stripe feel".
**How to avoid:** Create a shared `Heading` component that applies `font-feature-settings: "ss01"` and `fontWeight: 300`.

## Code Examples

### Custom SVG Status Icons (D-07)
```typescript
const StatusNode = ({ status }: { status: string }) => {
  if (status === 'synced') return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="9" fill={T.successBg} stroke={T.successBorder} />
      <path d="M6 10l3 3 5-5" stroke={T.success} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
  // ... others
}
```

### Contextual Navigation in App.tsx
```typescript
const handleOpenAudit = (integration?: string) => {
  setAuditFilter(integration ?? 'all');
  setAuditSource(integration ? 'drawer' : 'dashboard');
  setView('audit');
};
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `useEffect` fetching | `useQuery` | 2023+ (Tanstack v5) | Declarative state, caching, built-in loading. |
| Unicode Icons | Vector SVG Nodes | 2024 (Stripe ref) | High-fidelity, sharp visuals on 2x/3x screens. |
| Standard Weight | Whisper-weight (300) | 2024 (Design) | Premium, authoritative feel for B2B dashboards. |

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | React Query v5 is the desired version. | Standard Stack | Minor API differences if v4. |
| A2 | Inter supports the requested `ss01` stylistic set. | Summary | Typography might not match Design reference exactly. |

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js / npm | All | ✓ | 20.x | — |
| Vite | Build | ✓ | 6.x | — |
| React | UI | ✓ | 19.x | — |
| @tanstack/react-query | Data Management | ✗ | — | **Action Required: Install** |

**Missing dependencies with no fallback:**
- `@tanstack/react-query` — Required for D-05 and D-06.

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest (Recommended) |
| Config file | `vitest.config.ts` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command |
|--------|----------|-----------|-------------------|
| HIST-01 | Filter Audit Log by Integration | Unit | `npm run test AuditLog.test.tsx` |
| HIST-03 | Two-Stage Expansion | Integration | `npm run test-e2e` |
| HIST-04 | Navigate from Drawer | Integration | `npm run test-e2e` |

## Security Domain

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V5 Input Validation | yes | Pre-filter integration names against known IDs. |
| V12 Data Protection | yes | Readonly view ensures history cannot be mutated. |

### Known Threat Patterns for Audit Logs

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| Log Tampering | Tampering | Audit logs are strictly read-only in the UI. |
| Data Leakage | Info Disclosure | Ensure field-level details are only fetched for authorized events. |

## Sources

### Primary (HIGH confidence)
- `src/features/history/AuditLog.tsx` - Existing implementation analysis.
- `06-CONTEXT.md` - Locked implementation decisions.
- `@tanstack/react-query` docs - Hook patterns and query keys.

### Secondary (MEDIUM confidence)
- Stripe Design System (Stripe Press) - Reference for whisper-weight typography and layered shadows.

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - Standard React Query patterns.
- Architecture: HIGH - Clear separation of API/Hooks/UI.
- Pitfalls: MEDIUM - Navigation source tracking is a common UX edge case.

**Research date:** 2026-04-19
**Valid until:** 2026-05-19
