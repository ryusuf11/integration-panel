import { useMutation, useQueryClient } from '@tanstack/react-query';

import { fetchSync } from '@/api/sync';

export function useSyncMutation(integrationId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ mode }: { mode?: any } = {}) => fetchSync(integrationId, mode),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['integrations'] });
    },
  });
}
