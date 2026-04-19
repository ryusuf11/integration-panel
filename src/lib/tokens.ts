// Design token bridge — DS2 palette (Claude Design handoff)
// Use Tailwind classes (text-primary, bg-primary-light, etc.) for className-able elements.
// T is kept for: SVG stroke/fill attributes, and genuinely dynamic runtime style values.
export const T = {
  purple:        '#0369a1',
  purpleHover:   '#0284c7',
  purpleLight:   'rgba(3,105,161,0.06)',
  purpleBorder:  '#bae6fd',
  navy:          '#0f172a',
  label:         '#334155',
  body:          '#64748b',
  muted:         '#94a3b8',
  border:        '#e2e8f0',
  borderHover:   '#cbd5e1',
  bg:            '#f8fafc',
  white:         '#ffffff',
  success:       '#16a34a',
  successBg:     'rgba(22,163,74,0.08)',
  successBorder: 'rgba(22,163,74,0.2)',
  error:         '#dc2626',
  errorBg:       'rgba(220,38,38,0.06)',
  errorBorder:   'rgba(220,38,38,0.18)',
  warning:       '#d97706',
  warningBg:     'rgba(217,119,6,0.07)',
  warningBorder: 'rgba(217,119,6,0.2)',
  syncing:       '#0369a1',
  syncingBg:     'rgba(3,105,161,0.07)',
  syncingBorder: 'rgba(3,105,161,0.2)',
  font:          "'Plus Jakarta Sans', -apple-system, sans-serif",
  mono:          "'JetBrains Mono', monospace",
  shadow: {
    xs: '0 1px 3px rgba(15,23,42,0.06)',
    sm: '0 2px 8px rgba(15,23,42,0.08)',
    md: '0 8px 24px rgba(15,23,42,0.10)',
    lg: '0 20px 48px rgba(15,23,42,0.12)',
  },
  r: { sm: '6px', md: '10px', lg: '14px', xl: '18px' },
} as const;

export type TToken = typeof T;
