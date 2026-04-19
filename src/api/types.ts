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
  status: IntegrationStatus;
  label: string;
  version: string;
}

export type ReviewItemType = 'conflict' | 'update';

export interface Resolution {
  type: 'accept' | 'keep';
  resolvedBy: string;
  note: string;
}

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
  resolution: 'keep' | 'accept' | null;
  selected?: boolean;
  warning?: string | null;
  resolvedBy?: string;
  note?: string;
}

export interface AuditEvent {
  id: string;
  ts: string;
  integration: string;
  status: IntegrationStatus;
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
  sync_approval?: {
    application_name: string;
    changes: {
      id: string;
      field_name: string;
      current_value: string;
      new_value: string;
    }[];
  };
}

export type SimulateMode = 'live' | '200' | '400' | '500' | '502';

export type SyncResult = { status: string; message: string };

export type SyncError = { error: string; code: number };

// DS2 aliases (Plan 09)
export type ReadonlyEventMeta = Pick<ReadonlyEvent, 'title' | 'ts' | 'version' | 'source'>;

export interface DrawerError {
  code: number | 'NET';
  msg: string;
}

export type DrawerErrorState = { code: number | string; msg: string } | null;

