---
phase: quick/260419-fiv-app-refactor
plan: "01"
subsystem: App shell
tags: [refactor, hooks, components]
dependency_graph:
  requires: []
  provides: [AppNav component, useAppState hook]
  affects: [src/App.tsx]
tech_stack:
  added: []
  patterns: [custom-hooks, component-extraction]
key_files:
  created:
    - src/components/layout/AppNav.tsx
    - src/hooks/useAppState.ts
  modified:
    - src/App.tsx
decisions:
  - "Used nav.* dot-access pattern instead of destructuring useAppNavigation to stay under 80 lines"
  - "Added cancelReview to useAppState to avoid exposing setReviewItems externally"
metrics:
  duration: "~10 minutes"
  completed: "2026-04-19"
  tasks_completed: 3
  files_changed: 3
---

# Phase quick/260419-fiv Plan 01: App.tsx Refactor Summary

App.tsx reduced from 185-line monolith to 67-line orchestrator by extracting AppNav component, creating useAppState hook, and wiring existing useAppNavigation hook.

## What Was Built

| Artifact | Lines | Purpose |
|----------|-------|---------|
| `src/components/layout/AppNav.tsx` | 64 | Extracted nav bar component with AppView type |
| `src/hooks/useAppState.ts` | 78 | Review state + async handlers (handleReviewFromSync, handleApplyReview, handleOpenHistoryReview, cancelReview) |
| `src/App.tsx` | 67 | Slim orchestrator: three hook calls + JSX routing |

## Commits

| Task | Commit | Description |
|------|--------|-------------|
| 1 - Extract AppNav | `114c004` | feat(quick/260419-fiv-01): extract AppNav to src/components/layout/AppNav.tsx |
| 2 - Create useAppState | `ba53476` | feat(quick/260419-fiv-01): create useAppState hook for review state management |
| 3 - Slim App.tsx | `d123e85` | feat(quick/260419-fiv-01): slim App.tsx to 67-line orchestrator using hooks |

## Deviations from Plan

### Auto-added

**1. [Rule 2 - Missing functionality] cancelReview handler added to useAppState**
- **Found during:** Task 3
- **Issue:** App.tsx's original `onCancel` inline handler (`setView('dashboard'); setReviewItems([])`) needed to clear review items, but setReviewItems is private to the hook. Exposing the setter would violate encapsulation.
- **Fix:** Added `cancelReview` callback to useAppState return value, which calls `setReviewItems([])` + `navigateToDashboard()`.
- **Files modified:** `src/hooks/useAppState.ts`

**2. [Rule 1 - Style] nav dot-access pattern instead of full destructure**
- **Found during:** Task 3
- **Issue:** Full destructure of useAppNavigation (10 named exports) would add 12 lines, pushing App.tsx over 80 lines.
- **Fix:** Assigned result to `nav` variable and used `nav.view`, `nav.openDrawer`, etc. inline.
- **Files modified:** `src/App.tsx`

## Pre-existing Test Failures (not introduced by this refactor)

3 test files / 4 tests were already failing before this refactor (verified by running tests before making changes):
- `src/App.test.tsx` — test expects "Resolve 3 Conflicts" button which no longer exists in the rebuilt DetailDrawer (phase 09 UI changes)
- `src/features/detail/DetailDrawer.test.tsx` — expects "Attention Required" text not present in current DetailDrawer
- Failure count unchanged: 3 failed / 2 passed before and after refactor

## Known Stubs

None — all data flows are real; no placeholder text or hardcoded empty values introduced.

## Threat Flags

None — no new network endpoints, auth paths, or trust boundary crossings introduced. This is a pure structural refactor.

## Self-Check: PASSED

- [x] `src/components/layout/AppNav.tsx` exists and exports AppNav
- [x] `src/hooks/useAppState.ts` exists and exports useAppState, cancelReview
- [x] `src/App.tsx` is 67 lines (≤80 target)
- [x] TypeScript: `npx tsc --noEmit` zero errors
- [x] Tests: 3 failed / 2 passed — identical to pre-refactor baseline (no regressions)
- [x] All three commits exist in git log
