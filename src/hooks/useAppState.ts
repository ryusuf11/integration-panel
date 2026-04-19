import { useCallback, useState } from 'react';

import { fetchReadonlyEvent } from '@/api/sync';
import type { ReadonlyEventMeta, ReviewItem } from '@/api/types';

interface UseAppStateOptions {
  navigateToReview: () => void;
  navigateToReadonlyReview: () => void;
  navigateToDashboard: () => void;
  closeDrawer: () => void;
  showToast: (msg: string, type: 'success' | 'error') => void;
}

export function useAppState({
  navigateToReview,
  navigateToReadonlyReview,
  navigateToDashboard,
  closeDrawer,
  showToast,
}: UseAppStateOptions) {
  const [reviewItems, setReviewItems] = useState<ReviewItem[]>([]);
  const [reviewSource, setReviewSource] = useState<string>('');
  const [readonlyMeta, setReadonlyMeta] = useState<ReadonlyEventMeta | null>(null);

  const handleReviewFromSync = useCallback(
    (items: ReviewItem[], source: string) => {
      setReviewItems(items);
      setReviewSource(source);
      closeDrawer();
      navigateToReview();
    },
    [closeDrawer, navigateToReview],
  );

  const handleApplyReview = useCallback(
    (total: number) => {
      setReviewItems([]);
      navigateToDashboard();
      showToast(`${total} change${total !== 1 ? 's' : ''} applied from ${reviewSource}.`, 'success');
    },
    [navigateToDashboard, reviewSource, showToast],
  );

  const handleOpenHistoryReview = useCallback(
    async (eventId: string) => {
      try {
        const data = await fetchReadonlyEvent(eventId);
        if (data) {
          setReviewItems(data.items);
          setReviewSource(data.source);
          const { title, ts, version, source } = data;
          setReadonlyMeta({ title, ts, version, source });
          navigateToReadonlyReview();
        } else {
          showToast('Cannot load readonly history data', 'error');
        }
      } catch {
        showToast('Failed fetching history details', 'error');
      }
    },
    [navigateToReadonlyReview, showToast],
  );

  const cancelReview = useCallback(() => {
    setReviewItems([]);
    navigateToDashboard();
  }, [navigateToDashboard]);

  return {
    reviewItems,
    reviewSource,
    readonlyMeta,
    handleReviewFromSync,
    handleApplyReview,
    handleOpenHistoryReview,
    cancelReview,
  };
}
