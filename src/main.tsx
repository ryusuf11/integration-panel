import './index.css'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createRouter, RouterProvider } from '@tanstack/react-router'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Import routes manually since automatic generation failed
import { rootRoute } from './routes/__root'
import { auditRoute } from './routes/audit'
import { dashboardRoute } from './routes/dashboard'
import { indexRoute } from './routes/index'
import { reviewRoute } from './routes/review'
import { reviewIdRoute } from './routes/review.$integrationId'
import { reviewReadonlyRoute } from './routes/review.readonly.$eventId'

const routeTree = rootRoute.addChildren([
  indexRoute,
  dashboardRoute,
  auditRoute,
  reviewRoute,
  reviewIdRoute,
  reviewReadonlyRoute,
])

const queryClient = new QueryClient()

// Create a new router instance
const router = createRouter({ 
  routeTree,
  basepath: '/integration-panel/',
})

// Register the router instance for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>,
)
