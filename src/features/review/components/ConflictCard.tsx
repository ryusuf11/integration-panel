import type { ReviewItem } from '@/api/types';
import { cn } from '@/lib/utils';

interface ConflictCardProps {
  item: ReviewItem;
  readonly?: boolean;
  onResolve: (id: string, resolution: 'keep' | 'accept') => void;
}

export function ConflictCard({ item, readonly, onResolve }: ConflictCardProps) {
  const resolved = item.resolution !== null;

  return (
    <div
      className={cn(
        'rounded-lg border p-5 transition-all shadow-sm',
        resolved ? 'border-border bg-white' : 'border-warning-border bg-[#fffcf5]'
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-warning bg-warning-border/50 px-1.5 py-0.5 rounded-sm">
              Conflict
            </span>
            <span className="text-[14px] font-semibold text-navy">{item.label}</span>
          </div>
        </div>
        {resolved && (
          <span className="text-[11px] font-semibold text-[#1e8b4e] bg-[#e1ecd9] border border-[#d2e2c8] rounded-[20px] px-2 py-0.5 flex items-center gap-1 shadow-sm">
            ✓ Resolved
          </span>
        )}
      </div>

      {item.warning && (
        <div className="text-[12px] text-warning bg-warning-bg border border-warning-border rounded-md px-3 py-2 mb-4 flex items-start gap-2 shadow-[0_2px_4px_rgba(251,191,36,0.1)]">
          <span className="mt-0.5">⚠</span>
          <span className="leading-relaxed">{item.warning}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ValueCard
          label="Your System"
          value={item.currentValue}
          chosen={item.resolution === 'keep'}
          readonly={readonly}
          onClick={() => !readonly && onResolve(item.id, 'keep')}
        />
        <ValueCard
          label={item.source}
          value={item.newValue}
          chosen={item.resolution === 'accept'}
          readonly={readonly}
          onClick={() => !readonly && onResolve(item.id, 'accept')}
        />
      </div>

      {readonly && item.resolvedBy && (
        <div className="mt-4 pt-3 border-t border-border/50 text-[12px] text-muted flex items-center gap-2">
          <span>
            Resolved by <span className="font-medium text-navy">{item.resolvedBy}</span>
          </span>
          {item.note && <span className="italic text-body/80">&quot;{item.note}&quot;</span>}
        </div>
      )}
    </div>
  );
}

function ValueCard({
  label,
  value,
  chosen,
  readonly,
  onClick,
}: {
  label: string;
  value: string;
  chosen: boolean;
  readonly?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      disabled={readonly}
      className={cn(
        'text-left flex flex-col gap-2 p-4 rounded-md border transition-all duration-200 relative overflow-hidden',
        'cursor-pointer disabled:cursor-default',
        chosen
          ? 'border-primary bg-primary/5 shadow-[0_2px_12px_rgba(83,58,253,0.12)] -translate-y-[1px]'
          : readonly
          ? 'border-border bg-white'
          : 'border-border bg-white hover:border-body/40 hover:bg-[#fafafc]'
      )}
    >
      <div className="text-[11px] font-bold text-muted uppercase tracking-[0.05em]">{label}</div>
      <div className="text-[14px] font-medium text-navy break-all">{value}</div>
      {chosen && !readonly && (
        <div className="absolute top-0 right-0 border-b-[24px] border-l-[24px] border-b-transparent border-l-transparent border-t-[24px] border-r-[24px] border-t-primary border-r-primary flex">
          <svg
            className="absolute -top-4 -right-4 text-white w-3 h-3"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
      )}
    </button>
  );
}
