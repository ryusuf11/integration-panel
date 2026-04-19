# Phase 09: Claude Design UI Redesign — Context

**Gathered:** 2026-04-19
**Status:** Ready for planning
**Source:** User request + Claude Design handoff bundle at `/Users/ruangguru/Downloads/sync-panel`

## Phase Boundary

Translate the Claude Design handoff (v2 HTML prototype with Plus Jakarta Sans + JetBrains Mono, blue-tinted tokens, clean card grid, right-side drawer, unified SyncReview page, and timeline AuditLog) into the existing Tailwind + Shadcn architecture. Keep all React Query hooks, feature folder structure, TypeScript types, and mock API layer untouched. Only the visual layer changes.

## Decisions

### Reference Design (Locked)
- Reference prototype: `/Users/ruangguru/Downloads/sync-panel/project/sync-panel/v2/`
- Font: `Plus Jakarta Sans` (sans) + `JetBrains Mono` (mono)
- Primary color: `#0369a1` (sky-700 blue, not the Stripe purple `#533afd`)
- Background: `#f8fafc` (slate-50)
- Navy: `#0f172a` (slate-900)
- Label text: `#334155` (slate-700)
- Body text: `#64748b` (slate-500)
- Muted: `#94a3b8` (slate-400)
- Border: `#e2e8f0` (slate-200)
- Success: `#16a34a`, successBg: `rgba(22,163,74,0.08)`, successBorder: `rgba(22,163,74,0.2)`
- Error: `#dc2626`, errorBg: `rgba(220,38,38,0.06)`, errorBorder: `rgba(220,38,38,0.18)`
- Warning: `#d97706`, warningBg: `rgba(217,119,6,0.07)`, warningBorder: `rgba(217,119,6,0.2)`
- Syncing: `#0369a1`, syncingBg: `rgba(3,105,161,0.07)`, syncingBorder: `rgba(3,105,161,0.2)`
- Shadows: `xs=0 1px 3px rgba(15,23,42,0.06)`, `sm=0 2px 8px rgba(15,23,42,0.08)`, `md=0 8px 24px rgba(15,23,42,0.10)`, `lg=0 20px 48px rgba(15,23,42,0.12)`
- Border radius: `r.sm=6px`, `r.md=10px`, `r.lg=14px`, `r.xl=18px`

### User Journey Flow (Locked)
1. **Dashboard** → Card grid (3 cols), attention banner for conflict/error, each card: logo, name, category, status pill, status line
2. **Card click** → Right-side drawer (480px, slides in), header with logo+name+category+records, status pill + Sync Now button, inline error callout (400/500/502/NET), conflict hint, 2×2 stats grid (last sync, version, direction, status), recent activity timeline
3. **Sync Now success** → Navigates to SyncReview page (full page, scrollable, sticky top bar + sticky bottom bar)
4. **Sync Now error** → Inline error callout in drawer (stays open)
5. **SyncReview page** → Summary pills, groups by entity/recordName, UpdateRows (checkbox + before→after) + ConflictRows (side-by-side pick), sticky apply bar
6. **History row** → Opens readonly SyncReview (same layout, locked, with "✓ Chosen" badge)
7. **Nav: Audit Log** → Timeline with vertical line, expandable event cards, status filter tabs, integration dropdown filter, "View changes →" button
8. **Nav** → `portier` logo left, `Integrations | Audit Log` tabs center-left, `Acme Corp` pill + avatar right

### Architecture (Locked — do not change)
- Feature folder structure: `src/features/{detail,integrations,review}`
- React Query for all data fetching (`useIntegrations`, `useSyncMutation`, etc.)
- `src/api/types.ts` for all types
- `src/lib/mockData.ts` for mock data (extend with AuditLog events)
- Shadcn UI components from `@/components/ui/`
- Tailwind CSS v4 tokens — update color tokens to match Claude design DS2 palette

### Styling Standard (Locked — HARD RULE)

**All new code in Phase 09 MUST use Tailwind utility classes via `cn()`. Zero `style={{}}` for static values.**

- Use `className="…"` with Tailwind token classes for ALL layout, color, spacing, and typography.
- Use `cn()` from `src/lib/utils.ts` for conditional class merging (variant maps, hover states, etc.).
- Use Tailwind `hover:` prefix — never manage hover state with `useState`.
- `style={{}}` is allowed ONLY for genuinely dynamic runtime values (e.g., `width: size` from a prop, error-code-specific color from a runtime config record). These MUST have a `{/* dynamic: reason */}` comment.
- `T` tokens from `src/lib/tokens.ts` may only be used as SVG attributes (`stroke`, `fill`) or for the above dynamic exceptions — not for layout or color in `className`-able elements.
- All token values map to Tailwind classes (see `tailwind.config.ts`): `text-navy`, `bg-primary`, `border-border`, `shadow-sm`, `rounded-md`, `font-mono`, etc.

Reference the class mapping table in `src/lib/tokens.ts` and `tailwind.config.ts` for exact class names.

### Agent's Discretion
- Whether to keep `src/lib/tokens.ts` as a thin re-export or remove it (T is now only for dynamic exceptions)
- Animation keyframe name choices (must reference keyframes defined in `src/index.css` `@layer utilities`)
- Checkbox component choice (Shadcn Checkbox vs native `<input type="checkbox">`)

## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Design Reference
- `/Users/ruangguru/Downloads/sync-panel/project/sync-panel/v2/shared.jsx` — DS2 token definitions, Btn, StatusPill, IntLogo, Toast2
- `/Users/ruangguru/Downloads/sync-panel/project/sync-panel/v2/MainViews.jsx` — Dashboard, IntegrationCard, DetailDrawer, SyncErrorCallout
- `/Users/ruangguru/Downloads/sync-panel/project/sync-panel/v2/SyncReview.jsx` — SyncReview, EntityGroup, UpdateRow, ConflictRow, ConflictOption
- `/Users/ruangguru/Downloads/sync-panel/project/sync-panel/v2/AuditLog.jsx` — AuditLog timeline component
- `/Users/ruangguru/Downloads/sync-panel/project/sync-panel/v2/App.jsx` — AppNav, AppV2 routing/state, DemoMode tweaks panel

### Current Codebase
- `src/App.tsx` — current routing and state
- `src/api/types.ts` — existing TypeScript types
- `src/lib/mockData.ts` — existing mock data
- `src/lib/tokens.ts` — design token bridge
- `src/features/detail/DetailDrawer.tsx` — current drawer implementation
- `src/features/detail/DemoModePills.tsx` — demo mode simulation selector
- `src/features/integrations/IntegrationsList.tsx` — current list view
- `src/features/review/ConflictRow.tsx` — existing conflict row
- `src/index.css` — global CSS, font imports, CSS variables
- `tailwind.config.ts` — current token config

## Specific Ideas

### Key Visual Differences from Current (Stripe) Design
The current codebase uses the Stripe-inspired dark navy + purple palette. The Claude design uses a cleaner, lighter blue-slate palette:
- Current primary: `#533afd` (Stripe purple) → New: `#0369a1` (sky blue)
- Current font: sohne-var/Inter → New: Plus Jakarta Sans
- Current mono: SourceCodePro → New: JetBrains Mono
- Current nav: no tabs → New: Integrations + Audit Log tabs
- Current review: placeholder → New: full SyncReview page with groups + sticky bars
- Current audit: basic → New: full timeline with vertical connector line

### DemoMode Tweaks Panel
Keep the existing DemoModePills/simulate mode selector but restyle it. It controls `simulateMode` (live/200/400/500/502). Wire it to the existing `useSyncMutation` hook.

### New Components Required
1. `AppNav` — sticky nav with logo, tabs, user pill
2. `IntegrationCard` — redesigned card with status line variants
3. `AttentionBanner` — warning banner for conflict/error integrations
4. `SyncErrorCallout` — inline error card per error code (400/500/502/NET)
5. `SyncReview` page — full-page unified update+conflict review
6. `EntityGroup` — groups review items by entity+recordName
7. `UpdateRow` — checkbox + before→after diff row
8. `ConflictRow` + `ConflictOption` — side-by-side picker
9. `AuditLog` page — timeline with filters
10. `Toast` — bottom-center toast notification

## Deferred Ideas

- Mobile responsive pass (may be done in Phase 7 Polish)
- Real-time sync indicators (out of scope for this UI phase)
