 
import { createRoute } from '@tanstack/react-router'

import { isSyncApiError } from '@/api/errors'
import { ErrorState } from '@/components/ui/error-state'
import { LoadingState } from '@/components/ui/loading-state'
import { SyncReview } from '@/features/review/SyncReview'
import { useApplySyncMutation } from '@/hooks/useApplySyncMutation'
import { useAppState } from '@/hooks/useAppState'
import { useReview } from '@/hooks/useReview'
import { useToast } from '@/hooks/useToast'

import { rootRoute } from './__root'

export const reviewIdRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/review/$integrationId',
  component: ReviewComponent,
})

export const Route = reviewIdRoute

function ReviewComponent() {
  const { integrationId } = reviewIdRoute.useParams()
  const navigate = reviewIdRoute.useNavigate()
  const { showToast } = useToast()
  
  const { 
    data: items = [], 
    isLoading, 
    error,
    refetch 
  } = useReview(integrationId)
  
  const applySyncMutation = useApplySyncMutation(integrationId)

  const state = useAppState({
    navigateToReview: (id) => navigate({ to: '/review/$integrationId', params: { integrationId: id || '' } }),
    navigateToReadonlyReview: (id) => navigate({ to: '/review/readonly/$eventId', params: { eventId: id || '' } }),
    navigateToDashboard: () => navigate({ to: '/dashboard' }),
    closeDrawer: () => {},
    showToast,
  })

  if (isLoading) {
    return <LoadingState message="Fetching changes..." />
  }

  if (error) {
    let title = 'Unable to Load Changes'
    let message = 'We encountered an error while fetching the payload from the integration server.'

    if (isSyncApiError(error)) {
      if (error.status === 502) {
        title = 'Integration Offline'
        message = 'The target integration server is currently unreachable. Please verify its status and try again.'
      } else if (error.status >= 500) {
        title = 'Server Error'
        message = 'The integration server returned a 500 error. This might be a temporary issue.'
      } else if (error.status >= 400) {
        title = 'Configuration Error'
        message = `The request failed with a 4xx error. Please check your integration settings.`
      }
    }

    return (
      <ErrorState 
        title={title}
        message={message}
        onRetry={() => refetch()}
        onBack={state.cancelReview}
      />
    )
  }

  // Get source from items if available, or use integrationId
  const source = items[0]?.source || (integrationId.charAt(0).toUpperCase() + integrationId.slice(1))

  const handleApply = async (total: number) => {
    console.log('handleApply triggered with total:', total)
    try {
      await applySyncMutation.mutateAsync(total)
      console.log('applySyncMutation success')
      showToast(`${total} change${total !== 1 ? 's' : ''} successfully applied.`, 'success')
      // Small delay to ensure toast is seen before redirect
      setTimeout(() => {
        state.navigateToDashboard()
      }, 1500)
    } catch {
      showToast('Failed to apply changes. The server might be busy. Please try again.', 'error')
    }
  }

  return (
    <SyncReview
      items={items}
      source={source}
      readonly={false}
      isApplying={applySyncMutation.isPending}
      onApply={handleApply}
      onCancel={state.cancelReview}
    />
  )
}
