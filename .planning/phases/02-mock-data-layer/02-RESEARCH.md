# Phase 02: Mock Data Layer - Research

**Researched:** 2026-04-18
**Domain:** Mock API & Data Typing
**Confidence:** HIGH

## Summary

This phase establishes the foundational data layer for the Sync Panel. It involves centralizing all API contract types, ensuring zero `any` usage, and providing async mock functions that simulate network latency. By isolating components from raw mock fixtures, we ensure a clean separation of concerns and a straightforward path to future backend integration.

**Primary recommendation:** Centralize all domain entities in `src/api/types.ts` and wrap all mock fixtures in `src/lib/mockData.ts` with async accessor functions in `src/api/sync.ts` using a standardized `setTimeout` latency (500-800ms).

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Data Modeling | API (Types) | — | Defines the contract between components and data sources. |
| Data Persistence | Mock Fixtures | — | Hardcoded deterministic data for UI development. |
| Data Access | Mock API | — | Simulates async network behavior (latency, errors). |
| Data Transformation | Mock API | Components | `buildReviewItems` handles API -> UI model mapping. |

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **D-01:** Centralize all API contract types (e.g., `IntegrationStatus`, `Integration`, `HistoryEvent`, `ReviewItem`, `AuditEvent`) to `src/api/types.ts`.
- **D-02:** Keep hardcoded mock fixtures in `src/lib/mockData.ts`. These fixtures MUST import their types from `src/api/types.ts`.
- **D-03:** All mock API functions in `src/api/` (e.g., `getIntegrations()`, `getHistory()`, `fetchSync()`) MUST return a `Promise` and use a `setTimeout` (approx 500-800ms) to simulate realistic network latency.
- **D-04:** Stick to hardcoded fixtures for simplicity and determinism. Avoid dynamic generators.
- **D-05:** Components MUST NOT import `INTEGRATIONS_V2` or other fixtures directly. Instead, they MUST use async functions in `src/api/`.

### the agent's Discretion
- Implementation details of `setTimeout` wrapping (e.g., utility vs inline).
- Exact function names for mock API accessors.

### Deferred Ideas (OUT OF SCOPE)
- **Faker Generation:** Postponed until bulk data testing is explicitly requested.
- **MSW Implementation:** Replaced by direct mock async functions.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| DATA-01 | Define all required entity types in `src/api/types.ts`. | Identified 12 core types from code audit. |
| DATA-02 | Refactor `src/lib/mockData.ts` to use centralized types. | Verified existing fixtures compatibility. |
| DATA-03 | Implement async `getIntegrations`, `getHistory`, etc. | Designed async wrappers with latency simulation. |
| DATA-04 | Ensure zero `any` types across the data layer. | Planned comprehensive interface coverage. |
| DATA-05 | Align mock API with existing `fetchSync` simulation modes. | Verified `SimulateMode` and `SyncResult` structure. |
</phase_requirements>

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| TypeScript | 5.x | Static typing | Essential for zero `any` and type safety. |
| ES6 Promises | Native | Async orchestration | Standard for modern JavaScript/React APIs. |

## Architecture Patterns

### Recommended Project Structure
```
src/
├── api/
│   ├── types.ts      # Centralized domain entities (Contracts)
│   └── sync.ts       # Async Mock API functions (Accessors)
└── lib/
    └── mockData.ts   # Raw fixtures (Static data)
```

### Pattern 1: Latency Wrapper
**What:** A utility or pattern to wrap static data in a delayed Promise.
**When to use:** All mock API functions.
**Example:**
```typescript
async function mockFetch<T>(data: T, min = 500, max = 800): Promise<T> {
  const delay = Math.floor(Math.random() * (max - min + 1) + min);
  return new Promise(resolve => setTimeout(() => resolve(data), delay));
}
```

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Latency Simulation | Complex timing logic | `setTimeout` with `Promise` | Simple, reliable for UI testing. |
| Data Mocking | Dynamic generators | Static fixtures | Deterministic, easy to verify against designs. |

## Common Pitfalls

### Pitfall 1: Type Circularity
**What goes wrong:** `mockData.ts` and `sync.ts` importing from each other.
**Why it happens:** Trying to define types in one and data in the other while referencing both.
**How to avoid:** Move all types to a standalone `src/api/types.ts` that has no dependencies on data files. [VERIFIED: common architectural pattern]

### Pitfall 2: `any` via `JSON.parse`
**What goes wrong:** Using `fetchSync` (which calls `res.json()`) returns `any`.
**Why it happens:** Native `fetch` results are untyped by default.
**How to avoid:** Explicitly cast or use a generic wrapper: `const json = await res.json() as SyncApiData`.

## Code Examples

### Standardized `src/api/types.ts` Structure
```typescript
// [VERIFIED: src/lib/mockData.ts & src/api/sync.ts]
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

export interface SyncError {
  code: number | 'NET';
  msg: string;
}
// ... (rest of the entities)
```

### Mock API Function with Latency
```typescript
// src/api/sync.ts
import { INTEGRATIONS_V2 } from '../lib/mockData';
import type { Integration } from './types';

export async function getIntegrations(): Promise<Integration[]> {
  await new Promise(r => setTimeout(r, 600)); // Standard simulation
  return INTEGRATIONS_V2;
}
```

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | `setTimeout` is sufficient for simulating the Portier API. | Summary | Components might behave differently with real network overhead (TCP handshakes, etc.). |
| A2 | 500-800ms is the "Goldilocks" zone for loading states. | Summary | Some UI transitions might be too fast or too slow to feel "correct". |

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Build/Dev | ✓ | v20.x | — |
| TypeScript | Type safety | ✓ | v5.x | — |

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest (assumed based on Vite project) |
| Config file | `vite.config.ts` |
| Quick run command | `npm test` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| DATA-01 | `src/api/types.ts` contains all required interfaces. | Static | `npx tsc --noEmit` | ❌ Wave 0 |
| DATA-03 | Mock functions return Promises with latency. | Unit | `vitest src/api/sync.test.ts` | ❌ Wave 0 |

## Sources

### Primary (HIGH confidence)
- `src/lib/mockData.ts` - Entity structures and fixtures checked.
- `src/api/sync.ts` - Existing `fetchSync` implementation checked.
- `02-CONTEXT.md` - Locked decisions verified.

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - TypeScript/Promises are industry standard.
- Architecture: HIGH - Decoupled types and async accessors follow best practices.
- Pitfalls: MEDIUM - Circular dependencies are a common risk but easy to manage.

**Research date:** 2026-04-18
**Valid until:** 2026-05-18
