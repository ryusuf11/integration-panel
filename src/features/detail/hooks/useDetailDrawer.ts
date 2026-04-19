import { useSyncMutation } from '@/hooks/useSyncMutation';
import { HISTORY_V2 } from '@/lib/mockData';
import type { DrawerErrorState, Integration, ReviewItem } from '@/api/types';

interface UseDetailDrawerProps {
  integration: Integration;
  onReviewFromSync?: (items: ReviewItem[], source: string) => void;
  onSetDrawerError?: (err: DrawerErrorState) => void;
}

export function useDetailDrawer({
  integration,
  onReviewFromSync,
  onSetDrawerError,
}: UseDetailDrawerProps) {
  const { mutate, isPending } = useSyncMutation(integration.id);

  const handleSync = () => {
    mutate(undefined, {
      onSuccess: (items) => {
        if (items && items.length > 0) {
          onReviewFromSync?.(items, integration.name);
        }
      },
      onError: (err: Error) => {
        onSetDrawerError?.({
          code: 'NET',
          msg: err.message || 'An unknown error occurred.',
        });
      },
    });
  };

  const history = HISTORY_V2[integration.id] ?? [];

  const meta: [string, string][] = [
    ['Category', integration.category],
    ['Version', integration.version],
    ['Records', String(integration.records)],
    ['Last Sync', integration.lastSync],
  ];

  return {
    handleSync,
    isPending,
    history,
    meta,
  };
}
