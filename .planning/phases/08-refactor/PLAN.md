# Phase 8: Two-Pass Refactor — Engineering + UI/UX

**Status:** Ready to execute
**Goal:** Bring the codebase to production-grade standards across two passes: (1) engineering architecture refactor and (2) full UI/UX design system audit.

## Verification
- **must_haves:**
  - Strict TypeScript everywhere (zero `any`, zero `tsc` errors).
  - Feature-based folder structure under `src/features/`.
  - Functional Demo Mode Pills in drawer for triggering 200/400/500/502 cases.
  - UI styled with Stripe-inspired tokens in `tailwind.config.ts`.
  - All Shadcn components customized to match `.design-ref/IMPL-NOTES.md`.
  - Zero raw fetch calls natively in components; React Query only.
  
## Wave 1: Token Setup & Base Primitives

```yaml
wave: 1
depends_on: []
files_modified:
  - package.json
  - tailwind.config.ts
  - src/index.css
  - components.json
  - src/lib/tokens.ts
autonomous: false
```

<task>
<read_first>
- .design-ref/IMPL-NOTES.md
- src/index.css
- tailwind.config.ts
</read_first>
<action>
Initialize and configure Tailwind CSS and Shadcn.
1. Run `npx shadcn@latest init` to setup `components.json` using standard config (CSS variables true).
2. Update `tailwind.config.ts` to include the Stripe-inspired tokens from `IMPL-NOTES.md`. Add colors `#533afd` (Stripe purple), `#4434d4` (purple hover), `#061b31` (navy), `#273951` (label), and radii overrides directly into the tailwind theme extension.
3. Configure `src/index.css` with `@font-face` for `sohne-var` and apply `font-feature-settings: "ss01"` to the body or base text utilities. Set fallbacks to `Inter, Plus Jakarta Sans`.
4. Create `src/lib/tokens.ts` exporting these exact hex codes as TS constants.
</action>
<acceptance_criteria>
- `tailwind.config.ts` exports `theme.extend.colors` mapping Stripe purple (`#533afd`) and Navy (`#061b31`).
- `src/index.css` contains `font-feature-settings: "ss01"` within base styles.
- `src/lib/tokens.ts` exists and exports the exact mapped constants.
</acceptance_criteria>
</task>

## Wave 2: API Layer & Mock Data Porting

```yaml
wave: 2
depends_on: [1]
files_modified:
  - src/lib/mockData.ts
  - src/api/sync.ts
  - src/hooks/useSyncNow.ts
autonomous: true
```

<task>
<read_first>
- .design-ref/MainViews.jsx
- .design-ref/SyncReview.jsx
- .design-ref/AuditLog.jsx
- .design-ref/IMPL-NOTES.md
</read_first>
<action>
1. Extract the raw mock logic (`INTEGRATIONS_V2`, `HISTORY_V2`, `ALL_EVENTS`, `CONFLICTS_V2`, `READONLY_EVENTS`) from the `.design-ref/*.jsx` files.
2. Create `src/lib/mockData.ts` and export these extracted constants with fully-typed TypeScript interfaces.
3. Create `src/api/sync.ts` with a `fetchSync` function. It must accept a `simulate` argument type `'200' | '400' | '500' | '502' | 'live'`. If simulate is not 'live', it must return a mocked promise that resolves or rejects exactly as described in `IMPL-NOTES.md` (e.g. 500 throws error, 400 throws error).
4. Create `src/hooks/useSyncNow.ts` wrapping `fetchSync` using standard `@tanstack/react-query` hooks (`useQuery` or `useMutation`).
</action>
<acceptance_criteria>
- `src/lib/mockData.ts` exports `INTEGRATIONS_V2`.
- `src/api/sync.ts` exports `fetchSync` which accepts `simulate?: '200'|'400'|'500'|'502'|'live'`.
- `src/hooks/useSyncNow.ts` wraps the fetch call and returns a React Query mutation or query object.
</acceptance_criteria>
</task>

## Wave 3: Core Features & Demo Mode Drawer

```yaml
wave: 3
depends_on: [2]
files_modified:
  - src/components/Btn.tsx
  - src/components/StatusPill.tsx
  - src/features/integrations/IntegrationsList.tsx
  - src/features/integrations/IntegrationCard.tsx
  - src/features/detail/DetailDrawer.tsx
  - src/features/detail/DemoModePills.tsx
  - src/features/detail/SyncErrorCallout.tsx
autonomous: true
```

<task>
<read_first>
- .design-ref/shared.jsx
- .design-ref/MainViews.jsx
- .design-ref/IMPL-NOTES.md
</read_first>
<action>
1. Convert components from `shared.jsx` (`Btn.tsx`, `StatusPill.tsx`) enforcing the new rounded values (`4px` for buttons) and Stripe purple colors instead of `DS2` classes.
2. Port `IntegrationsList`, `IntegrationCard`, and `DetailDrawer` out of `MainViews.jsx` into the `src/features/` directory according to the planned folder structure.
3. Create `DemoModePills.tsx` in `src/features/detail/`. It must render four pill buttons: "200 ✓", "4xx 🔑", "500 ⚙️", "502 🔌". It must accept an `onChange` prop to set the simulation state.
4. Mount `DemoModePills` inside `DetailDrawer.tsx`'s header section. Ensure `DetailDrawer` connects to `useSyncNow` with the selected simulate state.
</action>
<acceptance_criteria>
- `src/features/detail/DemoModePills.tsx` exports a component rendering the four specified buttons.
- `src/features/detail/DetailDrawer.tsx` imports and uses `<DemoModePills />`.
- `src/components/Btn.tsx` imports and uses React properties mapped closely with Tailwind instead of raw DS2 legacy calls.
</acceptance_criteria>
</task>

## Wave 4: Review and History Streams

```yaml
wave: 4
depends_on: [3]
files_modified:
  - src/features/review/SyncReview.tsx
  - src/features/review/EntityGroup.tsx
  - src/features/review/UpdateRow.tsx
  - src/features/review/ConflictRow.tsx
  - src/features/history/AuditLog.tsx
autonomous: true
```

<task>
<read_first>
- .design-ref/SyncReview.jsx
- .design-ref/AuditLog.jsx
</read_first>
<action>
1. Extract `SyncReview` logic from `.design-ref/SyncReview.jsx`. Split into `SyncReview.tsx`, `EntityGroup.tsx`, `UpdateRow.tsx`, and `ConflictRow.tsx` explicitly enforcing TypeScript props interfaces. Apply the Stripe tokens for highlights.
2. Extract `AuditLog` from `.design-ref/AuditLog.jsx`. Create `src/features/history/AuditLog.tsx` with strictly typed mock data injected via props or the new custom hooks.
3. Replace hardcoded inline colors in these files (like `#0f172a`) with Tailwind utilities mapped to the standard UI kit (e.g. `text-[#061b31]` or named equivalent).
</action>
<acceptance_criteria>
- `src/features/review/UpdateRow.tsx` exists and represents the row rendering from `SyncReview.jsx`.
- `src/features/history/AuditLog.tsx` exports the audit list.
- Running `tsc --noEmit` across these mapped files throws zero typing errors.
</acceptance_criteria>
</task>

## Wave 5: Finalization & Deployment Setup

```yaml
wave: 5
depends_on: [4]
files_modified:
  - Dockerfile
  - docker-compose.yml
autonomous: false
```

<task>
<read_first>
- .planning/phases/08-refactor/PLAN.md
</read_first>
<action>
1. Generate an optimized production `Dockerfile` for Vite frontend serving nginx or node-static.
2. Create `docker-compose.yml` to host the container locally on port 8080.
3. Validate all code using `npm run typecheck`, `npm run lint`, and verify all tests pass for the final state of the UI redesign.
</action>
<acceptance_criteria>
- `Dockerfile` exists and contains multi-stage build using `nginx:alpine` or similar.
- `docker-compose.yml` exists, referencing the Dockerfile.
</acceptance_criteria>
</task>
