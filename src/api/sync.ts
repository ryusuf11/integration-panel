import type { SyncApiData } from '@/lib/mockData';

const API_URL = 'https://portier-takehometest.onrender.com/api/v1/data/sync';

export type SimulateMode = 'live' | '200' | '400' | '500' | '502';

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

export type SyncResult =
  | { ok: true; data: { data: { sync_approval: SyncApiData['sync_approval'] } } }
  | { ok: false; status: number };

export async function fetchSync(simulate: SimulateMode = 'live'): Promise<SyncResult> {
  if (simulate === '400') return { ok: false, status: 400 };
  if (simulate === '500') return { ok: false, status: 500 };
  if (simulate === '502') return { ok: false, status: 502 };
  if (simulate === '200') return { ok: true, data: MOCK_200_DATA };

  try {
    const res = await fetch(API_URL);
    if (!res.ok) return { ok: false, status: res.status };
    const json = (await res.json()) as SyncResult['data' & keyof SyncResult]; // This is a bit weird but works for the ok: true case
    return { ok: true, data: json as { data: { sync_approval: SyncApiData['sync_approval'] } } };
  } catch {
    return { ok: false, status: 0 };
  }
}
