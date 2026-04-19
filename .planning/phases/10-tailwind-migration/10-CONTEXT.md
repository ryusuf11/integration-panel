# Phase 10: Tailwind Migration — Context

**Gathered:** 2026-04-19
**Status:** Ready for planning
**Problem:** Pre-existing files (from Phases 1–8) have inline `style={{…}}` that needs to be migrated to Tailwind. Phase 09 has been updated to produce Tailwind-first code from the start, so Phase 10 only handles the legacy files.

**Phase 09 Update:** After the user's feedback, all Phase 09 plans were updated with a mandatory Tailwind directive. Phase 09 components will be written with `className` + `cn()` from day one. Phase 10 therefore does NOT need to touch any file created by Phase 09.

## Files In Scope (produced BEFORE Phase 09)

1. **No utility reuse** — every component re-states spacing/color as JS literals
2. **No IDE autocomplete or linting** on styles (Tailwind plugins don't see inline styles)
3. **Harder to respond to** — changing a color or radius means grep-and-replace across many files
4. **Bundle size** — inline style objects are slightly larger after React serialization than Tailwind class strings
5. **Team standard** — the project uses Tailwind; newcomers expect classes, not `style={{…}}`

## Scope (63 occurrences, 10 files)

| File | Inline `style={{` count |
|------|------------------------|
| `src/features/detail/DetailDrawer.tsx` | 20 |
| `src/features/integrations/IntegrationsList.tsx` | 12 |
| `src/App.tsx` | 11 |
| `src/features/integrations/IntegrationCard.tsx` | 9 |
| `src/features/detail/DemoModePills.tsx` | 4 |
| `src/components/StatusPill.tsx` | 2 |
| `src/components/Toast.tsx` | 2 |
| `src/components/Btn.tsx` | 1 |
| `src/components/MiniSpinner.tsx` | 1 |
| `src/components/Checkbox.tsx` | 1 |

## Decisions (Locked)

### What counts as "migrated"
Every element that currently uses `style={{…}}` must switch to Tailwind utility classes (`className="…"`). Residual `style=` is allowed **only** for truly dynamic values that are impossible to express as static Tailwind classes:
- CSS custom property injection: `style={{ '--some-var': value }}`
- Runtime-computed pixel values (e.g., `width: size` from a prop)
- `animation` property strings (browser can't pick these from a class name unless defined in CSS)
- SVG attribute values (`stroke`, `fill`, `strokeWidth` — these are attributes, not CSS)

### Tailwind config must cover all DS2 tokens
`tailwind.config.ts` already has the mapping. The migration cannot introduce magic numbers. If a value isn't in the config, add it to the config first.

### `src/lib/tokens.ts` role after migration
Keep `T` as the source of truth for dynamic inline uses (animations, SVG props, CSS vars). Its role shrinks from "style every element" to "provide variables for the few unavoidable dynamic cases."

### `cn()` utility
Use `clsx` or `tailwind-merge` (whichever is installed) for conditional class merging in components like `Btn` (variant-based classes) and `IntegrationCard` (hover state). Check if `src/lib/utils.ts` has a `cn` export first. If not, add one.

### No behavioral changes
This phase is **pure visual refactor**. Zero logic changes, zero prop changes, zero API changes. If a component looks different after migration, that's a bug.

## Files NOT touched
- `src/features/review/SyncReview.tsx` — planned in Phase 09 but may not yet exist; handle in Phase 09 if needed
- `src/features/audit/AuditLogPage.tsx` — same
- Any test files
- Any non-`.tsx` files

## Canonical References
- `tailwind.config.ts` — token mapping (colors, shadows, radii, fonts)
- `src/index.css` — CSS variable definitions
- `src/lib/tokens.ts` — `T` object (cross-reference when a class doesn't exist)
- `src/lib/utils.ts` — check for `cn()` helper
