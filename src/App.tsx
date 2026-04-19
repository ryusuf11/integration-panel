import { AppNav } from '@/components/layout/AppNav'
import { Toast } from '@/components/ui/toast'
import { AuditLogPage } from '@/features/audit/AuditLogPage'
import { DetailDrawer } from '@/features/detail/DetailDrawer'
import { IntegrationsList } from '@/features/integrations/IntegrationsList'
import { SyncReview } from '@/features/review/SyncReview'
import { useAppNavigation } from '@/hooks/useAppNavigation'
import { useAppState } from '@/hooks/useAppState'
import { useToast } from '@/hooks/useToast'

export default function App() {
  const nav = useAppNavigation()
  const { toast, showToast, hideToast } = useToast()
  const state = useAppState({
    navigateToReview: nav.navigateToReview,
    navigateToReadonlyReview: nav.navigateToReadonlyReview,
    navigateToDashboard: nav.navigateToDashboard,
    closeDrawer: nav.closeDrawer,
    showToast,
  })

  // Full-page views (no nav)
  if (nav.view === 'review' || nav.view === 'review-readonly') {
    return (
      <>
        <SyncReview
          items={state.reviewItems}
          source={state.reviewSource}
          readonly={nav.view === 'review-readonly'}
          readonlyMeta={state.readonlyMeta ?? undefined}
          onApply={state.handleApplyReview}
          onCancel={state.cancelReview}
        />
        {toast && <Toast msg={toast.msg} type={toast.type} onClose={hideToast} />}
      </>
    )
  }

  return (
    <div className="min-h-screen bg-background font-sans">
      <AppNav
        activeView={nav.view}
        onDashboard={nav.navigateToDashboard}
        onAudit={nav.navigateToAudit}
      />

      {nav.view === 'dashboard' && (
        <main>
          <IntegrationsList onSelect={nav.openDrawer} />
        </main>
      )}

      {nav.view === 'audit' && (
        <AuditLogPage
          onBack={nav.navigateToDashboard}
          onOpenReview={state.handleOpenHistoryReview}
        />
      )}

      {nav.selectedIntegration && (
        <DetailDrawer
          integration={nav.selectedIntegration}
          onClose={nav.closeDrawer}
          onOpenHistoryReview={state.handleOpenHistoryReview}
          onReviewFromSync={state.handleReviewFromSync}
          drawerError={nav.drawerError}
          onSetDrawerError={nav.setDrawerError}
        />
      )}

      {toast && <Toast msg={toast.msg} type={toast.type} onClose={hideToast} />}
    </div>
  )
}
