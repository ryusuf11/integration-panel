import { cn } from '@/lib/utils';
import { REVIEWABLE_EVENT_IDS } from '@/lib/mockData';
import type { HistoryEvent } from '@/api/types';

interface HistorySectionProps {
  history: HistoryEvent[];
  onOpenHistoryReview?: (eventId: string) => void;
}

export function HistorySection({
  history,
  onOpenHistoryReview,
}: HistorySectionProps) {
  if (history.length === 0) return null;

  return (
    <section>
      <div className="text-[11px] font-semibold text-muted uppercase tracking-[0.05em] mb-3">
        Sync History
      </div>
      <div className="flex flex-col gap-2">
        {history.map((evt) => {
          const isViewable = REVIEWABLE_EVENT_IDS.has(evt.id);
          return (
            <button
              key={evt.id}
              onClick={() => isViewable && onOpenHistoryReview?.(evt.id)}
              disabled={!isViewable}
              className={cn(
                'flex items-center justify-between w-full text-left px-4 py-3',
                'rounded-sm border border-border bg-background',
                'transition-all text-[13px]',
                isViewable
                  ? 'cursor-pointer hover:border-border-hover hover:bg-white'
                  : 'cursor-default'
              )}
            >
              <div className="flex items-center gap-2">
                <StatusDot status={evt.status} />
                <div>
                  <div className="font-medium text-navy">{evt.label}</div>
                  <div className="text-[11px] text-muted mt-0.5">
                    {evt.ts} · {evt.version}
                  </div>
                </div>
              </div>
              {isViewable && <span className="text-[11px] font-medium text-primary shrink-0">View →</span>}
            </button>
          );
        })}
      </div>
    </section>
  );
}

function StatusDot({ status }: { status: string }) {
  const colorMap: Record<string, string> = {
    synced: 'bg-success',
    conflict: 'bg-warning',
    error: 'bg-error',
    syncing: 'bg-syncing animate-v2-pulse',
  };
  return (
    <span
      className={cn('w-2 h-2 rounded-full shrink-0', colorMap[status] ?? 'bg-muted')}
    />
  );
}
