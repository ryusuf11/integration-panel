import { useQuery } from '@tanstack/react-query'

import { fetchReadonlyEvent } from '@/api/sync'
import type { ReadonlyEvent } from '@/api/types'

export function useReadonlyReview(eventId: string) {
  return useQuery<ReadonlyEvent | null, Error>({
    queryKey: ['readonly-review', eventId],
    queryFn: ({ signal }) => fetchReadonlyEvent(eventId, signal),
    enabled: !!eventId,
    staleTime: 1000 * 60 * 60, // 1 hour for historical data
  })
}
