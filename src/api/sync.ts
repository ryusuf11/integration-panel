import type { Integration } from './types';
import { INTEGRATIONS_V2 } from '@/lib/mockData';

export function getIntegrations(): Promise<Integration[]> {
  const delay = 500 + Math.floor(Math.random() * 300);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...INTEGRATIONS_V2]);
    }, delay);
  });
}
