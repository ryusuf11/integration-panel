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
