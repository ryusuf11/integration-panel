export type IntegrationStatus = 'synced' | 'syncing' | 'conflict' | 'error'
export type AppView = 'dashboard' | 'audit' | 'review' | 'review-readonly'

export interface Integration {
  id: string
  name: string
  category: string
  status: IntegrationStatus
  conflicts: number
  lastSync: string
  version: string
  records: number
  errorMsg?: string
}

export interface HistoryEvent {
  id: string
  ts: string
  status: IntegrationStatus
  label: string
  version: string
}

export type ReviewItemType = 'conflict' | 'update' | 'add' | 'delete'

export interface Resolution {
  type: 'accept' | 'keep'
  resolvedBy: string
  note: string
}

export interface ReviewItem {
  id: string
  type: ReviewItemType
  entity: string
  recordName: string
  field: string
  label: string
  currentValue: string
  newValue: string
  source: string
  resolution: 'keep' | 'accept' | null
  selected?: boolean
  warning?: string | null
  resolvedBy?: string
  note?: string
}

export interface AuditEvent {
  id: string
  ts: string
  integration: string
  status: IntegrationStatus
  actor: string
  summary: string
  fields: string[]
  version: string
  resolvedBy?: string
  note?: string
}

export interface ReadonlyEvent {
  title: string
  ts: string
  version: string
  source: string
  items: ReviewItem[]
}

export interface SyncApiData {
  code: 'SUCCESS' | string
  message?: string
  data: {
    sync_approval?: SyncApproval
    metadata?: Record<string, unknown>
  } | undefined
}

export interface SyncApproval {
  application_name: string
  changes: SyncChange[]
}

export type SyncChange = {
  id: string
  field_name: string
  change_type?: string
  current_value?: string | null
  new_value?: string | null
}

export type ReadonlyEventMeta = Pick<ReadonlyEvent, 'title' | 'ts' | 'version' | 'source'>

export interface DrawerError {
  code: number | 'NET' | 'ERROR'
  msg: string
}

export type DrawerErrorState = DrawerError | null
