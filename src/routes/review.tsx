import { createRoute, redirect } from '@tanstack/react-router'

import { rootRoute } from './__root'

export const reviewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/review',
  beforeLoad: () => {
    throw redirect({ to: '/dashboard' })
  },
})

export const Route = reviewRoute
