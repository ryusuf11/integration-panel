# Requirements: Sync Panel

**Defined:** 2026-04-18
**Core Value:** An operator can review exactly what changed during a sync, resolve field-level conflicts with confidence, and trust that the audit trail shows what happened and why.

## v1 Requirements

### Setup

- [x] **SETUP-01**: Project scaffolded with Vite + React + TypeScript strict mode, zero type errors on `tsc --noEmit`
- [x] **SETUP-02**: Tailwind CSS configured with Stripe-inspired design tokens (colors, typography, shadows, spacing)
- [x] **SETUP-03**: Shadcn UI installed and theme-customized to match design system (purple primary, navy headings)
- [x] **SETUP-04**: sohne-var font loaded via @font-face with SF Pro Display fallback; ss01 feature enabled globally
- [x] **SETUP-05**: ESLint + Prettier configured, zero warnings on `eslint . --max-warnings 0`
- [x] **SETUP-06**: Path aliases configured (`@/` → `src/`)
- [x] **SETUP-07**: Feature-based folder structure under `src/features/` with `src/api/`, `src/hooks/`, `src/components/`

### Mock Data

- [x] **MOCK-01**: MSW (Mock Service Worker) configured with handlers for all non-real endpoints
- [x] **MOCK-02**: Mock integrations list with 4-6 integrations in varied states (Synced, Syncing, Conflict, Error)
- [x] **MOCK-03**: Mock sync history with 10-20 past sync events across integrations
- [x] **MOCK-04**: Mock conflict scenarios with field-level local vs external value pairs

### Integrations List

- [x] **INTG-01**: User can view a list of all integrations with service name, icon/logo placeholder, and status badge
- [x] **INTG-02**: User can see status badge for each integration: Synced (green), Syncing (purple/animated), Conflict (amber), Error (red)
- [x] **INTG-03**: User can see last sync time and version number for each integration
- [x] **INTG-04**: User can click an integration to navigate to its sync detail view
- [x] **INTG-05**: User can see a summary count of integrations with conflicts or errors in the list header

### Sync Detail

- [x] **SYNC-01**: User can view integration summary (name, status, last sync time, version) at the top of the detail view
- [x] **SYNC-02**: User can click "Sync Now" button which calls `POST /api/v1/data/sync` and shows a loading state
- [x] **SYNC-03**: User can see a preview of incoming changes returned by the Sync Now API (field name, change type, current value, new value)
- [x] **SYNC-04**: User can approve or reject the sync preview before applying changes
- [x] **SYNC-05**: User can navigate back to the integrations list from the detail view

### Conflict Resolution

- [x] **CONF-01**: User can see a conflict resolution UI when conflicts exist for an integration
- [x] **CONF-02**: User can view each conflicted field side-by-side: local value on the left, external value on the right
- [x] **CONF-03**: User can select "Keep Local" or "Accept External" for each conflicted field independently
- [x] **CONF-04**: User can see which fields have been resolved and which remain pending
- [x] **CONF-05**: User can click "Apply Resolution" to confirm all field choices and resolve the conflict
- [x] **CONF-06**: User sees the integration status update to "Synced" after successful resolution

### Sync History

- [x] **HIST-01**: User can view a chronological list of past sync events for an integration
- [x] **HIST-02**: User can see event metadata: timestamp, version number, status (success/conflict/error), trigger (manual/auto)
- [x] **HIST-03**: User can expand a sync event to inspect what fields changed (before/after values)
- [x] **HIST-04**: User can navigate to Sync History from the integration detail view

### Error & Loading States

- [x] **ERR-01**: User sees a loading skeleton or spinner while data is being fetched
- [x] **ERR-02**: User sees a clear error message for 4xx API responses (e.g., "Configuration missing — check integration settings")
- [x] **ERR-03**: User sees a clear error message for 500 API responses (e.g., "Server error — try again shortly")
- [x] **ERR-04**: User sees a clear error message for 502 API responses (e.g., "Integration service is unreachable")
- [x] **ERR-05**: User can retry a failed Sync Now action without refreshing the page
- [x] **ERR-06**: User sees an empty state when no integrations or no history exists

### Deployment

- [x] **DEPL-01**: Project has a Dockerfile that builds and serves the production Vite bundle
- [x] **DEPL-02**: Project has a `docker-compose.yml` for single-command local startup
- [x] **DEPL-03**: README documents build and run commands clearly (≤3 steps to run locally)

## v2 Requirements

### Notifications

- **NOTF-01**: In-app toast notifications for sync completion or error
- **NOTF-02**: Badge count on navigation indicating pending conflicts

### Advanced Filtering

- **FILT-01**: User can filter integrations list by status
- **FILT-02**: User can search integrations by name
- **FILT-03**: User can filter sync history by date range

### Real-Time Updates

- **RT-01**: Integration status updates in real time via WebSocket or polling
- **RT-02**: Sync progress indicator shows field-by-field progress during active sync

## Out of Scope

| Feature | Reason |
|---------|--------|
| Backend / database | Frontend-only exercise; all non-API data is mocked |
| Authentication / login | Not in scope for this take-home test |
| Real-time sync / webhooks | Would require backend; UI simulates states |
| Native mobile app | Web-first, responsive desktop-primary |
| Multi-tenant / multi-user | Single operator session for this exercise |
| Full CRUD on entities | Read + conflict resolution only; no entity editing outside sync flow |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| SETUP-01 | Phase 1 | Complete |
| SETUP-02 | Phase 1 | Complete |
| SETUP-03 | Phase 1 | Complete |
| SETUP-04 | Phase 1 | Complete |
| SETUP-05 | Phase 1 | Complete |
| SETUP-06 | Phase 1 | Complete |
| SETUP-07 | Phase 1 | Complete |
| MOCK-01 | Phase 2 | Complete |
| MOCK-02 | Phase 2 | Complete |
| MOCK-03 | Phase 2 | Complete |
| MOCK-04 | Phase 2 | Complete |
| INTG-01 | Phase 3 | Complete |
| INTG-02 | Phase 3 | Complete |
| INTG-03 | Phase 3 | Complete |
| INTG-04 | Phase 3 | Complete |
| INTG-05 | Phase 3 | Complete |
| SYNC-01 | Phase 4 | Complete |
| SYNC-02 | Phase 4 | Complete |
| SYNC-03 | Phase 4 | Complete |
| SYNC-04 | Phase 4 | Complete |
| SYNC-05 | Phase 4 | Complete |
| CONF-01 | Phase 5 | Complete |
| CONF-02 | Phase 5 | Complete |
| CONF-03 | Phase 5 | Complete |
| CONF-04 | Phase 5 | Complete |
| CONF-05 | Phase 5 | Complete |
| CONF-06 | Phase 5 | Complete |
| HIST-01 | Phase 6 | Complete |
| HIST-02 | Phase 6 | Complete |
| HIST-03 | Phase 6 | Complete |
| HIST-04 | Phase 6 | Complete |
| ERR-01 | Phase 4 | Complete |
| ERR-02 | Phase 4 | Complete |
| ERR-03 | Phase 4 | Complete |
| ERR-04 | Phase 4 | Complete |
| ERR-05 | Phase 4 | Complete |
| ERR-06 | Phase 3 | Complete |
| DEPL-01 | Phase 7 | Complete |
| DEPL-02 | Phase 7 | Complete |
| DEPL-03 | Phase 7 | Complete |

**Coverage:**
- v1 requirements: 37 total
- Mapped to phases: 37
- Unmapped: 0 ✓

---
*Requirements defined: 2026-04-18*
*Last updated: 2026-04-18 after initial definition*
