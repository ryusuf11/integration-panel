import { useNavigate, useParams, useRouterState,useSearch } from '@tanstack/react-router'
import { useCallback, useMemo } from 'react'
import { z } from 'zod'

import type { AppView, DrawerErrorState,Integration } from '@/api/types'

import { useIntegrations } from './useIntegrations'

export const dashboardSearchSchema = z.object({
  integrationId: z.string().optional(),
})

export function useAppNavigation() {
  const navigate = useNavigate()
  const routerState = useRouterState()
  
  // Try to get search params from dashboard route
  const search = useSearch({ 
    strict: false,
  }) as z.infer<typeof dashboardSearchSchema>

  const params = useParams({ strict: false }) as { integrationId?: string; eventId?: string }

  const { data: integrations = [] } = useIntegrations()

  const view = useMemo((): AppView => {
    const path = routerState.location.pathname
    if (path.startsWith('/audit')) return 'audit'
    if (path.startsWith('/review/readonly')) return 'review-readonly'
    if (path.startsWith('/review')) return 'review'
    return 'dashboard'
  }, [routerState.location.pathname])

  const selectedIntegration = useMemo(() => {
    const id = search.integrationId || params.integrationId
    return integrations.find((i) => i.id === id) || null
  }, [search.integrationId, params.integrationId, integrations])

  const navigateToDashboard = useCallback(() => {
    navigate({ to: '/dashboard' })
  }, [navigate])

  const navigateToAudit = useCallback(() => {
    navigate({ to: '/audit' })
  }, [navigate])

  const navigateToReview = useCallback((id?: string) => {
    const integrationId = id || selectedIntegration?.id
    if (integrationId) {
      navigate({ to: '/review/$integrationId', params: { integrationId: integrationId || '' } })
    }
  }, [navigate, selectedIntegration])

  const navigateToReadonlyReview = useCallback((id?: string) => {
    const eventId = id || params.eventId
    if (eventId) {
      navigate({ to: '/review/readonly/$eventId', params: { eventId: eventId || '' } })
    }
  }, [navigate, params.eventId])

  const openDrawer = useCallback((integration: Integration) => {
    navigate({ 
      to: '/dashboard', 
      search: { integrationId: integration.id } 
    })
  }, [navigate])

  const closeDrawer = useCallback(() => {
    navigate({ 
      to: '/dashboard', 
      search: { integrationId: undefined } 
    })
  }, [navigate])

  return {
    view,
    selectedIntegration,
    drawerError: null as DrawerErrorState, // Simplified for now
    setDrawerError: () => {},
    openDrawer,
    closeDrawer,
    navigateToDashboard,
    navigateToAudit,
    navigateToReview,
    navigateToReadonlyReview,
  }
}
