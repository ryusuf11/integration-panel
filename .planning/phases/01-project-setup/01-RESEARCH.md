# Phase 1: Project Setup - Research

**Researched:** 2026-04-18
**Domain:** Frontend Development Environment, Build Tooling, and Design System
**Confidence:** HIGH

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **D-01:** Use `Inter` font instead of `sohne-var` (files missing). Ensure `ss01` stylistic set is enabled globally.
- **D-02:** Define Stripe-inspired tokens as CSS variables in `index.css` and map them to Tailwind config. Ensure multi-layer blue shadows are implemented as custom utilities.
- **D-03:** Enable `strict: true` immediately and perform an initial pass to fix any type errors in existing prototype files (e.g., `src/lib/mockData.ts`, `src/api/sync.ts`).
- **D-04:** Use `typescript-eslint` recommended preset alongside `react-hooks/recommended`, plus `eslint-plugin-simple-import-sort` for consistent import ordering.

### the agent's Discretion
None

### Deferred Ideas (OUT OF SCOPE)
None — discussion stayed within phase scope.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| SETUP-01 | Vite + React + TypeScript strict mode, zero type errors | Confirmed TS 6.0 config parameters, strict mode mapping. |
| SETUP-02 | Tailwind CSS configured with Stripe-inspired design tokens | Tailwind v3 setup required to map CSS vars to config. |
| SETUP-03 | Shadcn UI installed and theme-customized | Validated shadcn@latest and necessary peer dependencies. |
| SETUP-04 | Inter font loaded with ss01 feature enabled | CSS `@font-face` and `font-feature-settings: "ss01"` mapped. |
| SETUP-05 | ESLint + Prettier configured, zero warnings | Identified plugins: simple-import-sort, config-prettier. |
| SETUP-06 | Path aliases configured (`@/` → `src/`) | Requires `vite-tsconfig-paths` and tsconfig modifications. |
| SETUP-07 | Feature-based folder structure | Standard `src/features/*` architecture defined. |
</phase_requirements>

## Summary

This phase focuses on establishing a robust, strictly-typed foundation using React 19, Vite 8, and TypeScript 6. The core challenge is integrating a custom Stripe-inspired design system (tokens, deep shadows, typographic stylistic sets) into a standard Tailwind CSS and Shadcn UI setup. 

**Primary recommendation:** Use Tailwind CSS v3 (rather than the new v4) to explicitly fulfill D-02's requirement of mapping CSS variables within a `tailwind.config.ts` file, ensuring precise control over Shadcn UI's theming and custom multi-layer shadows.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Bundling & Dev Server | Tooling | — | Vite handles rapid HMR and production builds. |
| Static Analysis | Tooling | — | TypeScript (`strict: true`) and ESLint enforce code quality. |
| Design Tokens & Styling | Browser / Client | — | CSS variables injected globally via `index.css` and accessed via Tailwind. |
| Component Primitives | Browser / Client | — | Shadcn UI provides accessible, unstyled components that adopt the theme. |

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| `react` | 19.2.5 | UI Library | Existing scaffold requirement. |
| `vite` | 8.0.8 | Build Tool | Existing scaffold requirement, fastest dev experience. |
| `typescript` | 6.0.2 | Type Checking | Existing scaffold requirement. |
| `tailwindcss` | 3.4.19 | Utility CSS | Standard for Shadcn. Using v3 for explicit `tailwind.config.ts` mapping. |
| `shadcn` | 4.3.0 | UI Components | Provides accessible primitives, highly customizable. |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| `lucide-react` | 0.477.0 | Iconography | Standard icon set for Shadcn UI. |
| `vite-tsconfig-paths` | 6.1.1 | Path Aliases | Resolves `@/*` paths in Vite natively from tsconfig. |
| `eslint-plugin-simple-import-sort` | 13.0.0 | Linting | Enforces consistent, readable import order. |
| `eslint-config-prettier` | 10.1.8 | Formatting | Prevents ESLint/Prettier rule conflicts. |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Tailwind v3 | Tailwind v4 | v4 uses pure CSS for configuration and drops `tailwind.config.ts`. We need v3 to satisfy D-02 (mapping config file) and ensure current Shadcn compatibility. |
| `sohne-var` | `Inter` | Required by D-01 due to missing font files. Inter has excellent `ss01` support. |

**Installation:**
```bash
npm install -D tailwindcss@3 postcss autoprefixer prettier eslint-config-prettier eslint-plugin-prettier eslint-plugin-simple-import-sort vite-tsconfig-paths
npm install lucide-react class-variance-authority clsx tailwind-merge
```

## Architecture Patterns

### Recommended Project Structure
```text
src/
├── api/             # API client and queries
├── assets/          # Static assets, fonts
├── components/      # Shared/UI components (Shadcn)
│   ├── ui/          # Generated Shadcn primitives
│   └── ...          # Other shared components
├── features/        # Feature-based modules
│   ├── detail/      # Sync Detail view
│   ├── history/     # Sync History timeline
│   ├── integrations/# Integrations list view
│   └── review/      # Conflict resolution UI
├── hooks/           # Global React hooks
├── lib/             # Utilities (utils.ts, mockData.ts)
└── types/           # Global type definitions
```

### Pattern 1: Tailwind CSS Variable Mapping
**What:** Mapping global CSS variables to Tailwind theme extensions.
**When to use:** When translating a custom design system (like the Stripe-inspired one) to Tailwind utility classes.
**Example:**
```typescript
// tailwind.config.ts
export default {
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        primary: "var(--primary)",
        navy: "#061b31", // From DESIGN.md
      },
      boxShadow: {
        'stripe-standard': 'rgba(50,50,93,0.25) 0px 30px 45px -30px, rgba(0,0,0,0.1) 0px 18px 36px -18px',
      }
    }
  }
}
```

### Pattern 2: Font Feature Settings
**What:** Enforcing stylistic sets globally via CSS.
**When to use:** When the design system relies on alternate glyphs (e.g., `ss01`).
**Example:**
```css
@layer base {
  html {
    font-family: 'Inter', sans-serif;
    font-feature-settings: "ss01" 1;
  }
}
```

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| UI Components | Custom buttons/inputs | Shadcn UI | Accessibility, keyboard navigation, and predictable theming out of the box. |
| Path resolution | Custom Vite alias logic | `vite-tsconfig-paths` | Single source of truth in `tsconfig.json`. |
| Import Sorting | Manual ordering | `eslint-plugin-simple-import-sort` | Automated, consistent, eliminates merge conflicts on imports. |

## Common Pitfalls

### Pitfall 1: Shadcn overriding custom tokens
**What goes wrong:** `npx shadcn init` overwrites carefully crafted CSS variables in `index.css`.
**Why it happens:** The init script replaces the base layer.
**How to avoid:** Run `shadcn init` first, then manually layer in the Stripe-inspired tokens and custom shadows from `DESIGN.md`.

### Pitfall 2: TypeScript strict mode cascade
**What goes wrong:** Enabling `strict: true` surfaces hundreds of `any` types in existing code (e.g., `mockData.ts`).
**Why it happens:** Legacy code wasn't written with strict typing in mind.
**How to avoid:** Dedicate an immediate refactor step to fix `mockData.ts` and `sync.ts` types before building new UI.

## Code Examples

### Enabling Inter with ss01
```css
/* index.css */
@font-face {
  font-family: 'Inter';
  src: url('/fonts/Inter-VariableFont_slnt,wght.ttf') format('truetype');
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}

body {
  font-family: 'Inter', -apple-system, sans-serif;
  font-feature-settings: "ss01" 1;
  -webkit-font-smoothing: antialiased;
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Custom complex UI | Shadcn UI primitives | 2023 | Copy-paste customizable components instead of rigid NPM packages. |
| Manual CSS config | Design tokens mapped to Tailwind | 2022 | Ensures identical spacing, colors, and shadows across the entire app. |

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | Shadcn UI requires Tailwind v3 for standard custom token mapping | Standard Stack | If Shadcn natively supports v4 seamlessly, we might miss out on Vite+Tailwind v4 performance gains. |

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Vite / Build | ✓ | 20.19.4 | — |
| npm | Package Manager | ✓ | 11.5.1 | — |

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | TypeScript Compiler & ESLint |
| Config file | `tsconfig.json`, `eslint.config.js` |
| Quick run command | `npm run build && npm run lint` |
| Full suite command | `npm run build && npm run lint` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| SETUP-01 | TS strict mode, no errors | static | `tsc --noEmit` | ✅ Wave 0 |
| SETUP-05 | ESLint clean | static | `npx eslint . --max-warnings 0` | ✅ Wave 0 |

### Sampling Rate
- **Per task commit:** `tsc --noEmit && npx eslint . --max-warnings 0`
- **Phase gate:** Static checks pass, visual verification of tokens/fonts in browser.

## Security Domain

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V5 Input Validation | no | Phase 1 is setup only |
| V6 Cryptography | no | Phase 1 is setup only |

## Sources

### Primary (HIGH confidence)
- Verified `package.json` React (19.x), Vite (8.x) and TypeScript (6.x) versions via direct file inspection.
- Validated specific package versions (`tailwindcss@3.4.19`, `eslint-plugin-simple-import-sort@13.0.0`) using NPM registry directly.

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - Verified exact library versions compatible with Vite 8 + React 19.
- Architecture: HIGH - Mapped directly from existing requirements and standard modern React paradigms.
- Pitfalls: HIGH - Shadcn initialization overwrites are a known and documented issue.

**Research date:** 2026-04-18
**Valid until:** 2026-05-18