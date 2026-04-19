# Sync Panel — Web App Integration Sync Panel

## What This Is

A B2B SaaS frontend panel for managing bidirectional data synchronization between a platform and external services (e.g., Salesforce, HubSpot, Stripe). When data conflicts occur between systems, the panel provides structured review and resolution workflows — giving operators clear visibility, control, and an audit trail over what gets synced and when.

Built as a take-home test for **portier** using React + Vite + TypeScript (strict) + Tailwind CSS + Shadcn UI + React Query. Styled with a Stripe-inspired design system (deep navy headings, signature purple CTAs, blue-tinted shadows, sohne-var typography).

## Core Value

An operator can review exactly what changed during a sync, resolve field-level conflicts with confidence, and trust that the audit trail shows what happened and why.

## Requirements

### Validated

- [x] Integrations list with status indicators (Synced, Syncing, Conflict, Error) and metadata (last sync time, version)
- [x] Integration sync detail view with summary and Sync Now button (calls real API)
- [x] Preview of incoming changes before applying (from API response)
- [x] Field-level conflict detection with side-by-side comparison (local vs external)
- [x] Per-field resolution choice (keep local / accept external) with merge action
- [x] Sync history list with version tracking and change inspection
- [x] Proper loading, error, and empty states throughout
- [x] Error handling for 4xx, 500, and 502 API responses with clear user messaging
- [x] Docker-based deployment (Dockerfile + docker-compose, single-command run)
- [x] Always-visible DemoModePills (200/4xx/500/502) in DetailDrawer — added due to live API returning 401

### Active

(None — all requirements shipped)

### Out of Scope

- Backend logic or real database — frontend only, all non-API data is mocked
- Authentication / user login — not in scope for this exercise
- Real-time sync or webhooks — UI simulates sync states
- Mobile-first or native app — responsive web, desktop-primary
- Multi-tenant or multi-user workflows — single operator session

## Context

- **Brief**: portier take-home test for Product Engineer (Frontend) role
- **Reference UI**: https://clump-spoke-69419438.figma.site/ (reference only — can improve)
- **Live API**: `POST https://portier-takehometest.onrender.com/api/v1/data/sync` — returns sync_approval payload with changes array
- **Data entities**: User (id, name, email, phone, role, status, created_at, updated_at), Door (id, name, location, device_id, status, battery_level, last_seen, created_at), Key (id, user_id, door_id, key_type, access_start, access_end, status, created_at)
- **Prototype**: User will provide a Claude-generated design prototype to inform UI decisions
- **Design system**: Stripe-inspired — sohne-var (ss01, weight 300), deep navy #061b31 headings, purple #533afd CTAs, blue-tinted shadows rgba(50,50,93,0.25), border-radius 4-8px, SourceCodePro for code/technical labels

## Constraints

- **Tech Stack**: React + Vite + TypeScript strict mode + Tailwind CSS + Shadcn UI + React Query — non-negotiable
- **State Management**: React Query for server state; local useState/useReducer for UI state; Zustand only if justified
- **API Layer**: All fetch logic in `src/api/`; React Query hooks in `src/hooks/`; components never call fetch directly
- **Architecture**: Feature-based folders under `src/features/`; presentational/container split; repository pattern for data access
- **Deployment**: Must run in Docker with a single `docker build` + `docker run` command
- **Mocking**: All data except the Sync Now API call is mocked/local — MSW or static fixtures acceptable
- **Code quality**: TypeScript strict mode (zero `any`), ESLint zero warnings, functions <50 lines, files <800 lines

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| React Query for server state | Only one real API call; React Query provides loading/error/refetch lifecycle elegantly | Implemented |
| Static fixtures over MSW | Live API returns 401 in practice; static `mockData.ts` is simpler with identical component behavior | Implemented — no MSW |
| DemoModePills always visible | Live API unreliable; 4 scenario buttons (200/4xx/500/502) in DetailDrawer header let reviewers see all error paths | Implemented |
| Feature-based folder structure | Keeps integrations, sync-detail, history, conflicts co-located; scales naturally | Implemented |
| Stripe-inspired design system | Specified in DESIGN.md; creates premium B2B feel appropriate for portier | Implemented — DS2 blue overridden to #533afd purple |
| sohne-var via @font-face | Custom font; Inter/Plus Jakarta Sans fallback | Implemented with fallback |
| Docker multi-stage build | Vite build → nginx static serve; minimal image size | Implemented |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-04-18 after initialization*
