# Phase 1: Project Setup - Pattern Map

**Mapped:** 2026-04-18
**Files analyzed:** 10
**Analogs found:** 7 / 10

## File Classification

| New/Modified File | Role | Data Flow | Closest Analog | Match Quality |
|-------------------|------|-----------|----------------|---------------|
| `tailwind.config.ts` | config | transform | `vite.config.ts` | role-match |
| `postcss.config.js` | config | transform | `vite.config.ts` | role-match |
| `src/index.css` | config | style-definition | `src/index.css` | exact |
| `eslint.config.js` | config | lint-rules | `eslint.config.js` | exact |
| `tsconfig.json` | config | type-checking | `tsconfig.json` | exact |
| `vite.config.ts` | config | build-config | `vite.config.ts` | exact |
| `src/lib/utils.ts` | utility | transform | `src/lib/tokens.ts` | role-match |
| `src/lib/mockData.ts` | model | static-data | `src/lib/mockData.ts` | exact |
| `src/api/sync.ts` | service | request-response | `src/api/sync.ts` | exact |
| `components.json` | config | tool-config | `package.json` | role-match |

## Pattern Assignments

### `src/api/sync.ts` (service, request-response)

**Analog:** `src/api/sync.ts` (existing)

**Async Fetch Pattern** (lines 24-40):
```typescript
export async function fetchSync(simulate: SimulateMode = 'live'): Promise<SyncResult> {
  // ... mock handling ...
  try {
    const res = await fetch(API_URL);
    if (!res.ok) return { ok: false, status: res.status };
    const json = await res.json();
    return { ok: true, data: json };
  } catch {
    return { ok: false, status: 0 };
  }
}
```

**Type Definition Pattern** (lines 1-22):
```typescript
import type { SyncApiData } from '../lib/mockData';
export type SimulateMode = 'live' | '200' | '400' | '500' | '502';
export type SyncResult =
  | { ok: true; data: { data: { sync_approval: SyncApiData['sync_approval'] } } }
  | { ok: false; status: number };
```

---

### `src/lib/mockData.ts` (model, static-data)

**Analog:** `src/lib/mockData.ts` (existing)

**Interface Definition Pattern** (lines 3-13):
```typescript
export interface Integration {
  id: string;
  name: string;
  category: string;
  status: IntegrationStatus;
  conflicts: number;
  lastSync: string;
  version: string;
  records: number;
  errorMsg?: string;
}
```

**Data Constant Pattern** (lines 72-79):
```typescript
export const INTEGRATIONS_V2: Integration[] = [
  { id: 'hubspot',    name: 'HubSpot',    category: 'CRM',          status: 'conflict', conflicts: 3, lastSync: '15 min ago',  version: 'v0.89', records: 892  },
  // ...
];
```

---

### `src/index.css` (style, style-definition)

**Analog:** `src/index.css` (existing)

**Tailwind Base Pattern** (modified based on RESEARCH.md):
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 210 40% 98%;
    --foreground: 222.2 84% 4.9%;
    /* ... Stripe-inspired tokens ... */
  }
}

@layer base {
  body {
    font-family: 'Inter', -apple-system, sans-serif;
    font-feature-settings: "ss01" 1;
    -webkit-font-smoothing: antialiased;
  }
}
```

---

### `vite.config.ts` (config, build-config)

**Analog:** `vite.config.ts` (existing)

**Vite Config Pattern** (lines 1-7):
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
```

**Refined Path Alias Pattern** (from RESEARCH.md):
```typescript
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig({
  plugins: [react(), tsconfigPaths()],
})
```

---

## Shared Patterns

### Strict Typing
**Apply to:** `src/lib/mockData.ts`, `src/api/sync.ts`
**Pattern:** Eliminate all `any` types, use exhaustive union types for status and modes.
```typescript
export type IntegrationStatus = 'synced' | 'syncing' | 'conflict' | 'error';
```

### CSS Variable Mapping
**Apply to:** `index.css` and `tailwind.config.ts`
**Source:** RESEARCH.md Pattern 1
```typescript
// tailwind.config.ts
export default {
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        primary: "var(--primary)",
      }
    }
  }
}
```

### Shadcn Utility (`cn`)
**Apply to:** `src/lib/utils.ts`
**Source:** Standard Shadcn pattern (required for SETUP-03)
```typescript
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

## No Analog Found

Files with no close match in the codebase (planner should use RESEARCH.md patterns instead):

| File | Role | Data Flow | Reason |
|------|------|-----------|--------|
| `components.json` | config | tool-config | First time configuring Shadcn UI in this project |
| `tailwind.config.ts` | config | transform | Tailwind is being introduced in this phase |

## Metadata

**Analog search scope:** `src/`, root directory
**Files scanned:** 15
**Pattern extraction date:** 2026-04-18
