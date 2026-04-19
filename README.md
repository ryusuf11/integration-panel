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
