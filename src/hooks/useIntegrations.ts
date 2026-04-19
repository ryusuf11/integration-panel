import { useQuery } from '@tanstack/react-query';

import { getIntegrations } from '@/api/integrations';
import type { Integration } from '@/api/types';

export function useIntegrations() {
  return useQuery<Integration[], Error>({
    queryKey: ['integrations'],
    queryFn: ({ signal }) => getIntegrations(signal),
  });
}
