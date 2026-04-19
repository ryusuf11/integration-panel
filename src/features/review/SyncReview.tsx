import type { ReadonlyEventMeta, ReviewItem } from '@/api/types';
import { MiniSpinner } from '@/components/ui/mini-spinner';
import { cn } from '@/lib/utils';

import { ChangeRow } from './components/ChangeRow';
import { ConflictCard } from './components/ConflictCard';
import { ReviewHeader } from './components/ReviewHeader';
import { TimelineRow } from './components/TimelineRow';
import { useSyncReview } from './hooks/useSyncReview';

interface SyncReviewProps {
  items: ReviewItem[];
  source: string;
  readonly?: boolean;
  readonlyMeta?: ReadonlyEventMeta;
  isApplying?: boolean;
  onApply: (total: number) => void;
  onCancel: () => void;
}

export function SyncReview({
  items: initialItems,
  source,
  readonly,
  readonlyMeta,
  isApplying,
  onApply,
  onCancel,
}: SyncReviewProps) {
  const {
    groupedItems,
    unresolvedCount,
    totalToApply,
    canApply,
    toggleSelected,
    resolveConflict,
    items,
  } = useSyncReview({ initialItems, readonly });

  return (
    <div className="min-h-screen bg-background font-sans">
      <ReviewHeader
        source={source}
        readonly={readonly}
        readonlyMeta={readonlyMeta}
        unresolvedCount={unresolvedCount}
        totalToApply={totalToApply}
        canApply={canApply}
        isApplying={isApplying}
        onApply={onApply}
        onCancel={onCancel}
      />

      <div className="app-container py-8 flex flex-col gap-10">
        {/* Header (Hero section) is part of ReviewHeader */}

        {/* Empty state */}
        {items.length === 0 && (
          <div className="animate-in fade-in duration-300">
            <h2 className="text-[14px] font-bold text-navy border-b border-border pb-2 uppercase tracking-[0.04em]">
              Changes
            </h2>
            <div className="text-center py-20 text-muted text-sm border-2 border-dashed border-border rounded-xl mt-4">
              No changes detected in the payload.
            </div>
          </div>
        )}

        {/* Grouped Changes */}
        {Object.entries(groupedItems).map(([groupName, fieldsMap]) => (
          <div key={groupName} className="flex flex-col gap-4 animate-in fade-in duration-300">
            <h2 className="text-[14px] font-bold text-navy border-b border-border pb-2 uppercase tracking-[0.04em]">
              {groupName}
            </h2>

            <div className="flex flex-col gap-3">
              {Object.entries(fieldsMap).map(([fieldLabel, fieldItems]) => {
                // Single field update
                if (fieldItems.length === 1) {
                  const item = fieldItems[0];
                  if (item.type === 'conflict') {
                    return (
                      <ConflictCard
                        key={item.id}
                        item={item}
                        readonly={readonly}
                        onResolve={resolveConflict}
                      />
                    );
                  }
                  return (
                    <ChangeRow
                      key={item.id}
                      item={item}
                      readonly={readonly}
                      onToggle={toggleSelected}
                    />
                  );
                }

                // Repeated field updates (timeline/versioning view)
                return (
                  <TimelineRow
                    key={`${groupName}-${fieldLabel}`}
                    fieldLabel={fieldLabel}
                    items={fieldItems}
                    readonly={readonly}
                    onToggle={toggleSelected}
                    onResolve={resolveConflict}
                  />
                );
              })}
            </div>
          </div>
        ))}

        {/* Apply bar (bottom) */}
        {!readonly && items.length > 0 && (
          <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={onCancel}
              className="text-[13px] text-body font-medium border-none bg-transparent cursor-pointer hover:text-navy transition-colors order-2 sm:order-1"
            >
              Cancel
            </button>
            <button
              onClick={() => onApply(totalToApply)}
              disabled={!canApply || isApplying}
              className={cn(
                'text-[14px] font-semibold px-8 py-3 rounded-md border-none transition-all flex items-center justify-center gap-2 w-full sm:w-auto order-1 sm:order-2',
                canApply && !isApplying
                  ? 'bg-primary text-white cursor-pointer hover:bg-primary-hover shadow-[0_4px_14px_rgba(83,58,253,0.3)] hover:-translate-y-[1px]'
                  : 'bg-background border border-border text-muted cursor-not-allowed'
              )}
            >
              {isApplying ? (
                <>
                  <MiniSpinner size={16} color="currentColor" />
                  Applying changes...
                </>
              ) : canApply ? (
                <>
                  Apply {totalToApply} change{totalToApply !== 1 ? 's' : ''} <span>→</span>
                </>
              ) : (
                `Resolve ${unresolvedCount} conflict${unresolvedCount !== 1 ? 's' : ''} first`
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
