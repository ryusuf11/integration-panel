<!-- generated-by: gsd-doc-writer -->
# Architecture

## System Overview

Sync Panel is a single-page React application (SPA) that provides a B2B SaaS integration management UI for connecting to external services (Salesforce, HubSpot, Stripe). It runs entirely in the browser with no server-side rendering. The application uses a view-based in-memory navigation model managed by React hooks, with React Query handling all async data fetching and server-state caching. In production, Nginx serves the static Vite build inside a Docker container. All external API calls originate from the browser using the `VITE_SYNC_API_URL` base URL configured at build time.

## Component Diagram

```mermaid
graph TD
    A[main.tsx\nQueryClientProvider] --> B[App.tsx\nOrchestrator]

    B --> C[useAppNavigation\nView & Drawer State]
    B --> D[useAppState\nReview & Sync State]
    B --> E[useToast\nNotification State]

    B --> F[AppNav\nTop Navigation]
    B --> G[IntegrationsList\nDashboard View]
    B --> H[DetailDrawer\nSide Panel]
    B --> I[SyncReview\nFull-page Review]
    B --> J[AuditLogPage\nHistory View]
    B --> K[Toast\nNotifications]

    G --> L[useIntegrations\nReact Query]
    H --> M[useDetailDrawer\nSync Trigger]
    M --> N[useSyncMutation\nReact Query Mutation]
    I --> O[useSyncReview\nResolution State]
    D --> Q[api/sync.ts]
    L --> P[api/integrations.ts]
    N --> Q

    Q --> R[External Sync API\nVITE_SYNC_API_URL]
    P --> S[lib/mockData.ts]
    Q --> S
```

`App.tsx` is a thin orchestrator (~67 lines). It owns no business logic — it delegates navigation state to `useAppNavigation`, review/sync state to `useAppState`, and renders the active view based on `nav.view`. Full-page views (`review`, `review-readonly`) render without `AppNav`.

## Data Flow

A typical sync-and-review flow moves through the system as follows:

1. On load, `IntegrationsList` calls `useIntegrations`, which fires a React Query fetch to `api/integrations.getIntegrations`. The API layer returns an array of `Integration` objects (currently from mock data with simulated latency).
2. The user selects an integration card. `useAppNavigation.openDrawer` is called. `App.tsx` renders `DetailDrawer` with the selected `Integration` as a prop.
3. Inside `DetailDrawer`, the user initiates a sync. `useSyncMutation` calls `api/sync.fetchSync`, which sends a `GET` request to `VITE_SYNC_API_URL/api/v1/data/sync?application_id=<id>`. The raw response is validated by `parseSyncResponse` and each change is mapped to a `ReviewItem` by `mapToReviewItem`.
4. On success, `useAppState.handleReviewFromSync` stores the `ReviewItem[]` in state, calls `closeDrawer`, and calls `navigateToReview`. React Query also invalidates the `['integrations']` cache.
5. The full-screen `SyncReview` component renders changes grouped by entity. `useSyncReview` manages per-field resolution state locally. The user resolves conflicts and clicks Apply.
6. `useAppState.handleApplyReview` clears review state, navigates back to `dashboard`, and triggers a success toast.
7. The Audit Log view fetches `AuditEvent[]` from `api/sync.getAuditLog` and allows any historical event to be re-opened as a read-only review via `api/sync.fetchReadonlyEvent`.

## Key Abstractions

| Abstraction | File | Description |
|---|---|---|
| `Integration` | `src/api/types.ts` | Core domain model for a connected external service with status, conflicts, and version |
| `ReviewItem` | `src/api/types.ts` | A single field-level change pending review or conflict resolution |
| `AuditEvent` | `src/api/types.ts` | A historical sync event record with actor, fields, and status |
| `AppView` | `src/api/types.ts` | Union type `'dashboard' \| 'audit' \| 'review' \| 'review-readonly'` |
| `SyncApiError` | `src/api/errors.ts` | Base error class for API failures; subclassed for client errors, server errors, and 502 gateway errors |
| `parseSyncResponse` | `src/api/response.ts` | Validates raw API JSON and throws on non-SUCCESS response codes |
| `mapToReviewItem` | `src/api/response.ts` | Transforms a raw `SyncChange` from the sync API into the UI's `ReviewItem` shape |
| `useAppNavigation` | `src/hooks/useAppNavigation.ts` | Owns all view routing state, drawer open/close, and drawer error state |
| `useAppState` | `src/hooks/useAppState.ts` | Owns review items, review source, and readonly metadata across view transitions |
| `useSyncMutation` | `src/hooks/useSyncMutation.ts` | React Query mutation that calls the sync API and invalidates integrations cache on success |

## Directory Structure Rationale

```
src/
├── api/             # All data-fetching functions and shared domain types.
│   │                  types.ts holds all domain interfaces and union types.
│   │                  errors.ts and response.ts are extracted modules for
│   │                  error classes and API response parsing/mapping.
│   ├── errors.ts
│   ├── integrations.ts
│   ├── response.ts
│   ├── sync.ts
│   └── types.ts
│
├── features/        # Feature-sliced UI modules. Each subdirectory owns its
│   │                  page component, sub-components, and feature-local hooks.
│   │                  This keeps cross-feature coupling minimal.
│   ├── audit/       # Audit log page and event display
│   ├── detail/      # Integration detail drawer with sync trigger and history
│   ├── integrations/# Integrations dashboard list and card components
│   └── review/      # Full-screen sync review and conflict resolution
│
├── components/      # Shared UI primitives reused across features.
│   ├── layout/      # App-level shell components (AppNav)
│   └── ui/          # Generic design system atoms (Button, Toast, StatusPill,
│                      IntLogo, MiniSpinner, etc.)
│
├── hooks/           # Application-level hooks shared across features.
│   │                  Feature-local hooks live inside features/<name>/hooks/.
│   ├── useAppNavigation.ts   # View and drawer routing state
│   ├── useAppState.ts        # Review items and sync state
│   ├── useIntegrations.ts    # React Query wrapper for integrations list
│   ├── useSyncMutation.ts    # React Query mutation for sync API call
│   └── useToast.ts           # Toast notification state
│
├── lib/             # Utilities and static data with no UI dependencies.
│   ├── mockData.ts  # In-memory fixture data used by the API layer during development
│   ├── tokens.ts    # Design token constants for SVG attributes and dynamic styles
│   └── utils.ts     # cn() helper for Tailwind class merging (clsx + tailwind-merge)
│
├── App.tsx          # Root orchestrator: composes hooks and renders the active view
└── main.tsx         # React entry point; mounts QueryClientProvider and renders App
```
