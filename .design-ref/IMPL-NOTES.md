# Implementation Notes — Sync Panel

## Status
- [x] Vite + React + TypeScript scaffold created
- [x] Design files extracted to .design-ref/
- [ ] npm install + Tailwind + Shadcn setup
- [ ] Design token conversion (DS2 → Tailwind config)
- [ ] Components ported to TypeScript
- [ ] Use case samples (200 / 4xx / 500 / 502) wired
- [ ] UI polish against DESIGN.md

## Design Source
Reference files in `.design-ref/`:
- `shared.jsx` — DS2 tokens, Btn, StatusPill, IntLogo, Toast2, MiniSpinner
- `MainViews.jsx` — Dashboard, IntegrationCard, DetailDrawer, SyncErrorCallout, INTEGRATIONS_V2, HISTORY_V2
- `SyncReview.jsx` — SyncReview, buildReviewItems, CONFLICTS_V2, READONLY_EVENTS
- `AuditLog.jsx` — AuditLog, ALL_EVENTS
- `App.jsx` — AppV2 (root), AppNav, simulate mode logic

## Critical Bug Fix Required
The live API (portier-takehometest.onrender.com) returns 401/400 in practice, so ALL paths
show "check your credentials". The design has a `simulateMode` state in Tweaks panel
but it's hidden. 

**Fix:** Expose a visible "Demo mode" toolbar in the DetailDrawer header with 4 scenario
buttons: "200 ✓", "4xx 🔑", "500 ⚙️", "502 🔌". Default to 'live'. Each scenario
overrides the fetch with the appropriate mock response.

## Design Token Mapping: DS2 → DESIGN.md Stripe tokens

The reference design uses a blue palette (DS2.purple = #0369a1). 
DESIGN.md specifies Stripe purple (#533afd). Apply these overrides:

| DS2 token        | Reference value    | DESIGN.md value     |
|------------------|--------------------|---------------------|
| DS2.purple       | #0369a1            | #533afd             |
| DS2.purpleHover  | #0284c7            | #4434d4             |
| DS2.purpleLight  | rgba(3,105,161,0.06)| rgba(83,58,253,0.06)|
| DS2.purpleBorder | #bae6fd            | #b9b9f9             |
| DS2.navy         | #0f172a            | #061b31             |
| DS2.label        | #334155            | #273951             |
| DS2.body         | #64748b            | #64748d             |
| DS2.border       | #e2e8f0            | #e5edf5             |
| DS2.font         | Plus Jakarta Sans  | sohne-var (w/ SS01) |
| DS2.mono         | JetBrains Mono     | SourceCodePro       |

Font: sohne-var is not on Google Fonts. Use Inter or Plus Jakarta Sans as fallback
in Tailwind, but add CSS for sohne-var @font-face pointing to the variable font CDN
if available (or keep Plus Jakarta Sans as graceful fallback).

## Border Radius
DS2 uses: sm=6px, md=10px, lg=14px, xl=18px
DESIGN.md uses: 4px (standard), 5px, 6px, 8px
Apply DESIGN.md radii: use 4px for buttons/inputs, 6px for cards, 8px for featured.

## Shadows
Use DESIGN.md blue-tinted shadows:
- Card: rgba(50,50,93,0.25) 0px 30px 45px -30px, rgba(0,0,0,0.1) 0px 18px 36px -18px
- Elevated: rgba(3,3,39,0.25) 0px 14px 21px -14px, rgba(0,0,0,0.1) 0px 8px 17px -8px

## Typography
Apply font-feature-settings: "ss01" on all sohne-var text.
Headlines: weight 300, negative letter-spacing per DESIGN.md.
Body: weight 300-400.
Financial/tabular data: font-variant-numeric: tabular-nums with "tnum".

## Use Case Mock Scenarios

Four scenarios triggered by a demo mode pill in the drawer:

### 200 — Success (no conflicts)
```js
{ code: 'SUCCESS', data: { sync_approval: {
  application_name: 'Salesforce',
  changes: [
    { id: 'c1', field_name: 'user.email', change_type: 'UPDATE',
      current_value: 'evan.old@company.com', new_value: 'evan@company.com' },
    { id: 'c2', field_name: 'user.name', change_type: 'UPDATE',
      current_value: 'Evan R.', new_value: 'Evan Roth' },
  ]
}}}
```
→ Shows SyncReview with 2 updates, no conflicts. Can approve/reject.

### 4xx — Credentials error
→ HTTP 400 (simulate). Shows SyncErrorCallout with:
  title: "Credentials need attention"
  CTA: "Go to Settings"
  
### 500 — Server error
→ HTTP 500 (simulate). Shows SyncErrorCallout with:
  title: "Something went wrong on our end"  
  CTA: "Retry now"

### 502 — Gateway error
→ HTTP 502 (simulate). Shows SyncErrorCallout with:
  title: "{Integration} is temporarily unreachable"
  CTA: "Try again"

## Folder Structure
src/
  api/
    sync.ts          — fetchSync(simulate?: '200'|'400'|'500'|'502'|'live')
  hooks/
    useSyncNow.ts    — useQuery/useMutation wrapper
  features/
    integrations/
      IntegrationsList.tsx
      IntegrationCard.tsx
    detail/
      DetailDrawer.tsx
      SyncErrorCallout.tsx
      DemoModePills.tsx   ← NEW: visible scenario switcher
    review/
      SyncReview.tsx
      EntityGroup.tsx
      UpdateRow.tsx
      ConflictRow.tsx
    history/
      AuditLog.tsx
  components/
    ui/              — Shadcn components
    Btn.tsx
    StatusPill.tsx
    IntLogo.tsx
    Toast.tsx
    MiniSpinner.tsx
  lib/
    tokens.ts        — DS design tokens as TS constants
    mockData.ts      — INTEGRATIONS, HISTORY, CONFLICTS, READONLY_EVENTS, ALL_EVENTS
  App.tsx
  main.tsx

## Next Steps (in order)
1. npm install
2. npx tailwindcss init + configure tokens
3. npx shadcn@latest init
4. Copy tokens.ts from DS2 (with DESIGN.md overrides above)
5. Port shared.jsx → components/ (Btn, StatusPill, IntLogo, Toast, MiniSpinner)
6. Port mockData from MainViews.jsx + SyncReview.jsx + AuditLog.jsx → lib/mockData.ts
7. Port App.jsx logic → App.tsx (with simulateMode exposed in UI)
8. Port MainViews.jsx → features/integrations/ + features/detail/
9. Port SyncReview.jsx → features/review/
10. Port AuditLog.jsx → features/history/
11. Add DemoModePills to DetailDrawer header
12. Add Dockerfile + docker-compose
