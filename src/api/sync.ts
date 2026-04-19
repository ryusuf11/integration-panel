import { 
  ALL_EVENTS, 
  CONFLICTS_V2, 
  HISTORY_V2, 
  INTEGRATIONS_V2} from '../lib/mockData';
import type { 
  AuditEvent, 
  HistoryEvent, 
  Integration, 
  ReviewItem, 
  SimulateMode, 
  SyncResult} from './types';

const delay = () => new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 300));

export async function getIntegrations(): Promise<Integration[]> {
  await delay();
  return INTEGRATIONS_V2;
}

export async function getHistory(integrationId: string): Promise<HistoryEvent[]> {
  await delay();
  return HISTORY_V2[integrationId] || [];
}

export async function getAuditLog(): Promise<AuditEvent[]> {
  await delay();
  return ALL_EVENTS;
}

export async function getConflicts(integrationId: string): Promise<ReviewItem[]> {
  await delay();
  return CONFLICTS_V2.filter(c => c.source.toLowerCase() === integrationId.toLowerCase());
}

export async function fetchSync(integrationId: string, mode: SimulateMode = 'live'): Promise<SyncResult> {
  await delay();
  if (mode === '500') throw new Error('Sync failed: Server error');
  if (mode === '502') throw new Error('Sync failed: Bad gateway');
  if (mode === '400') throw new Error('Sync failed: Bad request');
  
  return { status: 'success', message: 'Sync complete' };
}
