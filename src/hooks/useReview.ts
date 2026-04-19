import { useQuery } from '@tanstack/react-query'

import { fetchSync } from '@/api/sync'
import type { ReviewItem } from '@/api/types'

export function useReview(integrationId: string) {
  return useQuery<ReviewItem[], Error>({
    queryKey: ['review', integrationId],
    queryFn: ({ signal }) => fetchSync(integrationId, signal),
    enabled: !!integrationId,
    staleTime: 1000 * 60 * 5, // 5 minutes
  })
}
