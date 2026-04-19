---
phase: 03-integrations-list
plan: "02"
subsystem: feature-ui
tags: [integrations, card, list, async-fetch, loading-state, refresh]

dependency_graph:
  requires: [src/api/sync.ts, src/api/types.ts, src/components/EmptyState.tsx, src/components/MiniSpinner.tsx, src/components/StatusPill.tsx, src/lib/tokens.ts]
  provides: [src/features/integrations/IntegrationCard.tsx, src/features/integrations/IntegrationsList.tsx]
  affects: [src/App.tsx]

tech_stack:
  added: []
  patterns: [async-useEffect-fetch, self-contained-state, inline-style-tokens, color-hash-initials, hover-lift-card]

key_files:
  created:
    - src/features/integrations/IntegrationCard.tsx
    - src/features/integrations/IntegrationsList.tsx
  modified:
    - src/App.tsx

decisions:
  - "D-01 honored: IntegrationsList manages own state via getIntegrations(), no prop injection from App.tsx"
  - "D-02 honored: Refresh button in header re-triggers fetch, disabled while loading"
  - "D-03 honored: Both components import Integration type from src/api/types.ts"
  - "D-04 honored: EmptyState shown when loading === false && integrations.length === 0"
  - "D-05 honored: Needs Attention banner filters status === 'conflict' || status === 'error'"
  - "D-06 honored: IntegrationCard displays version with mono font and tnum feature settings"
  - "Service icons use colored-initials approach (no IntLogo dependency) since IntLogo was deleted in reset"

metrics:
  duration: "~6 minutes"
  completed: "2026-04-19T03:08:22Z"
  tasks_completed: 3
  files_modified: 3
---

# Phase 03 Plan 02: Feature Refactor & Implementation Summary

**One-liner:** Self-contained IntegrationsList with async fetch lifecycle, loading/empty states, needs-attention banner, and IntegrationCard showing version numbers via colored-initials service icons.

## Tasks Completed

| Task | Name | Commit | Files |
|------|------|--------|-------|
| 1 | IntegrationCard with version display | cddb8d8 | src/features/integrations/IntegrationCard.tsx |
| 2 | IntegrationsList async fetch lifecycle | 0868fbd | src/features/integrations/IntegrationsList.tsx |
| 3 | App.tsx cleanup — remove prop injection | c128537 | src/App.tsx |

## What Was Built

### src/features/integrations/IntegrationCard.tsx
- Props: `{ integration: Integration; onSelect: (i: Integration) => void }`
- Service icon: colored `div` with 2-letter initials; color derived from name-hash (8-color palette, deterministic)
- Shows: service name, category, StatusPill (compact), relative last-sync time, version badge
- Version badge: mono font + `fontFeatureSettings: '"tnum"'` for numeric alignment
- Hover state: `translateY(-1px)` + `T.shadow.sm` lift, border transitions to `T.borderHover`
- Keyboard accessible: `tabIndex={0}` + Enter/Space handler

### src/features/integrations/IntegrationsList.tsx
- Self-contained: `useState<Integration[]>([])` + `useState(true)` for loading
- `useEffect` calls `getIntegrations()` on mount (D-01)
- Refresh button: re-triggers fetch, disabled + dimmed while loading (D-02)
- MiniSpinner shown centered with label during loading phase
- EmptyState rendered when `!loading && integrations.length === 0` with "Refresh" action (D-04)
- Needs Attention banner: counts `conflict` + `error` integrations (D-05), shows conflict/error breakdown
- CSS grid: `repeat(auto-fill, minmax(260px, 1fr))` with 16px gap

### src/App.tsx
- Removed placeholder spinner; now renders `<IntegrationsList onSelect={handleSelect} />`
- `selectedIntegration` state drives a slide-in detail panel placeholder
- Detail panel shows integration metadata (category, status, version, records, lastSync)
- "Detail view coming in Phase 4" note in panel body
- Nav bar preserved unchanged (portier logo + Acme Corp badge)

## Deviations from Plan

### Auto-applied: Service icon approach

**Found during:** Task 1
**Issue:** `src/components/IntLogo.tsx` was deleted in the Phase 2 reset. The CONTEXT.md mentioned it as a reusable asset, but the critical context explicitly noted it was removed.
**Fix:** Used colored div with 2-letter initials (hash-based color selection). No external icon library needed. Consistent with the critical context guidance.
**Files modified:** IntegrationCard.tsx
**Rule:** N/A — followed explicit critical context instruction

### Auto-applied: Directory creation

**Found during:** Task 1
**Issue:** `src/features/integrations/` directory did not exist (was emptied in reset). Created it before writing files.
**Fix:** `mkdir -p src/features/integrations`
**Rule:** Rule 3 (blocking issue — directory required for files)

Otherwise — plan executed exactly as written.

## Known Stubs

One intentional stub: the detail panel in App.tsx shows "Detail view coming in Phase 4" with a basic metadata list. This is an explicitly scoped placeholder — Phase 4 plans will wire up the full DetailDrawer. The integrations list view itself (the goal of this plan) is fully functional.

## Threat Surface Scan

No new network endpoints, auth paths, or schema changes introduced. All data flows through the existing `getIntegrations()` mock API. T-03-02 (Information Disclosure via version numbers) accepted per threat register — version numbers are public-facing metadata.

## Self-Check

### Files exist:
- src/features/integrations/IntegrationCard.tsx: FOUND
- src/features/integrations/IntegrationsList.tsx: FOUND
- src/App.tsx: FOUND (modified)

### Commits exist:
- cddb8d8: FOUND
- 0868fbd: FOUND
- c128537: FOUND

### TypeScript: PASS (zero errors — npx tsc --noEmit)

## Self-Check: PASSED
