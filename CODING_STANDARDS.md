# Sync Panel — Coding Standards

> This document is the **authoritative standard** for all code in this repo.
> When in doubt: read this. When reviewing: enforce this.

---

## 1. Styling — Tailwind First

### Rule: Use Tailwind classes for all static styles.

❌ **Wrong — inline style for static values:**
```tsx
<div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px' }}>
```

✅ **Correct — Tailwind utility classes:**
```tsx
<div className="flex items-center gap-2 px-4 py-3">
```

### When `style={{…}}` IS allowed (mandatory tagging)

Only use `style={{…}}` when the value **cannot** be expressed as a static Tailwind class. You MUST tag the `style` prop with `// dynamic: [reason]`.

| Case | Example | Reason |
|------|---------|--------|
| Runtime-computed pixel values from props | `style={{ width: size }}` | `size` is a JS number prop |
| Dynamic color variables from a config record | `style={{ background: c.accentBg }}` | Color is error-code-specific at runtime |
| CSS custom property injection | `style={{ '--progress': pct }}` | No Tailwind equivalent |
| SVG attributes | `stroke={color}` `strokeWidth={2}` | These are XML attributes, not CSS |

Always add a comment explaining why:
```tsx
<div style={{ width: sidebarWidth }} // dynamic: user-controlled resize prop>
```

### Conditional classes → use `cn()`

```tsx
import { cn } from '@/lib/utils';

<button className={cn(
  'px-3 py-1.5 rounded-sm text-sm font-medium transition-all',
  isActive ? 'bg-primary-light text-primary' : 'text-body hover:bg-slate-50'
)}>
```

### Hover states → Tailwind `hover:` prefix

Never manage hover state with `useState` for simple visual changes:
```tsx
// ✅ Correct
<div className="bg-transparent hover:bg-primary-light transition-colors">
```

---

## 2. Design Tokens — Always via Tailwind Classes

Token values live in `tailwind.config.ts` → `src/index.css` CSS variables → Tailwind utilities.
Use the class name, not the raw hex.

| Value | ✅ Use |
|-------|--------|
| Primary color | `text-primary` / `bg-primary` |
| Navy | `text-navy` / `bg-navy` |
| Success | `text-success` / `bg-success` |
| Body text | `text-body` |
| Border | `border-border` |
| Shadow sm | `shadow-sm` |
| Border radius md | `rounded-md` |

`src/lib/tokens.ts` (`T`) is kept for:
- SVG `stroke`/`fill` prop values.
- Truly dynamic inline styles where a class is insufficient.

---

## 3. Component API — `className` not `style`

Public-facing components must accept `className?: string`, not `style?: React.CSSProperties`, for customization:

```tsx
interface ButtonProps {
  className?: string;
}
export function Button({ className }: ButtonProps) {
  return <button className={cn('base-classes', className)} />;
}
```

---

## 4. File Organization

```
src/
  components/ui/       # Shared UI primitives (shadicn-style)
  features/            # Domain-specific logic & components
    detail/
    integrations/
    review/
    audit/
  hooks/               # React Query & domain hooks
  lib/                 # Utils, Tokens, Mock Data
```

---

## 5. Enforcement

- `npx tsc --noEmit` must pass.
- `npx eslint src` must pass with zero warnings on inline styles.
