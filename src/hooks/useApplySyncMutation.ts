import { useMutation, useQueryClient } from '@tanstack/react-query';

import { applySync } from '@/api/sync';

export function useApplySyncMutation(integrationId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (total: number) => applySync(integrationId, total),
    onSuccess: () => {
      // Invalidate integrations so the sync status is updated
      queryClient.invalidateQueries({ queryKey: ['integrations'] });
    },
  });
}
