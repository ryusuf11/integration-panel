import type { ReadonlyEventMeta } from '@/api/types';
import { MiniSpinner } from '@/components/ui/mini-spinner';
import { cn } from '@/lib/utils';

interface ReviewHeaderProps {
  source: string;
  readonly?: boolean;
  readonlyMeta?: ReadonlyEventMeta;
  unresolvedCount: number;
  totalToApply: number;
  canApply: boolean;
  isApplying?: boolean;
  onApply: (total: number) => void;
  onCancel: () => void;
}

export function ReviewHeader({
  source,
  readonly,
  readonlyMeta,
  unresolvedCount,
  totalToApply,
  canApply,
  isApplying,
  onApply,
  onCancel,
}: ReviewHeaderProps) {
  return (
    <>
      {/* Top bar sticky */}
      <div className="sticky top-0 z-50 bg-white border-b border-border px-4 sm:px-6 h-[52px] flex items-center justify-between shadow-[0_4px_16px_rgba(53,49,253,0.04)]">
        <div className="flex items-center gap-2">
          <button
            onClick={onCancel}
            className="text-[13px] font-medium text-primary border-none bg-transparent cursor-pointer flex items-center gap-1.5 hover:opacity-70 transition-opacity"
          >
            ← {readonly ? 'Close' : <span className="hidden sm:inline">Back</span>}
          </button>
          <div className="text-[13px] font-semibold text-navy truncate px-2">
            {readonly ? (readonlyMeta?.title ?? 'Historical Snapshot') : (
              <>
                {source}<span className="hidden sm:inline"> — review changes</span>
              </>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          {!readonly && (
            <button
              onClick={() => onApply(totalToApply)}
              disabled={!canApply || isApplying}
              className={cn(
                'text-[13px] font-semibold px-3 sm:px-4 py-1 sm:py-1.5 rounded-sm border-none transition-all cursor-pointer flex items-center gap-2',
                canApply && !isApplying
                  ? 'bg-primary text-white hover:bg-primary-hover shadow-[0_2px_8px_rgba(83,58,253,0.25)]'
                  : 'bg-background text-muted cursor-not-allowed border border-border'
              )}
            >
              {isApplying ? (
                <>
                  <MiniSpinner size={14} color="currentColor" />
                  Applying...
                </>
              ) : (
                `Apply ${totalToApply > 0 ? `${totalToApply} change${totalToApply !== 1 ? 's' : ''}` : 'changes'}`
              )}
            </button>
          )}
        </div>
      </div>

      {/* Hero Header */}
      <div className="app-container py-6 sm:py-8 flex flex-col gap-6 sm:gap-10">

      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl sm:text-[24px] font-bold text-navy tracking-[-0.025em] m-0">
            {readonly ? readonlyMeta?.title ?? 'Sync Review' : `Review: ${source}`}
          </h1>
          {readonly && readonlyMeta && (
            <div className="mt-2 text-[13px] text-muted flex items-center gap-3">
              <span className="flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                {readonlyMeta.ts}
              </span>
              <span>·</span>
              <span className="font-mono text-xs bg-muted/10 px-1.5 py-0.5 rounded">{readonlyMeta.version}</span>
            </div>
          )}
          {!readonly && (
            <p className="text-sm text-body mt-2 max-w-[500px]">
              {unresolvedCount > 0
                ? `${unresolvedCount} conflict${unresolvedCount !== 1 ? 's' : ''} requires manual intervention.`
                : 'Review the chronological changes detected from the payload and apply them to your database.'}
            </p>
          )}
        </div>
        
        {readonly && (
          <div className="px-3 py-1.5 text-xs font-semibold text-primary bg-primary-light border border-primary/20 rounded-md shadow-sm">
            Read-Only
          </div>
        )}
      </div>
      </div>
    </>
  );
}
