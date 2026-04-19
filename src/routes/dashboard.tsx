import { createRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { z } from 'zod'

import type { DrawerErrorState } from '@/api/types'
import { DetailDrawer } from '@/features/detail/DetailDrawer'
import { IntegrationsList } from '@/features/integrations/IntegrationsList'
import { useAppState } from '@/hooks/useAppState'
import { useIntegrations } from '@/hooks/useIntegrations'
import { useToast } from '@/hooks/useToast'

import { rootRoute } from './__root'

const dashboardSearchSchema = z.object({
  integrationId: z.string().optional(),
})

export const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  validateSearch: (search) => dashboardSearchSchema.parse(search),
  component: DashboardComponent,
})

export const Route = dashboardRoute

function DashboardComponent() {
  const { integrationId } = dashboardRoute.useSearch()
  const navigate = dashboardRoute.useNavigate()
  const { showToast } = useToast()
  const { data: integrations = [] } = useIntegrations()
  const [drawerError, setDrawerError] = useState<DrawerErrorState>(null)

  const state = useAppState({
    navigateToReview: (id) => navigate({ to: '/review/$integrationId', params: { integrationId: id || '' } }),
    navigateToReadonlyReview: (id) => navigate({ to: '/review/readonly/$eventId', params: { eventId: id || '' } }),
    navigateToDashboard: () => navigate({ to: '/dashboard' }),
    closeDrawer: () => navigate({ to: '/dashboard', search: { integrationId: undefined } }),
    showToast,
  })

  const selectedIntegration = integrations.find(i => i.id === integrationId)

  return (
    <>
      <IntegrationsList onSelect={(integration) => {
        setDrawerError(null)
        navigate({ to: '/dashboard', search: { integrationId: integration.id } })
      }} />

      {selectedIntegration && (
        <DetailDrawer
          integration={selectedIntegration}
          onClose={() => navigate({ to: '/dashboard', search: { integrationId: undefined } })}
          onOpenHistoryReview={state.handleOpenHistoryReview}
          onReviewFromSync={state.handleReviewFromSync}
          drawerError={drawerError}
          onSetDrawerError={setDrawerError} 
        />
      )}
    </>
  )
}
