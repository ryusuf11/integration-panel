import { useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchSync, SyncMode } from '@/api/sync';

export function useSyncMutation(integrationId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ mode }: { mode?: SyncMode } = {}) => fetchSync(integrationId, mode),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['integrations'] });
    },
  });
}
