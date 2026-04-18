import { useEffect } from 'react';

import { T } from '../lib/tokens';

interface ToastProps {
  msg: string;
  type: 'success' | 'error';
  onClose: () => void;
}

export function Toast({ msg, type, onClose }: ToastProps) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose]);

  const bg = type === 'error' ? T.error : T.navy;

  return (
    <div style={{
      position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
      zIndex: 9999, background: bg, color: '#fff',
      borderRadius: T.r.md, padding: '12px 20px',
      fontSize: 13, fontFamily: T.font, fontWeight: 500,
      boxShadow: T.shadow.lg, display: 'flex', gap: 10, alignItems: 'center',
      animation: 'slideup 0.2s ease', whiteSpace: 'nowrap',
    }}>
      {type === 'error' ? '⚠' : '✓'} {msg}
      <button onClick={onClose} style={{
        background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)',
        cursor: 'pointer', marginLeft: 4, fontSize: 16, lineHeight: 1,
      }}>×</button>
    </div>
  );
}
