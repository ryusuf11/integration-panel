# Context: Phase 07 - Docker + Polish

**Phase Goal:** App builds, ships, and runs in a single command from a clean machine with production-grade polish.

## Decisions

### 1. Deployment & Infrastructure (DEPL-01, DEPL-02)
- **Containerization:** Multi-stage Docker build using `node:22-alpine` for building and `nginx:alpine` for serving.
- **Port Mapping:** Port `3000` on the host will map to port `80` in the container (via `docker-compose.yml`).
- **Nginx Config:** `nginx.conf` will handle SPA routing by redirecting all non-file requests to `index.html`.
- **CI/CD:** A basic GitHub Action (`.github/workflows/ci.yml`) will be added to verify `npm run build` and `npm run lint` on every push.

### 2. Documentation (DEPL-03)
- **README.md:** Will be completely rewritten to focus on the "**portier**" application.
- **Run Steps:**
  1. `git clone ...`
  2. `npm install && npm run dev` (Local Dev)
  3. `docker-compose up` (Dockerized Production)
- **UAT Checklist:** The README will include a checklist for verifying the 4 core pillars (List, Detail, Review, History).

### 3. Visual Polish
- **Branding:** Update `index.html` `<title>` from "Vite + React + TS" to "**portier**".
- **Metadata:** Ensure `<meta name="description">` reflects the app's purpose.
- **Consistency:** Verify all interactive elements (buttons, pills, rows) have appropriate `cursor: pointer` and hover states.

### 4. Technical Polish
- **Error Handling:** Implement a top-level `ErrorBoundary` in `src/components/ErrorBoundary.tsx` to prevent white-screen-of-death on runtime crashes.
- **Hydration:** Since the app uses synchronous mock data, no special hydration loading state is required beyond the existing `Syncing...` states.
- **Strict Mode:** Confirmed `StrictMode` is enabled in `main.tsx`.

## Gray Areas Resolved
- **Port 3000:** Confirmed as the primary external port for the Dockerized app.
- **CI/CD:** GitHub Actions added to ensure "ships and runs" includes automated quality checks.
- **README:** Will be comprehensive (includes UAT) rather than strictly minimal.

## Out of Scope
- **Production SSL/TLS:** Handled by external ingress/load balancer, not part of this container build.
- **Environment Variables:** Not required yet as all data is currently mocked.
- **Analytics/Monitoring:** Deferred to v2.
