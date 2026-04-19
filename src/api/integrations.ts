import { INTEGRATIONS_V2 } from '@/lib/mockData';

import type { Integration } from './types';

export function getIntegrations(signal?: AbortSignal): Promise<Integration[]> {
  const delay = 500 + Math.floor(Math.random() * 300);
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      resolve([...INTEGRATIONS_V2]);
    }, delay);

    signal?.addEventListener('abort', () => {
      clearTimeout(timeout);
      reject(new Error('Aborted'));
    });
  });
}
