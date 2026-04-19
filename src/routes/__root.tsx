import { createRootRoute, Outlet, useNavigate, useRouterState } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'

import { AppNav } from '@/components/layout/AppNav'
import { Toaster } from '@/components/ui/sonner'

export const Route = createRootRoute({
  component: () => (
    <RootComponent />
  ),
})

export const rootRoute = Route

function RootComponent() {
  const navigate = useNavigate()
  const routerState = useRouterState()

  // Determine active view based on current path
  const pathname = routerState.location.pathname
  const activeView = pathname.includes('/audit') 
    ? 'audit' 
    : 'dashboard'

  // Only show nav on dashboard and audit routes
  const showNav = pathname.includes('/dashboard') || pathname.includes('/audit')

  return (
    <div className="min-h-screen bg-background font-sans">
      {showNav && (
        <AppNav
          activeView={activeView}
          onDashboard={() => navigate({ to: '/dashboard' })}
          onAudit={() => navigate({ to: '/audit' })}
        />
      )}
      <main>
        <Outlet />
      </main>
      <Toaster position="bottom-center" richColors />
      {process.env.NODE_ENV === 'development' && <TanStackRouterDevtools />}
    </div>
  )
}
