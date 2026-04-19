<!-- generated-by: gsd-doc-writer -->
# Configuration

This document describes all configuration options for sync-panel, including environment variables and build-time settings.

## Environment Variables

The application is built with Vite and uses the `VITE_` prefix convention for all client-exposed environment variables. Variables are embedded into the JavaScript bundle at build time, so they must be set before running `npm run build`.

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `VITE_SYNC_API_URL` | **Required** | — | Base URL for the Sync API (e.g., `https://api.example.com`). Must not include a trailing slash. |

### Setting Up Environment Variables

Copy the example file and fill in the values:

```bash
cp .env.example .env
```

The `.env` file is not committed to version control. For reference, `.env.example` shows the full list of supported variables.

## Required vs Optional Settings

### Required Settings

The application enforces required variables at startup via `invariant`. If `VITE_SYNC_API_URL` is absent or empty, the application will throw the following error at startup and refuse to run:

```
Invariant failed: VITE_SYNC_API_URL is required
```

This check is located in `src/api/sync.ts`.

### Optional Settings

There are currently no optional environment variables. All configurable behaviour is derived from `VITE_SYNC_API_URL`.

## Defaults

There are no default values for the required `VITE_SYNC_API_URL` variable — it must always be explicitly provided.

## Config File Format

In addition to environment variables, the following configuration files influence build and runtime behaviour:

### `vite.config.ts`

Controls the Vite build pipeline. Current configuration:

- Uses `@vitejs/plugin-react` for React support.
- Uses `vite-tsconfig-paths` to resolve TypeScript path aliases defined in `tsconfig.json`.

No additional custom build-time options are set.

### `nginx.conf`

Used by the Docker image at runtime. Configures nginx to serve the built static files with SPA fallback routing (`try_files $uri $uri/ /index.html`). Listens on port `80` inside the container.

### `docker-compose.yml`

Maps the container's internal port `80` to host port `3000`. The `restart: unless-stopped` policy keeps the container running after restarts.

## Per-Environment Overrides

Vite supports per-environment `.env` files loaded in priority order:

| File | When loaded |
|------|-------------|
| `.env` | Always |
| `.env.local` | Always (git-ignored; overrides `.env`) |
| `.env.development` | `vite` dev server only |
| `.env.production` | `vite build` only |
| `.env.test` | Test runs only |

To configure a separate API URL for development and production, create both files:

```bash
# .env.development
VITE_SYNC_API_URL=http://localhost:8080

# .env.production
VITE_SYNC_API_URL=<!-- VERIFY: production API base URL -->
```

Only files that exist are loaded; none of the above are required beyond the base `.env`.

> **Note:** Because `VITE_SYNC_API_URL` is inlined at build time, changing it after the build has no effect. Each deployment target must be built with the correct value set.
