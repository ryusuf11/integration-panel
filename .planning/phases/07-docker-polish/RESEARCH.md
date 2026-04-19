# Phase 07: Docker + Polish - Research

**Researched:** 2026-04-19
**Domain:** DevOps, Infrastructure, React 19 Error Handling, UI/UX Polish
**Confidence:** HIGH

## Summary

This phase focuses on the final delivery and production-readiness of the **portier** application. The research covers containerization using Docker and Nginx, automated CI via GitHub Actions, and application-level stability through React 19 Error Boundaries. We also address branding and visual consistency to ensure a high-quality user experience.

**Primary recommendation:** Use a multi-stage Docker build to keep images small and secure, leveraging Nginx for efficient static asset delivery and SPA routing.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Deployment | Docker | Nginx | Docker encapsulates the environment; Nginx serves the built static files. |
| SPA Routing | Nginx | Browser | Nginx handles initial request fallback (`try_files`); React handles internal navigation. |
| CI/CD | GitHub Actions | — | Ensures every push is buildable and lint-clean. |
| Error Catching | React ErrorBoundary | Root Options | Prevents total app crashes and centralizes error reporting. |
| Branding | Metadata | UI Header | Consistent naming ("portier") across tab title and application header. |

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Node.js | 22-alpine | Build Runtime | LTS version with security patches and small footprint. |
| Nginx | alpine | Web Server | Industry standard for serving static content efficiently. |
| GitHub Actions | v4 (Actions) | CI Pipeline | Native integration with GitHub repositories for automated checks. |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|--------------|
| `react-error-boundary` | 5.0.0 | Error Handling | Optional but recommended for complex error recovery flows. |
| `zod` | 3.24.2 | Input Validation | Recommended for validating API responses in production. |

**Installation (Supporting):**
```bash
npm install zod
# Optional: npm install react-error-boundary
```

**Version verification:**
- `node:22-alpine`: Latest LTS as of 2024 (Verified: nodejs.org)
- `nginx:alpine`: Stable (Verified: nginx.org)
- `actions/checkout@v4`: Current major version (Verified: GitHub Marketplace)

## Architecture Patterns

### Recommended Project Structure
```
.github/
└── workflows/
    └── ci.yml          # GitHub Actions CI
src/
├── components/
│   └── ErrorBoundary.tsx # Top-level error catching
├── api/
│   └── validation.ts   # (Optional) Zod schemas
nginx.conf              # Nginx configuration for SPA
Dockerfile              # Multi-stage production build
docker-compose.yml       # Local production simulation
```

### Pattern 1: Multi-stage Docker Build
**What:** Separate the build environment from the runtime environment.
**When to use:** Always for production deployments to minimize image size and attack surface.
**Example:**
```dockerfile
# Source: Official Vite Deployment Docs
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Pattern 2: Nginx SPA Fallback
**What:** Configuring Nginx to serve `index.html` for all unknown routes.
**When to use:** Required for React Router/SPA internal routing to work on browser refresh.
**Example:**
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Production HTTP | Custom Node server | Nginx | Performance, security, and static file optimization. |
| Deployment scripts | Bash `.sh` files | Docker Compose | Standardized, cross-platform container orchestration. |
| Error Handling | Global `try/catch` | React Error Boundary | Declarative UI state for runtime errors. |

**Key insight:** Hand-rolling a production web server in Node (like Express) for a static React app adds unnecessary memory overhead and security vulnerabilities compared to Nginx.

## Common Pitfalls

### Pitfall 1: SPA 404 on Refresh
**What goes wrong:** User navigates to `/history`, hits refresh, and gets an Nginx 404.
**Why it happens:** The server looks for a file at `/history`, which doesn't exist.
**How to avoid:** Use `try_files $uri $uri/ /index.html;` in Nginx config.

### Pitfall 2: Docker Cache Invalidation
**What goes wrong:** Every small code change triggers a full `npm install`.
**Why it happens:** `COPY . .` is called before `npm install`.
**How to avoid:** Copy `package*.json` first, run `npm ci`, then copy the rest of the source.

### Pitfall 3: White Screen of Death
**What goes wrong:** A runtime error in a deep component crashes the whole app.
**Why it happens:** React 16+ unmounts the whole tree if an error is not caught.
**How to avoid:** Wrap the app in a top-level `ErrorBoundary` component.

## Code Examples

### Top-Level ErrorBoundary (React 19)
```typescript
// src/components/ErrorBoundary.tsx
import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div style={{ padding: 40, textAlign: 'center' }}>
          <h2>Something went wrong.</h2>
          <button onClick={() => window.location.reload()}>Refresh Page</button>
        </div>
      );
    }

    return this.props.children;
  }
}
```

### GitHub Actions CI
```yaml
# .github/workflows/ci.yml
name: CI
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: 'npm'
      - run: npm ci
      - run: npm run lint
      - run: npm run build
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `node:18` | `node:22` | 2024 | Better performance and ESM support. |
| Custom Class EB | `onCaughtError` | React 19 | Standardized global error reporting in `createRoot`. |
| `actions/checkout@v3` | `@v4` | 2023 | Node 20 runtime support for actions. |

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | React 19 is used | Standard Stack | Component syntax might vary if v18. (Verified: package.json has 19.2.5) |
| A2 | Port 3000 is desired | Architectural Map | User might prefer 8080/80. (Verified: CONTEXT.md states 3000) |
| A3 | No secrets needed | Environment | Build might fail if Vite needs `.env`. (Verified: Mock data only) |

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Docker | Production Build | ✓ | 29.1.3 | Local npm build |
| Node.js | Local Dev / CI | ✓ | 20.19.4 | — |
| npm | Package Management | ✓ | 11.5.1 | — |

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest (assumed from Phase 05 intent) |
| Config file | `vite.config.ts` (extended) |
| Quick run command | `npm run lint` |
| Full suite command | `npm run build` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| DEPL-01 | Docker image builds | Smoke | `docker build -t test .` | ❌ |
| DEPL-02 | Container starts | Smoke | `docker compose up -d` | ✅ |
| DEPL-03 | Build completes | CI | `npm run build` | ✅ |

### Wave 0 Gaps
- [ ] `.github/workflows/ci.yml` — missing CI configuration.
- [ ] `src/components/ErrorBoundary.tsx` — missing error handling component.

## Security Domain

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V5 Input Validation | yes | Use `zod` for API response schema validation. |
| V14 Configuration | yes | Hardened Nginx config with security headers. |

### Known Threat Patterns for Vite/Nginx

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| Information Disclosure | Information Disclosure | `server_tokens off;` in Nginx. |
| Clickjacking | Tampering | `add_header X-Frame-Options SAMEORIGIN;` |
| XSS | Tampering | `add_header Content-Security-Policy ...` |

## Sources

### Primary (HIGH confidence)
- Official React 19 Docs - Error handling updates.
- Vite Deployment Guide - Docker + Nginx patterns.
- GitHub Actions Marketplace - v4 setup-node/checkout.

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - Using stable/LTS versions.
- Architecture: HIGH - Industry standard for SPAs.
- Pitfalls: HIGH - Common documented issues.

**Research date:** 2026-04-19
**Valid until:** 2026-05-19
