import { createRoute } from '@tanstack/react-router'

import { AuditLogPage } from '@/features/audit/AuditLogPage'
import { useAppState } from '@/hooks/useAppState'
import { useToast } from '@/hooks/useToast'

import { rootRoute } from './__root'

export const auditRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/audit',
  component: AuditComponent,
})

export const Route = auditRoute

function AuditComponent() {
  const navigate = auditRoute.useNavigate()
  const { showToast } = useToast()

  const state = useAppState({
    navigateToReview: (id) => navigate({ to: '/review/$integrationId', params: { integrationId: id || '' } }),
    navigateToReadonlyReview: (id) => navigate({ to: '/review/readonly/$eventId', params: { eventId: id || '' } }),
    navigateToDashboard: () => navigate({ to: '/dashboard' }),
    closeDrawer: () => {},
    showToast,
  })

  return (
    <AuditLogPage
      onBack={() => navigate({ to: '/dashboard' })}
      onOpenReview={state.handleOpenHistoryReview}
    />
  )
}
