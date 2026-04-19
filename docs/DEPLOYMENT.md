<!-- generated-by: gsd-doc-writer -->
# Deployment

This document describes how to build and deploy sync-panel, a static single-page application served via nginx inside a Docker container.

## Deployment Targets

sync-panel ships with a multi-stage Docker build and a Docker Compose configuration for container-based deployments.

| Target | Config file | Notes |
|--------|-------------|-------|
| Docker (standalone) | `Dockerfile` | Multi-stage build: Node 22 builder + nginx:alpine runtime |
| Docker Compose | `docker-compose.yml` | Wraps the Docker image; exposes host port `3000` |

No other deployment platform configs (`vercel.json`, `netlify.toml`, `fly.toml`, etc.) are present in the repository.

## Build Pipeline

No CI/CD pipeline is detected in this repository (`.github/workflows/` does not exist). The build must be triggered manually.

### Manual build steps

1. Set required environment variables (see [Environment Setup](#environment-setup) below).
2. Build the Docker image:
   ```bash
   docker build -t sync-panel .
   ```
3. The multi-stage `Dockerfile` runs the following internally:
   - Stage 1 — **builder**: uses `node:22-alpine`, installs dependencies with `npm ci`, then runs `npm run build` (`tsc -b && vite build`) to produce a static bundle in `/app/dist`.
   - Stage 2 — **runtime**: copies `/app/dist` into an `nginx:alpine` image alongside `nginx.conf`, then exposes port `80`.

### Running with Docker Compose

```bash
docker compose up -d
```

The application is then available at `http://localhost:3000`. The `restart: unless-stopped` policy in `docker-compose.yml` keeps the container running across host reboots.

### Running without Docker Compose

```bash
docker run -p 3000:80 --restart unless-stopped sync-panel
```

## Environment Setup

`VITE_SYNC_API_URL` is the only environment variable. It is **embedded into the JavaScript bundle at build time** by Vite, so it must be set before running `docker build` (or `npm run build`).

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_SYNC_API_URL` | **Required** | Base URL of the Sync API — no trailing slash. See CONFIGURATION.md for full details. |

Pass the variable at image build time using a build argument or by supplying a `.env` file:

```bash
# Option A: .env file (recommended)
echo "VITE_SYNC_API_URL=https://api.example.com" > .env
docker build -t sync-panel .

# Option B: inline build arg (requires ARG + ENV in Dockerfile — see note below)
# <!-- VERIFY: build-arg injection requires ARG VITE_SYNC_API_URL in Dockerfile -->
```

> **Important:** Changing `VITE_SYNC_API_URL` after the image is built has no effect. Each target environment (staging, production) must be built with the correct value already set.

For a full description of the configuration model, see [CONFIGURATION.md](./CONFIGURATION.md).

## Rollback Procedure

No automated rollback tooling is configured. To revert a deployment:

1. Identify the previously working Docker image tag (or rebuild from the target git commit).
2. Stop and remove the running container:
   ```bash
   docker compose down
   ```
3. Rebuild or retag the previous image:
   ```bash
   git checkout <previous-commit>
   VITE_SYNC_API_URL=<value> docker build -t sync-panel .
   ```
4. Restart:
   ```bash
   docker compose up -d
   ```

<!-- VERIFY: If images are pushed to a container registry, the rollback step should instead pull and re-deploy the previous image tag from that registry. -->

## Monitoring

No monitoring library (`@sentry/*`, `dd-trace`, `newrelic`, `@opentelemetry/*`) is detected in `package.json`. The application ships no built-in observability instrumentation.

<!-- VERIFY: Confirm whether an external monitoring or error-tracking service is configured at the infrastructure level (e.g., on the host or reverse proxy). -->
