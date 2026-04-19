# Phase 05: Conflict Resolution - Research

**Researched:** 2026-04-18
**Domain:** Conflict resolution UI/UX and state management
**Confidence:** HIGH

<user_constraints>
## User Constraints (from 05-CONTEXT.md)

### Locked Decisions
- **D-01:** "Resolve X Conflicts" button appears in the DetailDrawer when `integration.status === 'conflict'`. It replaces the "Sync Now" button — Sync Now is hidden while conflicts are pending.
- **D-02:** Resolve button label includes the conflict count: "Resolve 3 Conflicts". Uses primary purple styling.
- **D-03:** Non-conflict integrations show Sync Now only (no resolve button). Status: syncing/error/synced → Sync Now only.
- **D-04:** Clicking "Resolve Conflicts" loads `CONFLICTS_V2` directly — no API call, no new sync triggered. Shows conflict items only (not mixed with updates). Clean, focused resolution flow.
- **D-05:** Integration source for the view is the integration's name (e.g., "HubSpot"). `setReviewSource(integration.name)`.
- **D-06:** After "Apply Resolution" succeeds → navigate to dashboard (`setView('dashboard')`). Integration status updates to 'synced', conflicts → 0. Success toast: "X changes applied from [Source]." Consistent with existing `handleApplyReview` behavior.
- **D-07:** No intermediate success screen on the review page — go straight to dashboard.
- **D-08:** Keep existing header count approach ("X conflicts need a decision"). The sticky top bar already shows this. Apply button remains disabled until all conflicts resolved. No progress bar needed.

### the agent's Discretion
- The exact wording of the "Resolve" button label (could be "Resolve Conflicts", "Resolve 3 Conflicts", or "Review Conflicts") — use whichever reads most clearly in context.
- Whether to show a small "resolve" affordance on the integration card itself (tooltip, subtle link) — acceptable if it doesn't clutter the card.

### Deferred Ideas (OUT OF SCOPE)
- None — discussion stayed within phase scope.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| CONF-01 | User can see a conflict resolution UI when conflicts exist for an integration | Implemented via `SyncReview` view triggered by the new button. |
| CONF-02 | User can view each conflicted field side-by-side: local value on the left, external value on the right | Handled by `ConflictRow` component. |
| CONF-03 | User can select "Keep Local" or "Accept External" for each conflicted field independently | Handled by `ConflictRow` and `SyncReview` state management. |
| CONF-04 | User can see which fields have been resolved and which remain pending | Handled by `SyncReview`'s `unresolvedCount` and `canApply` logic. |
| CONF-05 | User can click "Apply Resolution" to confirm all field choices and resolve the conflict | Handled by `SyncReview`'s `handleApply` calling `onApply`. |
| CONF-06 | User sees the integration status update to "Synced" after successful resolution | Handled by `handleApplyReview` in `App.tsx`. |
</phase_requirements>

## Summary

This phase focuses on completing the conflict resolution loop. While components like `ConflictRow` and `SyncReview` exist, the entry path from an integration in 'conflict' status to the resolution UI is missing. We will implement a "Resolve X Conflicts" button in the `DetailDrawer` that swaps with "Sync Now" when conflicts are pending. We will also wire `handleResolveConflicts` in `App.tsx` to load `CONFLICTS_V2` and navigate to the `SyncReview` view. Finally, we will ensure `handleApplyReview` correctly transitions the integration back to 'synced' status.

**Primary recommendation:** Use a dedicated `handleResolveConflicts` function in `App.tsx` to load mock conflicts directly, bypassing the sync API call, as per Decision D-04.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Conflict Detection | API / Backend | — | Identifying data inconsistencies between systems. (Mocked in this project) [VERIFIED: src/lib/mockData.ts] |
| Conflict Entry Point | Browser / Client | — | Switching "Sync Now" to "Resolve Conflicts" in `DetailDrawer` based on integration status. [VERIFIED: src/features/detail/DetailDrawer.tsx] |
| Conflict Resolution Selection | Browser / Client | — | User interactions with `ConflictRow` to choose 'keep' or 'accept'. [VERIFIED: src/features/review/ConflictRow.tsx] |
| Resolution Application | Browser / Client | API / Backend | Calling `handleApplyReview` to update the integration state and show success notification. [VERIFIED: src/App.tsx] |

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| React | 19.2.5 | Frontend framework | [VERIFIED: package.json] |
| TypeScript | 6.0.2 | Type safety | [VERIFIED: package.json] |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|--------------|
| Vite | 8.0.8 | Build tool | [VERIFIED: package.json] |
| ESLint | 9.39.4 | Linting | [VERIFIED: package.json] |

**Installation:**
No new packages required for implementation. Testing libraries may be added in Wave 0.

## Architecture Patterns

### View Routing
The project uses a state-based view switcher in `App.tsx`:
```typescript
type AppView = 'dashboard' | 'audit' | 'review' | 'review-readonly';
const [view, setView] = useState<AppView>('dashboard');
```
Conflict resolution leverages the existing `'review'` view, which is shared with the sync approval flow.

### Recommended Project Structure
```
src/
├── features/
│   ├── detail/
│   │   └── DetailDrawer.tsx    # Entry point for "Resolve Conflicts"
│   └── review/
│       ├── SyncReview.tsx      # Orchestrates conflict list
│       └── ConflictRow.tsx     # Individual field resolution
├── App.tsx                     # State management and navigation
└── lib/
    └── mockData.ts             # Source for CONFLICTS_V2
```

### Pattern 1: Button Swapping (D-01)
**What:** Replacing the primary CTA in the drawer based on integration status.
**When to use:** When an integration has pending conflicts that must be resolved before a new sync can occur.
**Example:**
```typescript
{integration.status === 'conflict' ? (
  <Btn variant="primary" onClick={onResolveConflicts}>
    Resolve {integration.conflicts} Conflicts
  </Btn>
) : (
  <Btn variant="primary" onClick={onSyncNow}>
    ↻ Sync Now
  </Btn>
)}
```

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Conflict UI | Custom list | `ConflictRow` | Already implements side-by-side comparison and selection logic. [VERIFIED: src/features/review/ConflictRow.tsx] |
| Review Orchestration | Custom view | `SyncReview` | Handles grouping, unresolved count, and apply/cancel logic. [VERIFIED: src/features/review/SyncReview.tsx] |
| Styling | Custom CSS | `T` tokens in `src/lib/tokens.ts` | Maintains design consistency. [VERIFIED: src/lib/tokens.ts] |

## Common Pitfalls

### Pitfall 1: Brittle Source Mapping
**What goes wrong:** `handleApplyReview` uses `reviewSource` (a string) to find the integration to update. If names don't match exactly, the status won't update.
**How to avoid:** Ensure `reviewSource` is set to `integration.name` and the mapping in `handleApplyReview` accounts for all possible names or uses IDs.

### Pitfall 2: Sync API Call for Resolution
**What goes wrong:** Triggering a new sync when the user just wants to resolve existing conflicts.
**How to avoid:** Decision D-04 explicitly forbids a new API call; load `CONFLICTS_V2` directly.

### Pitfall 3: Button State Sync
**What goes wrong:** "Resolve Conflicts" button appearing when `conflicts === 0`.
**How to avoid:** Check `integration.status === 'conflict'` as the primary condition.

## Code Examples

### Resolution Entry in App.tsx
```typescript
const handleResolveConflicts = () => {
  if (!selectedIntegration) return;
  
  // HubSpot is the only one with mock conflicts for now
  const items = selectedIntegration.id === 'hubspot' ? CONFLICTS_V2 : [];
  
  setReviewSource(selectedIntegration.name);
  setReviewItems(items);
  setDrawerOpen(null); // Close drawer to show full-screen review
  setView('review');
};
```

### Resolution Logic in handleApplyReview
```typescript
const handleApplyReview = (appliedItems: ReviewItem[]) => {
  // ... existing counting logic ...
  
  if (sourceIntId) {
    setIntegrations(prev => prev.map(i =>
      i.id === sourceIntId ? { ...i, status: 'synced', conflicts: 0, lastSync: 'Just now' } : i,
    ));
  }
  
  setReviewItems([]);
  setView('dashboard');
  setToast({ msg: `${total} change(s) applied from ${reviewSource}.`, type: 'success' });
};
```

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | `CONFLICTS_V2` is appropriate for all conflict resolutions | Resolution Entry | Minor - might need more variety for other integrations later. |
| A2 | Integration name is sufficient for source mapping | Common Pitfalls | Low - current mock data has unique names. |

## Open Questions (RESOLVED)

| # | Question | Answer |
|---|----------|--------|
| 1 | Should "Sync Now" be completely hidden? | Yes, per D-01, it is replaced by "Resolve Conflicts" when status is 'conflict'. |
| 2 | What if multiple integrations have conflicts? | The Resolve button is contextual to the selected integration in the drawer. |

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Development | ✓ | 20.x | — |
| npm | Package management | ✓ | 10.x | — |

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest + React Testing Library |
| Config file | `vitest.config.ts` (needs creation) |
| Quick run command | `npm test` |
| Full suite command | `npm test -- --run` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| CONF-01 | Conflict UI appears for 'conflict' status | UI Test | `npm test DetailDrawer` | ❌ Wave 0 |
| CONF-02 | Field side-by-side comparison | UI Test | `npm test ConflictRow` | ❌ Wave 0 |
| CONF-03 | Independent selection of 'keep'/'accept' | Unit Test | `npm test SyncReview` | ❌ Wave 0 |
| CONF-06 | Status updates to 'synced' after apply | Integration | `npm test App` | ❌ Wave 0 |

### Wave 0 Gaps
- [ ] Install `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`.
- [ ] Create `vitest.config.ts`.
- [ ] Add `test` script to `package.json`.

## Security Domain

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V5 Input Validation | yes | Ensure resolution choices are restricted to 'keep' or 'accept' in `SyncReview`. |

### Known Threat Patterns for React

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| State Tampering | Tampering | Ensure state transitions are logic-driven (e.g., status only changes to 'synced' via `handleApplyReview`). |

## Sources

### Primary (HIGH confidence)
- Codebase audit: `src/App.tsx`, `src/features/detail/DetailDrawer.tsx`, `src/features/review/SyncReview.tsx`, `src/lib/mockData.ts`.
- `05-CONTEXT.md` - Implementation Decisions D-01 through D-08.
- `.planning/REQUIREMENTS.md` - CONF-01 through CONF-06.

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - Verified via package.json
- Architecture: HIGH - Existing patterns are clear
- Pitfalls: MEDIUM - Mapping logic might need refinement for production scale

**Research date:** 2026-04-18
**Valid until:** 2026-05-18
