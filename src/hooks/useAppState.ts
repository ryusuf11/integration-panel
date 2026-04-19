import { useCallback } from 'react'

import type { ReviewItem } from '@/api/types'

interface UseAppStateOptions {
  navigateToReview: (id?: string) => void
  navigateToReadonlyReview: (id?: string) => void
  navigateToDashboard: () => void
  closeDrawer: () => void
  showToast: (msg: string, type: 'success' | 'error') => void
}

export function useAppState({
  navigateToReview,
  navigateToReadonlyReview,
  navigateToDashboard,
  closeDrawer,
  showToast,
}: UseAppStateOptions) {

  const handleReviewFromSync = useCallback(
    (_items: ReviewItem[], _source: string, integrationId?: string) => {
      closeDrawer()
      navigateToReview(integrationId)
    },
    [closeDrawer, navigateToReview],
  )

  const handleApplyReview = useCallback(
    (total: number, source: string) => {
      navigateToDashboard()
      showToast(`${total} change${total !== 1 ? 's' : ''} applied from ${source}.`, 'success')
    },
    [navigateToDashboard, showToast],
  )

  const handleOpenHistoryReview = useCallback(
    async (eventId: string) => {
      navigateToReadonlyReview(eventId)
    },
    [navigateToReadonlyReview],
  )

  const cancelReview = useCallback(() => {
    navigateToDashboard()
  }, [navigateToDashboard])

  return {
    handleReviewFromSync,
    handleApplyReview,
    handleOpenHistoryReview,
    cancelReview,
    navigateToDashboard,
  }
}
