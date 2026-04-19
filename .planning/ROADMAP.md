# Roadmap: Sync Panel

**10 phases** | **37 requirements** | Generated: 2026-04-18

## Phases

- [x] **Phase 1: Project Setup** — Scaffold, design system, tooling
- [x] **Phase 2: Mock Data Layer** — Async mock API, centralized types, async orchestration
- [x] **Phase 3: Integrations List** — List view, status badges, navigation, empty states
- [x] **Phase 4: Sync Detail + API Integration** — Detail view, real Sync Now API, DemoModePills, change preview, approve/reject, error handling
- [x] **Phase 5: Conflict Resolution** — Conflict UI, side-by-side field comparison, per-field choices, apply resolution
- [x] **Phase 6: Sync History** — AuditLog timeline with filtering and expandable events
- [x] **Phase 7: Docker + Polish** — Dockerfile, docker-compose, nginx, README
- [x] **Phase 8: Two-Pass Refactor** — Engineering architecture refactor + full UI/UX design system audit
- [ ] **Phase 9: Claude Design UI** — Translate Claude Design v2 handoff into Tailwind + Shadcn architecture
- [ ] **Phase 10: Tailwind Migration** — Migrate all inline `style={{}}` to Tailwind classes; establish coding standard

## Phase Overview

| # | Phase | Goal | Requirements | UI? |
|---|-------|------|--------------|-----|
| 1 | Project Setup | Development environment is fully configured and ready to build features | SETUP-01 through SETUP-07 | no |
| 2 | Mock Data Layer | All non-real data is available via async mock API functions with typed contracts | MOCK-01 through MOCK-04 | no |
| 3 | Integrations List | Operator can browse all integrations and navigate to any detail view | INTG-01 through INTG-05, ERR-06 | yes |
| 4 | Sync Detail + API Integration | Operator can trigger a sync, review incoming changes, approve or reject, with full error feedback | SYNC-01 through SYNC-05, ERR-01 through ERR-05 | yes |
| 5 | Conflict Resolution | Operator can resolve every field conflict and see the integration return to Synced state | CONF-01 through CONF-06 | yes |
| 6 | Sync History | Operator can trace every past sync event with field-level before/after inspection | HIST-01 through HIST-04 | yes |
| 7 | Docker + Polish | App builds, ships, and runs in a single command from a clean machine | DEPL-01 through DEPL-03 | no |
| 9 | Claude Design UI | Visual layer ported to Claude DS2 palette with full-page SyncReview and AuditLog | — | yes |
| 10 | Tailwind Migration | Zero inline styles; Tailwind-first coding standard enforced | — | yes |

## Phase Details

### Phase 1: Project Setup
**Goal:** Development environment is fully configured and ready to build features — TypeScript strict, Tailwind tokens, Shadcn UI, sohne-var font, ESLint clean, path aliases, and feature folder structure all in place.
**Depends on:** Nothing (first phase)
**Requirements:** SETUP-01, SETUP-02, SETUP-03, SETUP-04, SETUP-05, SETUP-06, SETUP-07
**Success Criteria** (what must be TRUE):
  1. `tsc --noEmit` exits with zero errors on the empty scaffold
  2. `eslint . --max-warnings 0` exits clean with zero warnings
  3. A test page renders text in sohne-var (ss01) with `#061b31` navy and `#533afd` purple tokens visible in browser
  4. Shadcn UI Button renders with purple primary color and correct border-radius
  5. Import `@/components/ui/button` resolves without error — path alias confirmed working
**Plans:**
- [x] 01-01-PLAN.md — Foundation & Tooling (strict TS, path aliases, ESLint)
- [x] 01-02-PLAN.md — Design System & Styling (Tailwind tokens, Inter font, ss01)
- [x] 01-03-PLAN.md — UI Components & Refactor (Shadcn UI, feature structure, type fixes)
**UI hint**: no

### Phase 2: Mock Data Layer
**Goal:** All non-real data is available via async mock API functions, typed with zero `any`, covering integrations in all four states, sync history events, and conflict scenarios.
**Depends on:** Phase 1
**Requirements:** MOCK-01, MOCK-02, MOCK-03, MOCK-04
**Success Criteria** (what must be TRUE):
  1. All API contract types are centralized in `src/api/types.ts`
  2. `getIntegrations()` returns 4-6 typed integrations covering all four statuses (Synced, Syncing, Conflict, Error) with 500-800ms latency
  3. `getHistory()` returns past sync events with typed metadata and simulated latency
  4. `getAuditLog()` returns typed audit events with simulated latency
  5. All response shapes pass TypeScript strict type checks — zero `any` across the data layer
**Plans:**
- [x] 02-01-PLAN.md — Centralized Types and Mock API
- [x] 02-02-PLAN.md — Component Refactor and Validation
**UI hint**: no

### Phase 3: Integrations List
**Goal:** Operator can browse all integrations and navigate to any detail view, with support for async loading, refreshing, and empty states.
**Depends on:** Phase 2
**Requirements:** INTG-01, INTG-02, INTG-03, INTG-04, INTG-05, ERR-06
**Success Criteria** (what must be TRUE):
  1. `getIntegrations()` provides async data to the list view.
  2. `IntegrationCard` displays version numbers (INTG-03).
  3. `IntegrationsList` shows a loading spinner during fetch (ERR-01).
  4. `IntegrationsList` shows an empty state when no integrations exist (ERR-06).
  5. A manual refresh button re-fetches data from the mock API (D-02).
**Plans:**
- [x] 03-01-PLAN.md — Foundation & Mock API
- [x] 03-02-PLAN.md — Feature Refactor & Implementation
- [x] 03-03-PLAN.md — Validation
**UI hint**: yes

### Phase 4: Sync Detail + API Integration
**Goal:** Operator can trigger a sync, review incoming changes, approve or reject, with full error feedback.
**Depends on:** Phase 3
**Requirements:** SYNC-01 through SYNC-05, ERR-01 through ERR-05
**Success Criteria** (what must be TRUE):
  1. Operator can trigger a sync from the detail view and see clear loading feedback via React Query hooks.
  2. Review view displays a high-fidelity preview of incoming changes grouped by entity with Inter (ss01) typography.
  3. Operator can approve or reject each change before applying.
  4. Automated tests (Vitest + Playwright) verify the sync flow and individual components.
  5. Error states (4xx, 500, 502) are handled with clear, actionable feedback.
**Plans:**
- [x] 04-01-PLAN.md — Foundation, API & Testing Setup (React Query, Vitest, DetailDrawer UI-SPEC)
- [x] 04-02-PLAN.md — High-Fidelity Review Experience (Multi-layer shadows, Inter/ss01, TDD)
- [x] 04-03-PLAN.md — Integration, E2E & Error UI (Playwright, Retry Flow, UI-SPEC Polish)
**UI hint**: yes

### Phase 5: Conflict Resolution
**Goal:** Operator can resolve every field conflict and see the integration return to Synced state.
**Depends on:** Phase 4
**Requirements:** CONF-01, CONF-02, CONF-03, CONF-04, CONF-05, CONF-06
**Success Criteria** (what must be TRUE):
  1. Testing environment (Vitest + RTL) is configured and running.
  2. DetailDrawer shows "Resolve N Conflicts" primary button when integration.status === 'conflict' and no drawerError.
  3. Clicking Resolve loads CONFLICTS_V2 into SyncReview with integration.name as source — no new sync triggered.
  4. Operator can choose Keep Local or Accept External per field; unresolved count visible in sticky bar.
  5. After Apply: dashboard renders, integration status is Synced, conflicts are 0, success toast appears.
**Plans:**
- [x] 05-01-PLAN.md — Test Setup & Drawer Entry Point (Vitest config, DetailDrawer TDD)
- [x] 05-02-PLAN.md — Resolution Logic & Flow Integration (App logic, Integration tests)
**UI hint**: yes

### Phase 6: Sync History
**Goal:** Operator can trace every past sync event with field-level before/after inspection.
**Depends on:** Phase 5
**Requirements:** HIST-01 through HIST-04
**Success Criteria** (what must be TRUE):
  1. Audit log data is fetched via React Query hooks with 500-800ms simulated latency.
  2. Clicking "View full history →" in the DetailDrawer navigates to the pre-filtered Audit Log.
  3. Audit Log timeline uses custom SVG icons and sohne-var (ss01) typography for a premium look.
  4. Operator can expand an event to see field names (Stage 1) and click "View changes" for a side-by-side deep dive (Stage 2).
  5. Navigation return paths (Back button) correctly handle whether the user came from the drawer or dashboard.
**Plans:**
- [x] 06-01-PLAN.md — React Query & API Foundation
- [x] 06-02-PLAN.md — Navigation & Contextual Integration
- [x] 06-03-PLAN.md — Premium Audit Log UI
**UI hint**: yes

### Phase 7: Docker + Polish
**Goal:** App builds, ships, and runs in a single command from a clean machine with production-grade polish.
**Depends on:** Phase 6
**Requirements:** DEPL-01, DEPL-02, DEPL-03
**Success Criteria** (what must be TRUE):
  1. Multi-stage Docker image builds successfully and image size is optimized.
  2. `docker compose up` starts the app and makes it available on port 3000.
  3. Nginx is configured for SPA routing and security headers.
  4. Top-level ErrorBoundary catches runtime errors and provides a fallback UI.
  5. README provides a 3-step quickstart and a complete UAT checklist.
**Plans:**
- [ ] 07-01-PLAN.md — Infrastructure & CI (Docker, Nginx, GitHub Actions)
- [ ] 07-02-PLAN.md — Technical & Visual Polish (ErrorBoundary, Branding, UI States)
- [ ] 07-03-PLAN.md — Documentation & UAT (README Overhaul, UAT Checklist)
**UI hint**: no

### Phase 9: Claude Design UI
**Goal:** Translate the Claude Design v2 handoff into the existing Tailwind + Shadcn + React Query architecture.
**Depends on:** Phase 8
**Success Criteria** (what must be TRUE):
  1. Font is Plus Jakarta Sans + JetBrains Mono (Google Fonts); primary color is `#0369a1` (sky blue).
  2. AppNav has Integrations + Audit Log tabs with active state highlighting.
  3. Dashboard renders a card grid with attention banner for conflict/error integrations.
  4. DetailDrawer is 480px, slide-in, with SyncErrorCallout (per error code), stats grid, and activity timeline.
  5. SyncReview is a full scrollable page with sticky top/bottom bars, grouped entity items, and readonly mode.
  6. AuditLog page renders a vertical timeline with filter tabs and "View changes →" buttons.
**Plans:**
- [ ] 09-01-PLAN.md — Design Foundation, Token Update & Dashboard UI
- [ ] 09-02-PLAN.md — DetailDrawer, SyncReview & Mock Data
- [ ] 09-03-PLAN.md — AuditLog Page & Final Polish
**UI hint**: yes

### Phase 10: Tailwind Migration
**Goal:** Eliminate all inline `style={{}}` from UI components and establish Tailwind as the enforced styling standard.
**Depends on:** Phase 9
**Success Criteria** (what must be TRUE):
  1. `grep -rn "style={{" src/ --include="*.tsx" | grep -v "// dynamic:"` returns 0 lines.
  2. All dynamic `style={{}}` usages are documented with a `// dynamic: reason` comment.
  3. `src/lib/utils.ts` exports `cn()` using `clsx` + `tailwind-merge`.
  4. `CODING_STANDARDS.md` exists at the repo root with the Tailwind-first rule, exception table, `cn()` usage guide, and hover state rule.
  5. `npx tsc --noEmit` and `npx eslint src --max-warnings 0` both pass.
  6. `npm run build` completes without errors.
**Plans:**
- [ ] 10-01-PLAN.md — Tailwind Config, cn() utility, Shared Components Migration
- [ ] 10-02-PLAN.md — Feature Components Migration + Coding Standards Document
**UI hint**: yes
