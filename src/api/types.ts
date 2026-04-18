export type IntegrationStatus = 'synced' | 'syncing' | 'conflict' | 'error';

export interface Integration {
  id: string;
  name: string;
  category: string;
  status: IntegrationStatus;
  conflicts: number;
  lastSync: string;
  version: string;
  records: number;
  errorMsg?: string;
}

export interface HistoryEvent {
  id: string;
  ts: string;
  status: 'synced' | 'error' | 'conflict';
  label: string;
  version: string;
}

export type ReviewItemType = 'update' | 'conflict';
export type Resolution = 'keep' | 'accept' | null;

export interface ReviewItem {
  id: string;
  type: ReviewItemType;
  entity: string;
  recordName: string;
  field: string;
  label: string;
  currentValue: string;
  newValue: string;
  source: string;
  selected?: boolean;
  resolution?: Resolution;
  warning?: string | null;
  resolvedBy?: string;
  note?: string;
}

export interface AuditEvent {
  id: string;
  ts: string;
  integration: string;
  status: 'synced' | 'error' | 'conflict';
  actor: string;
  summary: string;
  fields: string[];
  version: string;
  resolvedBy?: string;
  note?: string;
}

export interface ReadonlyEvent {
  title: string;
  ts: string;
  version: string;
  source: string;
  items: ReviewItem[];
}

export interface SyncApiData {
  sync_approval: {
    application_name: string;
    changes: Array<{
      id: string;
      field_name: string;
      change_type: string;
      current_value: string;
      new_value: string;
    }>;
  };
}

export type SimulateMode = 'live' | '200' | '400' | '500' | '502';

export interface SyncError {
  status: number;
  message: string;
}

export type SyncResult =
  | { ok: true; data: { data: SyncApiData } }
  | { ok: false; status: number; error?: string };
