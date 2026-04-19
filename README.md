# Web App Integration Sync Panel

A B2B SaaS integration sync panel that connects to external services (Salesforce, HubSpot, Stripe) with bidirectional data synchronization and conflict resolution.

## Features

- **Integrations Dashboard** — View all connected integrations with sync status
- **Sync Preview** — Preview incoming changes before applying
- **Conflict Resolution** — Side-by-side comparison with per-field resolution
- **Sync History** — Track version history and audit changes

## Setup

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Build and run with Docker:
   ```bash
   docker build -t sync-panel .
   docker run -p 3000:80 sync-panel
   ```

   Or use docker-compose:
   ```bash
   docker-compose up --build
   ```

The app will be available at `http://localhost:3000`.

## Development

```bash
npm install
npm run dev
```

## Tech Stack

- React + TypeScript
- TailwindCSS
- Vite
- TanStack Start (Router)
- React Query for data fetching

## Usage

The application provides four main views accessible from the top navigation:

**Integrations Dashboard** — The default view. Lists all connected integrations (Salesforce, HubSpot, Stripe) with their current sync status. Click any integration to open the detail drawer.

**Detail Drawer** — Shows integration details, pending sync items, and sync history for a selected integration. From here you can trigger a sync review or open a past sync in read-only mode.

**Sync Review** — A full-page view for reviewing incoming changes before they are applied. Each changed field is shown with its current and incoming value. Conflicts are highlighted for per-field resolution. Click **Apply** to commit the changes or **Cancel** to discard.

**Audit Log** — A chronological log of all past sync operations. Click any entry to re-open it in read-only review mode.

### Environment configuration

Set the API base URL in `.env` before starting the application:

```bash
VITE_SYNC_API_URL=https://your-api-host.example.com
```

## Architecture & Design Decisions

### Design Decisions (UI/UX Flow)

**1. Integrations Dashboard (List)**
- **Dashboard-Driven Entry:** The app relies on a central dashboard to provide a high-level overview of all integrations, ensuring users can quickly assess overall system health.
- **Attention-Driven UI:** Integrations requiring attention (e.g., conflicts, errors) are highlighted with explicit Calls to Action (CTAs) to drive user engagement.
- **Grid Layout:** Integrations are displayed as a grid of cards to optimize space and scanability, allowing users to process multiple integrations simultaneously.
- **Immediate Context:** Each card surfaces the current status, last sync timestamp, and any active error messages so users don't have to click into a detail view just to check the health of an integration.

**2. Detail Drawer**
- **Contextual Anchoring:** Detailed views open in a side drawer rather than a new page. This keeps the user anchored to the dashboard context and avoids jarring context switches.
- **Conflict Highlighting:** If conflicts are detected, they are prominently displayed to set expectations before the user initiates a sync.
- **Single Entry Point:** A single primary "Sync Now" button serves as the clear entry point for initiating a sync or review, reducing cognitive load.
- **Inline History & Errors:** Sync history (with CTAs to view past events) and error messages are displayed directly within the drawer for immediate, localized context.

**3. Review Page**
- **Dedicated, Distraction-Free View:** Conflict resolution is treated as a critical task. Triggering a review switches the UI to a full-screen mode, removing navigation distractions to focus entirely on data comparison.
- **Entity Grouping:** Changes are logically grouped by entity (e.g., Company, Contact) so users can understand the broader context of a synchronization event rather than viewing a flat list of isolated fields.
- **Timeline Context:** A timeline or version history is provided to show the evolution of the data, helping users make informed decisions.
- **Mutually Exclusive Selection:** For conflicting fields, the UI enforces a strict "choose one" interaction model. Selecting an incoming value automatically deselects the current value, preventing merged state errors.
- **Holistic Review:** All changes—including adds, deletes, and multiple version conflicts—are shown on a single page, allowing the user to review the entire scope of the sync before committing. Explicitly unselected changes are intentionally discarded (secure by default).
- **Feedback & Resilience:** Toast notifications provide immediate feedback on actions (success/failure). The page leverages a separate data cache to ensure the state is preserved safely during the review process without mutating the source of truth prematurely.

**4. Audit Log**
- **Comprehensive History:** A dedicated audit log view tracks all historical sync operations.
- **Filtering & Expansion:** Users can filter the log to find specific events. History items are expandable, revealing more details and CTAs.
- **Read-Only Review:** Past sync events can be re-opened in a read-only version of the Review Page. This provides full context on historical decisions without the risk of accidental mutations.
- **Routing-Based State:** Navigation and view transitions are handled by TanStack Router (Start), making different UI states shareable, linkable, and history-aware.

### Assumptions
- **API Contract:** The application assumes the external Sync API is available at the configured `VITE_SYNC_API_URL` and implements the expected sync and audit RESTful endpoints.
- **Asynchronous Feedback:** It is assumed that real-world sync operations take time; therefore, the UI is designed with loading states, spinners, and toast notifications to handle network latency.
- **Stateless Deployment:** The frontend is assumed to be deployed statelessly as a static build served by Nginx via Docker, with no server-side rendering requirements.

## Testing

```bash
# Unit tests
npm run test

# Unit tests (single run)
npm run test:run

# E2E tests (requires dev server running)
npm run test:e2e
```

<!-- GSD:GENERATED -->
