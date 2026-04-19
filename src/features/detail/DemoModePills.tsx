import { T } from '@/lib/tokens';

export type SimulateMode = '200' | '400' | '500' | '502' | 'live';

interface DemoModePillsProps {
  value: SimulateMode;
  onChange: (mode: SimulateMode) => void;
}

export function DemoModePills({ value, onChange }: DemoModePillsProps) {
  const options: { label: string; mode: SimulateMode }[] = [
    { label: 'live', mode: 'live' },
    { label: '200 ✓', mode: '200' },
    { label: '4xx 🔑', mode: '400' },
    { label: '500 ⚙️', mode: '500' },
    { label: '502 🔌', mode: '502' }
  ];

  return (
    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
      <span style={{ fontSize: 11, fontWeight: 600, color: T.muted, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        Demo Mode:
      </span>
      <div style={{ display: 'flex', background: T.bg, padding: 2, borderRadius: T.r.md, border: `1px solid ${T.border}` }}>
        {options.map((opt) => {
          const isActive = value === opt.mode;
          return (
            <button
              key={opt.mode}
              onClick={() => onChange(opt.mode)}
              style={{
                background: isActive ? T.white : 'transparent',
                color: isActive ? T.navy : T.body,
                border: 'none',
                boxShadow: isActive ? T.shadow.xs : 'none',
                borderRadius: '4px',
                padding: '4px 8px',
                fontSize: 12,
                fontWeight: isActive ? 600 : 400,
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
