import type { DrawerErrorState, Integration, ReviewItem } from '@/api/types';
import { MiniSpinner } from '@/components/ui/mini-spinner';
import { RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

import { ConflictCallout } from './components/ConflictCallout';
import { DetailHeader } from './components/DetailHeader';
import { DetailMetaGrid } from './components/DetailMetaGrid';
import { ErrorBanner } from './components/ErrorBanner';
import { HistorySection } from './components/HistorySection';
import { SkeletonLoader } from './components/SkeletonLoader';
import { useDetailDrawer } from './hooks/useDetailDrawer';

interface DetailDrawerProps {
  integration: Integration;
  onClose: () => void;
  onOpenHistoryReview?: (eventId: string) => void;
  onReviewFromSync?: (items: ReviewItem[], source: string) => void;
  drawerError?: DrawerErrorState;
  onSetDrawerError?: (err: DrawerErrorState) => void;
  isLoading?: boolean;
}

export function DetailDrawer({
  integration,
  onClose,
  onOpenHistoryReview,
  onReviewFromSync,
  drawerError,
  onSetDrawerError,
  isLoading = false,
}: DetailDrawerProps) {
  const { handleSync, isPending, history, meta } = useDetailDrawer({
    integration,
    onReviewFromSync,
    onSetDrawerError,
  });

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
        </div>

        <div className="flex-1 flex flex-col gap-6 px-6 py-6">
          {isLoading ? (
            <SkeletonLoader />
          ) : (
            <>
              <DetailHeader integration={integration} />

              <ConflictCallout integration={integration} />

              <ErrorBanner integration={integration} drawerError={drawerError} />

              <DetailMetaGrid meta={meta} />

              {/* Sync Action */}
              <div>
                <button
                  onClick={handleSync}
                  disabled={isPending}
                  className={cn(
                    'inline-flex items-center justify-center gap-2.5 px-6 py-2.5 rounded-sm',
                    'text-[13px] font-semibold border-none transition-all min-w-[140px]',
                    isPending
                      ? 'bg-primary/70 text-white cursor-not-allowed'
                      : 'bg-primary text-white cursor-pointer hover:bg-primary-hover shadow-[0_2px_8px_rgba(83,58,253,0.2)]'
                  )}
                >
                  {isPending ? <MiniSpinner size={16} color="#ffffff" /> : <RefreshCw size={14} />}
                  {isPending ? 'Syncing…' : 'Sync Now'}
                </button>
              </div>

              <HistorySection
                history={history}
                onOpenHistoryReview={onOpenHistoryReview}
              />
            </>
          )}
        </div>
      </div>
    </>
  );
}
