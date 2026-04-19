import {
  ALL_EVENTS,
  CONFLICTS_V2,
  HISTORY_V2,
  INTEGRATIONS_V2,
  READONLY_EVENTS} from '../lib/mockData';
import type {
  AuditEvent,
  HistoryEvent,
  Integration,
  ReadonlyEvent,
  ReviewItem,
  ReviewItemType,
  SyncChange} from './types';

const delay = () => new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 300));

export async function getIntegrations(): Promise<Integration[]> {
  await delay();
  return INTEGRATIONS_V2;
}

export async function getHistory(integrationId: string): Promise<HistoryEvent[]> {
  await delay();
  return HISTORY_V2[integrationId] || [];
}

export async function fetchReadonlyEvent(eventId: string): Promise<ReadonlyEvent | null> {
  await delay();
  return READONLY_EVENTS[eventId] || null;
}

export async function getAuditLog(): Promise<AuditEvent[]> {
  await delay();
  return ALL_EVENTS;
}

export async function getConflicts(integrationId: string): Promise<ReviewItem[]> {
  await delay();
  return CONFLICTS_V2.filter(c => c.source.toLowerCase() === integrationId.toLowerCase());
}

export async function fetchSync(integrationId: string): Promise<ReviewItem[]> {
  const url = `https://portier-takehometest.onrender.com/api/v1/data/sync?application_id=${encodeURIComponent(integrationId)}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Sync failed: HTTP ${response.status}`);
  }

  const json = await response.json();
  if (json.code !== 'SUCCESS') {
    throw new Error(`Sync failed: ${json.message || 'Unknown error'}`);
  }

  const applicationName = json.data?.sync_approval?.application_name || integrationId;
  const changes: SyncChange[] = json.data?.sync_approval?.changes || [];

  const items: ReviewItem[] = changes.map((change: SyncChange) => {
    // Attempt to extract entity and field from field_name, e.g. "user.status" -> entity "user", field "status"
    const parts = (change.field_name || '').split('.');
    const entity = parts.length > 1 ? parts[0] : 'Record';
    const field = parts.length > 1 ? parts.slice(1).join('.') : change.field_name;

    const mappedType: ReviewItemType = 'update';

    return {
      id: change.id,
      type: mappedType,
      entity: entity.charAt(0).toUpperCase() + entity.slice(1),
      recordName: entity,
      field: field,
      label: change.field_name,
      currentValue: change.current_value === undefined || change.current_value === null ? '' : String(change.current_value),
      newValue: change.new_value === undefined || change.new_value === null ? '' : String(change.new_value),
      source: applicationName,
      resolution: null,
    } as ReviewItem;
  });

  return items;
}
