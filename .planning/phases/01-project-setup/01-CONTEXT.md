# Phase 1: Project Setup - Context

**Gathered:** 2026-04-18
**Status:** Ready for planning

<domain>
## Phase Boundary

Development environment is fully configured and ready to build features — TypeScript strict, Tailwind tokens, Shadcn UI, sohne-var font, ESLint clean, path aliases, and feature folder structure all in place.

</domain>

<decisions>
## Implementation Decisions

### Font Strategy
- **D-01:** Use `Inter` font instead of `sohne-var` (files missing). Ensure `ss01` stylistic set is enabled globally.

### Theme Strategy
- **D-02:** Define Stripe-inspired tokens as CSS variables in `index.css` and map them to Tailwind config. Ensure multi-layer blue shadows are implemented as custom utilities.

### TypeScript Strictness
- **D-03:** Enable `strict: true` immediately and perform an initial pass to fix any type errors in existing prototype files (e.g., `src/lib/mockData.ts`, `src/api/sync.ts`).

### Linting Rules
- **D-04:** Use `typescript-eslint` recommended preset alongside `react-hooks/recommended`, plus `eslint-plugin-simple-import-sort` for consistent import ordering.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Configuration
- `init.md` — Execution plan context, tech stack, architecture constraints.
- `instruction.md` — Core requirements and scope.

### Design System
- `DESIGN.md` — Stripe-inspired design tokens, typography rules, color palette, component stylings, and depth/elevation formulas.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- The current structure is a scaffolded Vite app with `App.tsx`, `mockData.ts`, and component folders. It needs refactoring to match the `instruction.md` requirements.

### Established Patterns
- Component architecture from `App.tsx` and `DESIGN.md`.

### Integration Points
- `src/index.css` for custom fonts and tailwind styles.
- `tailwind.config.ts` (to be created/updated) to link css variables.

</code_context>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 01-project-setup*
*Context gathered: 2026-04-18*
