import invariant from 'tiny-invariant'

import {
  ALL_EVENTS,
  CONFLICTS_V2,
  HISTORY_V2,
  INTEGRATIONS_V2,
  READONLY_EVENTS,
} from '../lib/mockData'
import {
  SyncApiClientError,
  SyncApiError,
  SyncApiGatewayError,
  SyncApiServerError,
} from './errors'
import type { SyncApprovalData } from './response'
import { mapToReviewItem, parseSyncResponse } from './response'
import type {
  AuditEvent,
  HistoryEvent,
  Integration,
  ReadonlyEvent,
  ReviewItem,
} from './types'

const API_BASE_URL = import.meta.env.VITE_SYNC_API_URL
const API_PATH = '/api/v1/data/sync'

invariant(API_BASE_URL, 'VITE_SYNC_API_URL is required')

// ============================================================================
// Private Helpers
// ============================================================================

function delay(signal?: AbortSignal): Promise<void> {
  const ms = 500 + Math.random() * 300
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(resolve, ms)
    signal?.addEventListener('abort', () => {
      clearTimeout(timeout)
      reject(new Error('Aborted'))
    })
  })
}

function buildApiUrl(integrationId: string): string {
  const params = new URLSearchParams({ application_id: integrationId })
  return `${API_BASE_URL}${API_PATH}?${params.toString()}`
}

// ============================================================================
// API Client
// ============================================================================

async function requestSync(integrationId: string, signal?: AbortSignal): Promise<SyncApprovalData> {
  const url = buildApiUrl(integrationId)
  const response = await fetch(url, { signal })

  if (!response.ok) {
    let errorMsg = 'An unknown error occurred'
    try {
      const errorData = await response.json()
      errorMsg = errorData.message || errorData.msg || errorMsg
    } catch {
      // Fallback to status text
      errorMsg = response.statusText || `HTTP ${response.status}`
    }

    if (response.status === 502) {
      throw new SyncApiGatewayError(errorMsg)
    }
    if (response.status >= 500) {
      throw new SyncApiServerError(errorMsg, response.status)
    }
    if (response.status >= 400) {
      throw new SyncApiClientError(errorMsg, response.status)
    }
    throw new SyncApiError(errorMsg, response.status, response.statusText)
  }

  const json = await response.json()
  const parsed = parseSyncResponse(json)

  return parsed.data?.sync_approval ?? { changes: [] }
}

// ============================================================================
// Public API
// ============================================================================

export async function getIntegrations(signal?: AbortSignal): Promise<Integration[]> {
  await delay(signal)
  return INTEGRATIONS_V2
}

export async function getHistory(integrationId: string, signal?: AbortSignal): Promise<HistoryEvent[]> {
  await delay(signal)
  return HISTORY_V2[integrationId] ?? []
}

export async function fetchReadonlyEvent(eventId: string, signal?: AbortSignal): Promise<ReadonlyEvent | null> {
  await delay(signal)
  return READONLY_EVENTS[eventId] ?? null
}

export async function getAuditLog(signal?: AbortSignal): Promise<AuditEvent[]> {
  await delay(signal)
  return ALL_EVENTS
}

export async function getConflicts(integrationId: string, signal?: AbortSignal): Promise<ReviewItem[]> {
  await delay(signal)
  return CONFLICTS_V2.filter(
    (c) => c.source.toLowerCase() === integrationId.toLowerCase()
  )
}

export async function fetchSync(integrationId: string, signal?: AbortSignal): Promise<ReviewItem[]> {
  const syncData = await requestSync(integrationId, signal)
  const source = syncData.application_name ?? integrationId
  const changes = syncData.changes ?? []

  return changes.map((change) => mapToReviewItem(change, source))
}

export async function applySync(integrationId: string, total: number, signal?: AbortSignal): Promise<{ success: boolean }> {
  // Purely local mock delay to simulate an API call
  await delay(signal)
  console.log(`Mock: Applied ${total} changes for ${integrationId}`)
  return { success: true }
}

// Re-export error classes
export { SyncApiClientError, SyncApiError, SyncApiGatewayError,SyncApiServerError } from './errors'
export { getErrorMessage,isSyncApiError } from './errors'