import { cn } from '@/lib/utils';

export type SimulateMode = '200' | '400' | '500' | '502' | 'live';

interface DemoModePillsProps {
  value: SimulateMode;
  onChange: (mode: SimulateMode) => void;
}

const OPTIONS: { label: string; mode: SimulateMode }[] = [
  { label: 'live',    mode: 'live' },
  { label: '200 ✓',  mode: '200' },
  { label: '4xx 🔑', mode: '400' },
  { label: '500 ⚙️', mode: '500' },
  { label: '502 🔌', mode: '502' },
];

export function DemoModePills({ value, onChange }: DemoModePillsProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[11px] font-semibold text-muted uppercase tracking-[0.05em]">
        Demo:
      </span>
      <div className="flex bg-background border border-border rounded-md p-0.5 gap-0.5">
        {OPTIONS.map(opt => (
          <button
            key={opt.mode}
            onClick={() => onChange(opt.mode)}
            className={cn(
              'px-2 py-1 rounded-sm text-xs border-none cursor-pointer transition-all duration-120',
              value === opt.mode
                ? 'bg-white text-navy font-semibold shadow-xs'
                : 'bg-transparent text-body font-normal hover:bg-white/60'
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
