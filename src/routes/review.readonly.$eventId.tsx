import { createRoute } from '@tanstack/react-router'

import { LoadingState } from '@/components/ui/loading-state'
import { SyncReview } from '@/features/review/SyncReview'
import { useAppState } from '@/hooks/useAppState'
import { useReadonlyReview } from '@/hooks/useReadonlyReview'
import { useToast } from '@/hooks/useToast'

import { rootRoute } from './__root'

export const reviewReadonlyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/review/readonly/$eventId',
  component: ReadonlyReviewComponent,
})

export const Route = reviewReadonlyRoute

function ReadonlyReviewComponent() {
  const { eventId } = reviewReadonlyRoute.useParams()
  const navigate = reviewReadonlyRoute.useNavigate()
  const { showToast } = useToast()

  const { data: event, isLoading } = useReadonlyReview(eventId)

  const state = useAppState({
    navigateToReview: (id) => navigate({ to: '/review/$integrationId', params: { integrationId: id || '' } }),
    navigateToReadonlyReview: (id) => navigate({ to: '/review/readonly/$eventId', params: { eventId: id || '' } }),
    navigateToDashboard: () => navigate({ to: '/dashboard' }),
    closeDrawer: () => {},
    showToast,
  })

  if (isLoading) return <LoadingState message="Fetching historical snapshot..." />

  if (!event) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-error font-medium">History event not found.</p>
      </div>
    )
  }

  const { title, ts, version, source, items } = event
  const readonlyMeta = { title, ts, version, source }

  return (
    <SyncReview
      items={items}
      source={source}
      readonly={true}
      readonlyMeta={readonlyMeta}
      onApply={(total) => state.handleApplyReview(total, source)}
      onCancel={() => navigate({ to: '/audit' })}
    />
  )
}
