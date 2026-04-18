import type { SimulateMode } from '../../api/sync';
import { T } from '../../lib/tokens';

interface DemoModePillsProps {
  simulateMode: SimulateMode;
  onChange: (mode: SimulateMode) => void;
}

const MODES: Array<{ code: SimulateMode; label: string }> = [
  { code: 'live', label: '🌐 Live' },
  { code: '200',  label: '200 ✓' },
  { code: '400',  label: '4xx 🔑' },
  { code: '500',  label: '500 ⚙️' },
  { code: '502',  label: '502 🔌' },
];

export function DemoModePills({ simulateMode, onChange }: DemoModePillsProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
      <span style={{
        fontSize: 10, fontWeight: 600, textTransform: 'uppercase',
        letterSpacing: '0.07em', color: T.muted, marginRight: 4,
      }}>Demo</span>
      {MODES.map(m => {
        const active = simulateMode === m.code;
        return (
          <button
            key={m.code}
            onClick={() => onChange(m.code)}
            style={{
              fontFamily: T.font, fontSize: 11, padding: '3px 8px',
              borderRadius: T.r.sm,
              border: `1px solid ${active ? T.purple : T.border}`,
              background: active ? T.purple : 'transparent',
              color: active ? '#fff' : T.body,
              cursor: 'pointer', transition: 'all 0.12s', fontWeight: 500,
            }}
          >
            {m.label}
          </button>
        );
      })}
    </div>
  );
}
