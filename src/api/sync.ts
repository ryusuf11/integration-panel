import invariant from 'tiny-invariant'

import {
  ALL_EVENTS,
  CONFLICTS_V2,
  HISTORY_V2,
  INTEGRATIONS_V2,
  READONLY_EVENTS,
} from '../lib/mockData'
import type {
  AuditEvent,
  HistoryEvent,
  Integration,
  ReadonlyEvent,
  ReviewItem,
} from './types'
import {
  SyncApiClientError,
  SyncApiError,
  SyncApiGatewayError,
  SyncApiServerError,
} from './errors'
import { mapToReviewItem, parseSyncResponse } from './response'
import type { SyncApprovalData } from './response'

const API_BASE_URL = import.meta.env.VITE_SYNC_API_URL
const API_PATH = '/api/v1/data/sync'

invariant(API_BASE_URL, 'VITE_SYNC_API_URL is required')

// ============================================================================
// Private Helpers
// ============================================================================

function delay(): Promise<void> {
  const ms = 500 + Math.random() * 300
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function buildApiUrl(integrationId: string): string {
  const params = new URLSearchParams({ application_id: integrationId })
  return `${API_BASE_URL}${API_PATH}?${params.toString()}`
}

// ============================================================================
// API Client
// ============================================================================

async function requestSync(integrationId: string): Promise<SyncApprovalData> {
  const url = buildApiUrl(integrationId)
  const response = await fetch(url)

  if (!response.ok) {
    if (response.status === 502) {
      throw new SyncApiGatewayError()
    }
    if (response.status >= 500) {
      throw new SyncApiServerError('Internal server error', response.status)
    }
    if (response.status >= 400) {
      throw new SyncApiClientError('Missing or invalid configuration', response.status)
    }
    throw new SyncApiError(
      `Request failed: HTTP ${response.status}`,
      response.status,
      response.statusText
    )
  }

  const json = await response.json()
  const parsed = parseSyncResponse(json)

  return parsed.data?.sync_approval ?? { changes: [] }
}

// ============================================================================
// Public API
// ============================================================================

export async function getIntegrations(): Promise<Integration[]> {
  await delay()
  return INTEGRATIONS_V2
}

export async function getHistory(integrationId: string): Promise<HistoryEvent[]> {
  await delay()
  return HISTORY_V2[integrationId] ?? []
}

export async function fetchReadonlyEvent(eventId: string): Promise<ReadonlyEvent | null> {
  await delay()
  return READONLY_EVENTS[eventId] ?? null
}

export async function getAuditLog(): Promise<AuditEvent[]> {
  await delay()
  return ALL_EVENTS
}

export async function getConflicts(integrationId: string): Promise<ReviewItem[]> {
  await delay()
  return CONFLICTS_V2.filter(
    (c) => c.source.toLowerCase() === integrationId.toLowerCase()
  )
}

export async function fetchSync(integrationId: string): Promise<ReviewItem[]> {
  const syncData = await requestSync(integrationId)
  const source = syncData.application_name ?? integrationId
  const changes = syncData.changes ?? []

  return changes.map((change) => mapToReviewItem(change, source))
}

// Re-export error classes
export { SyncApiError, SyncApiClientError, SyncApiServerError, SyncApiGatewayError } from './errors'
export { isSyncApiError, getErrorMessage } from './errors'