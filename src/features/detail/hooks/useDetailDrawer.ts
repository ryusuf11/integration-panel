import { getErrorMessage } from '@/api/errors'
import type { DrawerErrorState, Integration, ReviewItem } from '@/api/types'
import { useSyncMutation } from '@/hooks/useSyncMutation'
import { HISTORY_V2 } from '@/lib/mockData'

interface UseDetailDrawerProps {
  integration: Integration
  onReviewFromSync?: (items: ReviewItem[], source: string, integrationId?: string) => void
  onSetDrawerError?: (err: DrawerErrorState) => void
}

export function useDetailDrawer({
  integration,
  onReviewFromSync,
  onSetDrawerError,
}: UseDetailDrawerProps) {
  const { mutate, isPending } = useSyncMutation(integration.id)

  const handleSync = (signal?: AbortSignal) => {
    mutate(signal, {
      onSuccess: (items) => {
        if (items && items.length > 0) {
          onReviewFromSync?.(items, integration.name, integration.id)
        } else {
          onSetDrawerError?.({
            code: 'NET',
            msg: 'No changes detected in the payload.',
          })
        }
      },
      onError: (err: Error) => {
        if (err.message === 'Aborted') return
        onSetDrawerError?.({
          code: 'NET',
          msg: getErrorMessage(err),
        })
      },
    })
  }

  const history = HISTORY_V2[integration.id] ?? []

  const meta: [string, string][] = [
    ['Category', integration.category],
    ['Version', integration.version],
    ['Records', String(integration.records)],
    ['Last Sync', integration.lastSync],
  ]

  return {
    handleSync,
    isPending,
    history,
    meta,
  }
}
