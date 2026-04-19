## Context
Produce a production-grade execution plan for the project in:
  @/Users/ruangguru/Work/sync-panel/instruction.md

Apply the design system and branding from:
  @/Users/ruangguru/Work/sync-panel/DESIGN.md

If either file is ambiguous, state your assumptions explicitly before proceeding.

---

## Tech Stack (non-negotiable)
- React + Vite
- TypeScript (strict mode)
- Tailwind CSS + Shadcn UI
- React Query (server state)
- Zustand (client state — only if React Query + local state is insufficient; justify if used)

---

## Plan Structure

Break the plan into these phases. For each phase, provide:
- **Objective** — one sentence
- **Tasks** — numbered, actionable steps
- **Artifacts** — concrete outputs (files, configs, components)
- **Risks & Mitigations** — only non-obvious ones

### Phases
1. Project Setup — Vite config, TS strict mode, Tailwind, Shadcn, ESLint/Prettier, path aliases
2. Architecture Design — folder structure, component model, data flow, API layer abstraction
3. Core Feature Implementation — derived from instruction.md; break into vertical slices
4. State Management — React Query boundaries, local state, Zustand decision
5. API Integration — define contract first; mock with MSW if backend isn't ready
6. UI System — component inventory from DESIGN.md; presentational vs. container split
7. Testing — unit (Vitest), component (Testing Library), e2e (Playwright) where applicable
8. Optimization — code splitting, query caching, bundle analysis
9. Deployment — Dockerfile, docker-compose.yml, env var strategy

---

## Architecture Requirements

**Folder structure:** Define it in a code block. Use feature-based organization under `src/features/`.

**Component model:** Presentational components are pure/dumb; container components own data fetching and state.

**API layer:** All fetch logic lives in `src/api/`. React Query hooks wrap these in `src/hooks/`. Components never call fetch directly.

**State boundaries:**
- Server state → React Query
- Ephemeral UI state → useState/useReducer
- Cross-cutting client state → Zustand (only if justified)

---

## Validation Gates (run in order before moving to next phase)
1. `tsc --noEmit` — zero type errors
2. `eslint . --max-warnings 0` — zero lint warnings
3. `vitest run` — all unit/component tests pass
4. `playwright test` — all e2e tests pass (if applicable to phase)

The plan must specify which gates apply to each phase and what "done" looks like.

---

## Output Format
- Use `##` headings for phases, `###` for subsections
- Use numbered lists for tasks, bullet lists for artifacts/risks
- Include code blocks for: folder structure, key configs, non-obvious patterns
- Be concise — one task = one action. No compound steps.

---

## Deliverable
A single structured document an engineer or AI agent can execute sequentially with no ambiguity. Phases must be ordered by dependency. No phase should assume work from a later phase.