# Plan 09-01 Summary — Design Foundation, Token Update & Dashboard UI

## Status: Complete

## What Was Built

### Task 1 — src/index.css
- Imported Plus Jakarta Sans + JetBrains Mono from Google Fonts
- Replaced all Stripe/oklch CSS vars with DS2 blue-slate palette (`--ds2-purple: #0369a1`, `--ds2-navy: #0f172a`, etc.)
- Added status color tokens (success, error, warning, syncing) with bg/border variants
- Added DS2 shadow + border-radius tokens
- Preserved Shadcn-compatible legacy vars (--background, --primary, etc.)
- Defined v2 keyframe animations: `v2-pulse`, `v2-slideup`, `v2-fadein`, `v2-slidein`
- Added `@layer utilities` with `.animate-v2-*` classes

### Task 2 — tailwind.config.ts
- Added `fontFamily` with Plus Jakarta Sans (sans) and JetBrains Mono (mono)
- Full DS2 color token mapping: primary (sky blue), navy, label, body, muted, border, success, error, warning, syncing
- Added DS2 `boxShadow` (xs/sm/md/lg) and `borderRadius` (sm/md/lg/xl)
- Added `animation` + `keyframes` entries referencing DS2 keyframe names
- Removed all Stripe purple (#533afd) references

### Task 3 — src/lib/tokens.ts
- Updated `T` object to DS2 values (purple → #0369a1, navy → #0f172a)
- Updated font to Plus Jakarta Sans + JetBrains Mono
- Added TToken type export

### Task 4 — src/components/shared/StatusPill.tsx (new)
- STATUS_MAP with Tailwind class strings for all 4 statuses (synced/syncing/conflict/error)
- Uses `cn()` throughout — zero `style={{}}`
- Syncing dot uses `animate-v2-pulse` class

### Task 5 — src/components/shared/IntLogo.tsx (new)
- COLOR_MAP for HubSpot, Salesforce, Stripe, Slack, Notion, Intercom
- `background` + `fontSize` applied via `style={{}}` with `{/* dynamic */}` comments
- All layout (flex, items-center, shrink-0, font-bold, text-white, rounded-[10px]) via className

### Task 6 — src/App.tsx
- Type `View = 'dashboard' | 'audit' | 'review' | 'review-readonly'`
- `AppNav` with Integrations + Audit Log tabs, logo, user pill
- Full routing: dashboard → audit → review → review-readonly
- Uses `className` throughout, `cn()` for active tab conditional classes
- Imports SyncReview (stub), AuditLogPage (stub), Toast

### Task 7 — src/features/integrations/IntegrationsList.tsx
- Card grid with `IntegrationCard` using Tailwind hover: classes (no useState for hover)
- Attention banner for conflict/error integrations
- `data-integration-id` attributes on cards
- Zero `style={{}}` for static values; SVG stroke uses T token (SVG attr exception)

### Task 8 — src/components/shared/Toast.tsx (new)
- Fixed bottom-6 left-1/2 -translate-x-1/2 positioning via className
- `animate-v2-slideup` class
- Conditional bg via cn (bg-error or bg-navy)

### Supporting files
- `src/api/types.ts` — added `ReadonlyEventMeta`, `DrawerError`, `DrawerErrorState` type aliases
- `src/features/review/SyncReview.tsx` — typed stub (Plan 09-02 will rebuild)
- `src/features/audit/AuditLogPage.tsx` — typed stub (Plan 09-03 will rebuild)

## Verification

- `node_modules/.bin/tsc --noEmit` exits 0 ✓
- No `#533afd` anywhere in changed files ✓
- All new components use className + cn() ✓
- Primary color is `#0369a1` (sky blue) in all tokens ✓

## key-files

### created
- src/components/shared/StatusPill.tsx
- src/components/shared/IntLogo.tsx
- src/components/shared/Toast.tsx
- src/features/review/SyncReview.tsx (stub)
- src/features/audit/AuditLogPage.tsx (stub)

### modified
- src/index.css
- tailwind.config.ts
- src/lib/tokens.ts
- src/App.tsx
- src/features/integrations/IntegrationsList.tsx
- src/api/types.ts
- src/features/detail/DetailDrawer.tsx (props interface expanded)
