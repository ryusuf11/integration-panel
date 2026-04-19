import { useMutation, useQueryClient } from '@tanstack/react-query';

import { fetchSync } from '@/api/sync';

export function useSyncMutation(integrationId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (signal?: AbortSignal) => fetchSync(integrationId, signal),
    onSuccess: (data) => {
      queryClient.setQueryData(['review', integrationId], data);
      queryClient.invalidateQueries({ queryKey: ['integrations'] });
    },
  });
}
