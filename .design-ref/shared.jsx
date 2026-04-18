
// v2 shared — stripped-down tokens + primitives

const DS2 = {
  purple: '#0369a1',
  purpleHover: '#0284c7',
  purpleLight: 'rgba(3,105,161,0.06)',
  purpleBorder: '#bae6fd',
  navy: '#0f172a',
  label: '#334155',
  body: '#64748b',
  muted: '#94a3b8',
  border: '#e2e8f0',
  borderHover: '#cbd5e1',
  bg: '#f8fafc',
  white: '#ffffff',
  success: '#16a34a',
  successBg: 'rgba(22,163,74,0.08)',
  successBorder: 'rgba(22,163,74,0.2)',
  error: '#dc2626',
  errorBg: 'rgba(220,38,38,0.06)',
  errorBorder: 'rgba(220,38,38,0.18)',
  warning: '#d97706',
  warningBg: 'rgba(217,119,6,0.07)',
  warningBorder: 'rgba(217,119,6,0.2)',
  syncing: '#0369a1',
  syncingBg: 'rgba(3,105,161,0.07)',
  syncingBorder: 'rgba(3,105,161,0.2)',
  font: "'Plus Jakarta Sans', -apple-system, sans-serif",
  mono: "'JetBrains Mono', monospace",
  shadow: {
    xs: '0 1px 3px rgba(15,23,42,0.06)',
    sm: '0 2px 8px rgba(15,23,42,0.08)',
    md: '0 8px 24px rgba(15,23,42,0.1)',
    lg: '0 20px 48px rgba(15,23,42,0.12)',
  },
  r: { sm: '6px', md: '10px', lg: '14px', xl: '18px' },
};

function Btn({ children, variant='primary', size='md', onClick, disabled, loading, full, style={} }) {
  const [hov, setHov] = React.useState(false);
  const sz = {
    sm: { fs: 12, p: '6px 14px', gap: 5 },
    md: { fs: 14, p: '9px 18px', gap: 7 },
    lg: { fs: 15, p: '11px 24px', gap: 8 }
  }[size];
  const variants = {
    primary: {
      bg: hov ? DS2.purpleHover : DS2.purple, color: '#fff', border: 'none',
      boxShadow: hov ? `0 4px 12px rgba(3,105,161,0.35)` : `0 1px 3px rgba(3,105,161,0.2)`,
    },
    ghost: {
      bg: hov ? DS2.purpleLight : 'transparent', color: DS2.purple,
      border: `1px solid ${hov ? DS2.purple : DS2.purpleBorder}`,
    },
    neutral: {
      bg: hov ? '#f1f5f9' : DS2.white, color: DS2.label,
      border: `1px solid ${hov ? DS2.borderHover : DS2.border}`,
    },
    danger: { bg: hov ? '#b91c1c' : DS2.error, color: '#fff', border: 'none' },
  };
  const v = variants[variant] || variants.neutral;
  return (
    <button
      disabled={disabled || loading} onClick={onClick}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        fontFamily: DS2.font, fontSize: sz.fs, fontWeight: 500,
        padding: sz.p, borderRadius: DS2.r.sm, cursor: disabled ? 'not-allowed' : 'pointer',
        display: 'inline-flex', alignItems: 'center', gap: sz.gap, lineHeight: 1,
        opacity: disabled ? 0.4 : 1, transition: 'all 0.13s ease',
        width: full ? '100%' : undefined, justifyContent: full ? 'center' : undefined,
        letterSpacing: '-0.01em',
        ...v, ...style,
      }}
    >
      {loading && <MiniSpinner />}
      {children}
    </button>
  );
}

function MiniSpinner({ color = 'currentColor', size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <circle cx="12" cy="12" r="10" stroke={color} strokeOpacity="0.25" strokeWidth="3" />
      <path d="M12 2a10 10 0 0110 10" stroke={color} strokeWidth="3" strokeLinecap="round">
        <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="0.75s" repeatCount="indefinite" />
      </path>
    </svg>
  );
}

function StatusPill({ status, compact }) {
  const map = {
    synced:   { label: 'Synced',   dot: DS2.success, bg: DS2.successBg,  text: DS2.success,  border: DS2.successBorder },
    syncing:  { label: 'Syncing',  dot: DS2.syncing, bg: DS2.syncingBg,  text: DS2.syncing,  border: DS2.syncingBorder,  pulse: true },
    conflict: { label: 'Conflict', dot: DS2.warning, bg: DS2.warningBg,  text: DS2.warning,  border: DS2.warningBorder },
    error:    { label: 'Error',    dot: DS2.error,   bg: DS2.errorBg,    text: DS2.error,    border: DS2.errorBorder },
  };
  const c = map[status] || map.synced;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      background: c.bg, color: c.text, border: `1px solid ${c.border}`,
      borderRadius: '20px', padding: compact ? '2px 8px' : '3px 10px',
      fontSize: compact ? 11 : 12, fontWeight: 500, lineHeight: 1.4,
    }}>
      <span style={{
        width: compact ? 5 : 6, height: compact ? 5 : 6, borderRadius: '50%',
        background: c.dot, flexShrink: 0,
        animation: c.pulse ? 'v2-pulse 1.4s ease-in-out infinite' : 'none',
      }} />
      {c.label}
    </span>
  );
}

function IntLogo({ name, size = 36 }) {
  const map = {
    Salesforce: '#00A1E0', HubSpot: '#FF7A59', Stripe: '#635BFF',
    Slack: '#4A154B', Notion: '#191919', Intercom: '#1F8DED',
  };
  const bg = map[name] || DS2.navy;
  const abbr = name.slice(0, 2).toUpperCase();
  return (
    <div style={{
      width: size, height: size, borderRadius: '10px', background: bg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: '#fff', fontSize: size * 0.31, fontWeight: 700,
      letterSpacing: '-0.02em', flexShrink: 0, fontFamily: DS2.font,
    }}>{abbr}</div>
  );
}

function Toast2({ msg, type, onClose }) {
  React.useEffect(() => { const t = setTimeout(onClose, 4000); return () => clearTimeout(t); }, []);
  const bg = type === 'error' ? DS2.error : DS2.navy;
  return (
    <div style={{
      position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
      zIndex: 9999, background: bg, color: '#fff',
      borderRadius: DS2.r.md, padding: '12px 20px',
      fontSize: 13, fontFamily: DS2.font, fontWeight: 500,
      boxShadow: DS2.shadow.lg, display: 'flex', gap: 10, alignItems: 'center',
      animation: 'v2-slideup 0.2s ease', whiteSpace: 'nowrap',
    }}>
      {type === 'error' ? '⚠' : '✓'} {msg}
      <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', marginLeft: 4, fontSize: 16, lineHeight: 1 }}>×</button>
    </div>
  );
}

Object.assign(window, { DS2, Btn, MiniSpinner, StatusPill, IntLogo, Toast2 });
