import type { ReviewItem, ReviewItemType, SyncChange } from './types'

export interface SyncApiResponse {
  code: string
  message?: string
  data?: {
    sync_approval?: SyncApprovalData
  }
}

export interface SyncApprovalData {
  application_name?: string
  changes: SyncChange[]
}

export function parseSyncResponse(json: unknown): SyncApiResponse {
  if (typeof json !== 'object' || json === null) {
    throw new Error('Invalid response: expected object')
  }

  const data = json as Record<string, unknown>

  if (data.code !== 'SUCCESS') {
    const msg = (data.message as string) || 'Unknown error'
    throw new Error(`Sync failed: ${msg}`)
  }

  return json as SyncApiResponse
}

export interface ReviewItemInput {
  id: string
  field_name: string
  change_type?: string
  current_value?: string | null
  new_value?: string | null
}

export function mapToReviewItem(
  change: ReviewItemInput,
  source: string
): ReviewItem {
  const fieldName = change.field_name || ''
  const parts = fieldName.split('.')
  const entity = parts.length > 1 ? parts[0] : 'Record'
  const field = parts.length > 1 ? parts.slice(1).join('.') : fieldName

  let changeType: ReviewItemType = 'update'
  if (change.change_type === 'ADD') {
    changeType = 'add'
  } else if (change.change_type === 'DELETE') {
    changeType = 'delete'
  }

  return {
    id: change.id,
    type: changeType,
    entity: entity.charAt(0).toUpperCase() + entity.slice(1),
    recordName: entity,
    field,
    label: fieldName,
    currentValue:
      change.current_value == null ? '' : String(change.current_value),
    newValue: change.new_value == null ? '' : String(change.new_value),
    source,
    resolution: null,
  }
}