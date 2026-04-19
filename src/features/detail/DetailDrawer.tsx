import { useState } from 'react';
import { cn } from '@/lib/utils';
import { T } from '@/lib/tokens';
import type { Integration, ReviewItem, DrawerErrorState } from '@/api/types';
import { MiniSpinner } from '@/components/MiniSpinner';
import { StatusPill } from '@/components/shared/StatusPill';
import { IntLogo } from '@/components/shared/IntLogo';
import { DemoModePills } from './DemoModePills';
import type { SimulateMode } from './DemoModePills';
import { useSyncMutation } from '@/hooks/useSyncMutation';
import { HISTORY_V2, READONLY_EVENTS } from '@/lib/mockData';

interface DetailDrawerProps {
  integration: Integration;
  onClose: () => void;
  onResolveConflicts?: () => void;
  onOpenHistoryReview?: (eventId: string) => void;
  onReviewFromSync?: (items: ReviewItem[], source: string) => void;
  drawerError?: DrawerErrorState;
  onSetDrawerError?: (err: DrawerErrorState) => void;
  isLoading?: boolean;
}

export function DetailDrawer({
  integration,
  onClose,
  onResolveConflicts,
  onOpenHistoryReview,
  drawerError,
  isLoading = false,
}: DetailDrawerProps) {
  const [simulateMode, setSimulateMode] = useState<SimulateMode>('live');
  const { mutate, isPending } = useSyncMutation(integration.id);

  const handleSync = () => {
    mutate({ mode: simulateMode });
  };

  const history = HISTORY_V2[integration.id] ?? [];
  const hasReviewableHistory = history.some(h => READONLY_EVENTS[h.id]);

  const meta: [string, string][] = [
    ['Category',   integration.category],
    ['Version',    integration.version],
    ['Records',    String(integration.records)],
    ['Last Sync',  integration.lastSync],
  ];

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[200] bg-navy/20 backdrop-blur-[2px] animate-v2-fadein"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div
        className={cn(
          'fixed right-0 top-0 z-[201] w-[480px] h-screen bg-white border-l border-border shadow-lg',
          'flex flex-col overflow-y-auto animate-v2-slidein'
        )}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <button
            onClick={onClose}
            className="text-[13px] font-medium text-primary border-none bg-transparent cursor-pointer flex items-center gap-1.5 hover:opacity-70 transition-opacity"
            aria-label="Back to Integrations"
          >
            ← Back to Integrations
          </button>
          <DemoModePills value={simulateMode} onChange={setSimulateMode} />
        </div>

        <div className="flex-1 flex flex-col gap-6 px-6 py-6">
          {isLoading ? (
            <SkeletonLoader />
          ) : (
            <>
              {/* Integration identity */}
              <div className="flex items-center gap-4">
                <IntLogo name={integration.name} size={48} />
                <div>
                  <h2 className="text-[22px] font-bold text-navy tracking-[-0.03em] m-0">
                    {integration.name}
                  </h2>
                  <div className="flex items-center gap-2 mt-1">
                    <StatusPill status={integration.status} />
                    <span className="text-[11px] text-muted">{integration.lastSync}</span>
                  </div>
                </div>
              </div>

              {/* Error banner */}
              {drawerError && (
                <div className="bg-error-bg border border-error-border rounded-sm px-4 py-3 text-sm text-error">
                  <span className="font-semibold">Error {drawerError.code}</span> — {drawerError.msg}
                </div>
              )}

              {/* Integration error */}
              {integration.status === 'error' && integration.errorMsg && !drawerError && (
                <div className="bg-error-bg border border-error-border rounded-sm px-4 py-3 text-sm text-error">
                  {integration.errorMsg}
                </div>
              )}

              {/* Conflict prompt */}
              {integration.status === 'conflict' && (
                <div className="bg-warning-bg border border-warning-border rounded-md px-4 py-4">
                  <div className="text-[13px] font-semibold text-navy mb-1">
                    {integration.conflicts} field{integration.conflicts !== 1 ? 's' : ''} need your decision
                  </div>
                  <p className="text-xs text-body m-0 mb-3">
                    These fields differ between your system and {integration.name}. Review them to continue syncing.
                  </p>
                  <button
                    onClick={onResolveConflicts}
                    className="text-[13px] font-semibold px-4 py-2 rounded-sm bg-warning text-white border-none cursor-pointer hover:opacity-90 transition-opacity"
                  >
                    Resolve {integration.conflicts} conflict{integration.conflicts !== 1 ? 's' : ''} →
                  </button>
                </div>
              )}

              {/* Meta grid */}
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
                {meta.map(([label, value]) => (
                  <div key={label} className="flex flex-col gap-1">
                    <dt className="text-[11px] font-semibold text-muted uppercase tracking-[0.05em]">{label}</dt>
                    <dd className="text-[13px] text-navy font-medium m-0">{value}</dd>
                  </div>
                ))}
              </dl>

              {/* Sync button */}
              {integration.status !== 'conflict' && (
                <div>
                  <button
                    onClick={handleSync}
                    disabled={isPending}
                    className={cn(
                      'inline-flex items-center gap-2 px-5 py-2.5 rounded-sm',
                      'text-[13px] font-semibold border-none transition-all',
                      isPending
                        ? 'bg-primary/60 text-white cursor-not-allowed'
                        : 'bg-primary text-white cursor-pointer hover:bg-primary-hover'
                    )}
                  >
                    {isPending && <MiniSpinner size={14} color="#fff" />}
                    {isPending ? 'Syncing…' : '↻ Sync Now'}
                  </button>
                </div>
              )}

              {/* Sync History */}
              {history.length > 0 && (
                <section>
                  <div className="text-[11px] font-semibold text-muted uppercase tracking-[0.05em] mb-3">
                    Sync History
                  </div>
                  <div className="flex flex-col gap-2">
                    {history.map(evt => {
                      const isViewable = Boolean(READONLY_EVENTS[evt.id]);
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
                              <div className="text-[11px] text-muted mt-0.5">{evt.ts} · {evt.version}</div>
                            </div>
                          </div>
                          {isViewable && (
                            <span className="text-[11px] font-medium text-primary shrink-0">View →</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {hasReviewableHistory && (
                    <div className="mt-2 text-[11px] text-muted text-right">
                      Click any row to review its changes
                    </div>
                  )}
                </section>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function SkeletonLoader() {
  return (
    <div className="flex flex-col gap-5 animate-v2-pulse">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-[10px] bg-border" />
        <div className="flex flex-col gap-2">
          <div className="w-32 h-5 bg-border rounded-sm" />
          <div className="w-20 h-3 bg-border/60 rounded-sm" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-1.5">
            <div className="w-14 h-3 bg-border/60 rounded-sm" />
            <div className="w-24 h-4 bg-border rounded-sm" />
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-12 bg-border/40 rounded-sm" />
        ))}
      </div>
    </div>
  );
}

// ─── StatusDot ────────────────────────────────────────────────────────────────

function StatusDot({ status }: { status: string }) {
  const colorMap: Record<string, string> = {
    synced:   'bg-success',
    conflict: 'bg-warning',
    error:    'bg-error',
    syncing:  'bg-syncing animate-v2-pulse',
  };
  return (
    <span
      className={cn(
        'w-2 h-2 rounded-full shrink-0',
        colorMap[status] ?? 'bg-muted'
      )}
    />
  );
}

// Re-export T for SVG attrs in dependents
export { T };
