import { useState } from 'react';

import { T } from '../lib/tokens';
import { MiniSpinner } from './MiniSpinner';

type BtnVariant = 'primary' | 'ghost' | 'neutral' | 'danger';
type BtnSize = 'sm' | 'md' | 'lg';

interface BtnProps {
  children: React.ReactNode;
  variant?: BtnVariant;
  size?: BtnSize;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  full?: boolean;
  style?: React.CSSProperties;
  type?: 'button' | 'submit' | 'reset';
}

export function Btn({ children, variant = 'primary', size = 'md', onClick, disabled, loading, full, style = {}, type = 'button' }: BtnProps) {
  const [hov, setHov] = useState(false);

  const sz = {
    sm: { fs: 12, p: '6px 14px', gap: 5 },
    md: { fs: 14, p: '9px 18px', gap: 7 },
    lg: { fs: 15, p: '11px 24px', gap: 8 },
  }[size];

  const variants: Record<BtnVariant, React.CSSProperties> = {
    primary: {
      background: hov ? T.purpleHover : T.purple,
      color: '#fff',
      border: 'none',
      boxShadow: hov ? `0 4px 12px rgba(83,58,253,0.35)` : `0 1px 3px rgba(83,58,253,0.2)`,
    },
    ghost: {
      background: hov ? T.purpleLight : 'transparent',
      color: T.purple,
      border: `1px solid ${hov ? T.purple : T.purpleBorder}`,
    },
    neutral: {
      background: hov ? '#f1f5f9' : T.white,
      color: T.label,
      border: `1px solid ${hov ? T.borderHover : T.border}`,
    },
    danger: {
      background: hov ? '#b91c1c' : T.error,
      color: '#fff',
      border: 'none',
    },
  };

  const v = variants[variant];

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        fontFamily: T.font,
        fontSize: sz.fs,
        fontWeight: 500,
        padding: sz.p,
        borderRadius: T.r.sm,
        cursor: disabled ? 'not-allowed' : 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        gap: sz.gap,
        lineHeight: 1,
        opacity: disabled ? 0.4 : 1,
        transition: 'all 0.13s ease',
        width: full ? '100%' : undefined,
        justifyContent: full ? 'center' : undefined,
        letterSpacing: '-0.01em',
        ...v,
        ...style,
      }}
    >
      {loading && <MiniSpinner />}
      {children}
    </button>
  );
}
