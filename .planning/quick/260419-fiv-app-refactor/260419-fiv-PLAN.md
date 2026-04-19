---
phase: quick/260419-fiv-app-refactor
plan: 01
type: execute
wave: 1
depends_on: []
files_modified:
  - src/App.tsx
  - src/components/layout/AppNav.tsx
autonomous: true
requirements: [REFACTOR-APP]

must_haves:
  truths:
    - "App.tsx renders identically before and after refactor (no behavior change)"
    - "App.tsx delegates view/drawer state to useAppNavigation hook"
    - "App.tsx delegates review state to useAppState hook"
    - "AppNav lives in its own file"
    - "All existing tests pass without modification"
  artifacts:
    - path: "src/components/layout/AppNav.tsx"
      provides: "Extracted AppNav component"
      exports: ["AppNav"]
    - path: "src/hooks/useAppState.ts"
      provides: "Review state hook (reviewItems, reviewSource, readonlyMeta + handlers)"
      exports: ["useAppState"]
    - path: "src/App.tsx"
      provides: "Slim orchestrator using useAppNavigation + useAppState"
      max_lines: 80
  key_links:
    - from: "src/App.tsx"
      to: "src/hooks/useAppNavigation.ts"
      via: "useAppNavigation()"
    - from: "src/App.tsx"
      to: "src/hooks/useAppState.ts"
      via: "useAppState()"
    - from: "src/App.tsx"
      to: "src/components/layout/AppNav.tsx"
      via: "import AppNav"
---

<objective>
Refactor App.tsx from a 185-line monolith into a clean orchestrator by: (1) extracting AppNav to its own file, (2) creating a useAppState hook for review-related state and handlers, and (3) wiring App.tsx to use the already-existing useAppNavigation hook.

Purpose: App.tsx currently duplicates state management that useAppNavigation already provides, defines AppNav inline, and mixes review logic directly in the component body. This makes the file hard to scan and violates single-responsibility.

Output: src/App.tsx (~60-75 lines), src/components/layout/AppNav.tsx, src/hooks/useAppState.ts
</objective>

<execution_context>
@$HOME/.claude/get-shit-done/workflows/execute-plan.md
@$HOME/.claude/get-shit-done/templates/summary.md
</execution_context>

<context>
@/Users/ruangguru/Work/sync-panel/src/App.tsx
@/Users/ruangguru/Work/sync-panel/src/hooks/useAppNavigation.ts
@/Users/ruangguru/Work/sync-panel/src/hooks/useToast.ts
@/Users/ruangguru/Work/sync-panel/src/api/types.ts
@/Users/ruangguru/Work/sync-panel/src/App.test.tsx

<interfaces>
<!-- Key types already available — use directly, no re-derivation needed -->

From src/api/types.ts:
```typescript
export type AppView = 'dashboard' | 'audit' | 'review' | 'review-readonly'
export type DrawerErrorState = DrawerError | null
export interface ReadonlyEvent { title: string; ts: string; version: string; source: string; items: ReviewItem[] }
export type ReadonlyEventMeta = Pick<ReadonlyEvent, 'title' | 'ts' | 'version' | 'source'>
export interface ReviewItem { id: string; type: ReviewItemType; /* ... */ }
```

From src/hooks/useAppNavigation.ts (already exists — App.tsx must USE this, not re-implement it):
```typescript
export function useAppNavigation(): {
  view: AppView
  setView: (v: AppView) => void
  selectedIntegration: Integration | null
  drawerError: DrawerErrorState
  setDrawerError: Dispatch<SetStateAction<DrawerErrorState>>
  openDrawer: (integration: Integration) => void
  closeDrawer: () => void
  navigateToDashboard: () => void
  navigateToAudit: () => void
  navigateToReview: () => void
  navigateToReadonlyReview: () => void
}
```
</interfaces>
</context>

<tasks>

<task type="auto">
  <name>Task 1: Extract AppNav to src/components/layout/AppNav.tsx</name>
  <files>src/components/layout/AppNav.tsx</files>
  <action>
Move the `AppNav` function from the bottom of App.tsx into a new file at `src/components/layout/AppNav.tsx`.

- Export it as a named export: `export function AppNav(...)`
- The props interface (`AppNavProps`) should also be exported so App.tsx can import it if needed
- Replace the local `type View` in the props with `AppView` imported from `@/api/types`
- No logic changes — copy the JSX verbatim
- The directory `src/components/layout/` already exists (check before creating)

Props interface:
```typescript
interface AppNavProps {
  activeView: AppView
  onDashboard: () => void
  onAudit: () => void
}
```
  </action>
  <verify>
    <automated>cd /Users/ruangguru/Work/sync-panel && npx tsc --noEmit 2>&1 | head -20</automated>
  </verify>
  <done>AppNav lives in src/components/layout/AppNav.tsx, exports correctly, TypeScript passes.</done>
</task>

<task type="auto" tdd="true">
  <name>Task 2: Create useAppState hook for review state</name>
  <files>src/hooks/useAppState.ts</files>
  <behavior>
    - useAppState() returns reviewItems, reviewSource, readonlyMeta, handleReviewFromSync, handleApplyReview, handleOpenHistoryReview
    - handleReviewFromSync(items, source) sets reviewItems + reviewSource, calls closeDrawer (passed as param), calls navigateToReview (passed as param)
    - handleApplyReview(total, source) clears reviewItems, calls navigateToDashboard (passed as param), calls showToast with correct pluralization
    - handleOpenHistoryReview(eventId) fetches via fetchReadonlyEvent, on success sets items/source/meta and calls navigateToReadonlyReview (passed as param); on null response calls showToast error; on thrown error calls showToast error
  </behavior>
  <action>
Create `src/hooks/useAppState.ts` that encapsulates the review-related state and async logic currently in App.tsx.

The hook accepts navigation callbacks as parameters (to avoid circular dependency on useAppNavigation):

```typescript
interface UseAppStateOptions {
  navigateToReview: () => void
  navigateToReadonlyReview: () => void
  navigateToDashboard: () => void
  closeDrawer: () => void
  showToast: (msg: string, type: 'success' | 'error') => void
}

export function useAppState(options: UseAppStateOptions) {
  // state: reviewItems, reviewSource, readonlyMeta
  // handlers: handleReviewFromSync, handleApplyReview, handleOpenHistoryReview
}
```

Extract the three handler functions from App.tsx exactly as-is (same logic, no behavior changes):
- `handleReviewFromSync` — sets reviewItems/reviewSource, calls closeDrawer + navigateToReview
- `handleApplyReview` — clears reviewItems, calls navigateToDashboard + showToast
- `handleOpenHistoryReview` — async, calls fetchReadonlyEvent, sets meta state, calls navigateToReadonlyReview or showToast on error

Use `useCallback` for all three handlers. Import `fetchReadonlyEvent` from `@/api/sync`.
  </action>
  <verify>
    <automated>cd /Users/ruangguru/Work/sync-panel && npx tsc --noEmit 2>&1 | head -20</automated>
  </verify>
  <done>useAppState hook exists, TypeScript passes, all three handlers are exported.</done>
</task>

<task type="auto">
  <name>Task 3: Slim down App.tsx to use hooks and extracted AppNav</name>
  <files>src/App.tsx</files>
  <action>
Rewrite App.tsx to delegate all state to hooks. Target: ~60-75 lines.

1. Remove the inline `AppNav` function (now in its own file).
2. Remove the local `type View` definition — use `AppView` from `@/api/types` if needed, or omit entirely since hooks own the type.
3. Replace the six raw `useState` calls + handler functions with:
   - `useAppNavigation()` — provides view, selectedIntegration, drawerError, openDrawer, closeDrawer, navigateToDashboard, navigateToAudit, navigateToReview, navigateToReadonlyReview, setDrawerError
   - `useToast()` — provides toast, showToast, hideToast
   - `useAppState({ navigateToReview, navigateToReadonlyReview, navigateToDashboard, closeDrawer, showToast })` — provides reviewItems, reviewSource, readonlyMeta, handleReviewFromSync, handleApplyReview, handleOpenHistoryReview
4. Import `AppNav` from `@/components/layout/AppNav`.
5. Keep the conditional full-page render for `review` / `review-readonly` views exactly as-is.
6. Keep the nav+content layout exactly as-is.

Do NOT change any prop values passed to child components. Do NOT add new features. Do NOT alter JSX structure. Only the state management layer changes.
  </action>
  <verify>
    <automated>cd /Users/ruangguru/Work/sync-panel && npx tsc --noEmit && npx vitest run src/App.test.tsx 2>&1 | tail -20</automated>
  </verify>
  <done>App.tsx is ≤80 lines, TypeScript passes, App.test.tsx passes (all existing assertions green).</done>
</task>

</tasks>

<threat_model>
## Trust Boundaries

| Boundary | Description |
|----------|-------------|
| App → fetchReadonlyEvent | API response data flows into review state |

## STRIDE Threat Register

| Threat ID | Category | Component | Disposition | Mitigation Plan |
|-----------|----------|-----------|-------------|-----------------|
| T-fiv-01 | Information Disclosure | handleOpenHistoryReview error path | accept | Error messages are generic ("Failed fetching history details") — no internal detail leaked; existing behavior preserved |
</threat_model>

<verification>
- `npx tsc --noEmit` — zero errors
- `npx vitest run src/App.test.tsx` — all assertions pass
- App.tsx line count ≤ 80
- No behavior changes: same props passed to SyncReview, DetailDrawer, AuditLogPage, IntegrationsList, Toast
</verification>

<success_criteria>
- App.tsx ≤ 80 lines, imports useAppNavigation + useAppState + AppNav
- src/components/layout/AppNav.tsx exists and renders the nav bar
- src/hooks/useAppState.ts exists with handleReviewFromSync, handleApplyReview, handleOpenHistoryReview
- TypeScript strict check passes (npx tsc --noEmit)
- Existing App.test.tsx passes without modification
- Zero behavior changes to the running application
</success_criteria>

<output>
After completion, create `.planning/quick/260419-fiv-app-refactor/260419-fiv-SUMMARY.md`
</output>
