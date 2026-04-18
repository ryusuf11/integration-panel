import {
  ALL_EVENTS,
  CONFLICTS_V2,
  HISTORY_V2,
  INTEGRATIONS_V2,
} from '@/lib/mockData';

import type {
  AuditEvent,
  HistoryEvent,
  Integration,
  ReviewItem,
  SimulateMode,
  SyncApiData,
  SyncResult,
} from './types';

export type { SimulateMode };

const API_URL = 'https://portier-takehometest.onrender.com/api/v1/data/sync';

const MOCK_200_DATA: { data: { sync_approval: SyncApiData['sync_approval'] } } = {
  data: {
    sync_approval: {
      application_name: 'HubSpot',
      changes: [
        { id: 'change_001', field_name: 'user.email', change_type: 'UPDATE', current_value: 'evan.temp@company.com', new_value: 'evan@company.com' },
        { id: 'change_002', field_name: 'user.name',  change_type: 'UPDATE', current_value: 'Evan R.',               new_value: 'Evan Roth' },
      ],
    },
  },
};

/**
 * Simulates network latency
 */
async function withDelay<T>(data: T, min = 500, max = 800): Promise<T> {
  const delay = Math.floor(Math.random() * (max - min + 1) + min);
  return new Promise((resolve) => setTimeout(() => resolve(data), delay));
}

export async function getIntegrations(): Promise<Integration[]> {
  return withDelay(INTEGRATIONS_V2);
}

export async function getHistory(integrationId: string): Promise<HistoryEvent[]> {
  const history = HISTORY_V2[integrationId] || [];
  return withDelay(history);
}

export async function getAuditLog(): Promise<AuditEvent[]> {
  return withDelay(ALL_EVENTS);
}

export async function getConflicts(integrationId: string): Promise<ReviewItem[]> {
  // Currently we only have HubSpot conflicts in mock data
  if (integrationId === 'hubspot') {
    return withDelay(CONFLICTS_V2);
  }
  return withDelay([]);
}

export async function fetchSync(simulate: SimulateMode = 'live', applicationId?: string): Promise<SyncResult> {
  const delay = simulate === 'live' ? 0 : 600; // Small delay for mock modes
  const appId = applicationId ?? 'hubspot';

  if (simulate === '400') return withDelay({ ok: false, status: 400 }, delay, delay);
  if (simulate === '500') return withDelay({ ok: false, status: 500 }, delay, delay);
  if (simulate === '502') return withDelay({ ok: false, status: 502 }, delay, delay);
  if (simulate === '200') return withDelay({ ok: true, data: MOCK_200_DATA }, delay, delay);

  try {
    const url = applicationId ? `${API_URL}?application_id=${applicationId}` : API_URL;
    const res = await fetch(url);
    if (!res.ok) return withDelay({ ok: false, status: res.status }, delay, delay);
    const json = (await res.json()) as { data: SyncApiData };
    return withDelay({ ok: true, data: json }, delay, delay);
  } catch {
    return withDelay({ ok: false, status: 0 }, delay, delay);
  }
}
