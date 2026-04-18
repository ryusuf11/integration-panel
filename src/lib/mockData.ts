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

export const INTEGRATIONS_V2: Integration[] = [
  { id: 'hubspot',    name: 'HubSpot',    category: 'CRM',          status: 'conflict', conflicts: 3, lastSync: '15 min ago',  version: 'v0.89', records: 892  },
  { id: 'salesforce', name: 'Salesforce', category: 'CRM',          status: 'synced',   conflicts: 0, lastSync: '2 min ago',   version: 'v1.24', records: 1240 },
  { id: 'stripe',     name: 'Stripe',     category: 'Payments',     status: 'syncing',  conflicts: 0, lastSync: 'In progress', version: 'v2.01', records: 3401 },
  { id: 'slack',      name: 'Slack',      category: 'Messaging',    status: 'error',    conflicts: 0, lastSync: '1 hr ago',    version: 'v1.11', records: 445, errorMsg: 'Server unreachable. Check connection.' },
  { id: 'notion',     name: 'Notion',     category: 'Productivity', status: 'synced',   conflicts: 0, lastSync: '1 hr ago',    version: 'v0.45', records: 234  },
  { id: 'intercom',   name: 'Intercom',   category: 'Support',      status: 'synced',   conflicts: 0, lastSync: '3 hr ago',    version: 'v1.03', records: 667  },
];

export const HISTORY_V2: Record<string, HistoryEvent[]> = {
  hubspot: [
    { id: 'h5', ts: 'Today, 9:43 AM',       status: 'conflict', label: '3 conflicts need review',        version: 'v0.89' },
    { id: 'h4', ts: 'Today, 7:12 AM',       status: 'synced',   label: '12 fields updated automatically', version: 'v0.88' },
    { id: 'h3', ts: 'Yesterday, 6:04 PM',   status: 'synced',   label: '4 new contacts imported',         version: 'v0.87' },
    { id: 'h2', ts: 'Yesterday, 10:30 AM',  status: 'synced',   label: '1 conflict resolved by Sarah K.', version: 'v0.86' },
  ],
  salesforce: [
    { id: 's3', ts: 'Today, 9:56 AM',      status: 'synced', label: '5 leads updated',             version: 'v1.24' },
    { id: 's2', ts: 'Today, 6:00 AM',      status: 'synced', label: '18 contacts synchronized',    version: 'v1.23' },
    { id: 's1', ts: 'Yesterday, 2:15 PM',  status: 'synced', label: '2 opportunities updated',     version: 'v1.22' },
  ],
  slack: [
    { id: 'sl2', ts: 'Today, 8:58 AM',       status: 'error',  label: '502 — server unreachable', version: 'v1.11' },
    { id: 'sl1', ts: 'Yesterday, 12:00 PM',  status: 'synced', label: '3 users provisioned',      version: 'v1.10' },
  ],
  stripe: [],
  notion: [
    { id: 'n1', ts: 'Today, 8:55 AM', status: 'synced', label: '6 pages exported', version: 'v0.45' },
  ],
  intercom: [
    { id: 'ic1', ts: 'Today, 6:58 AM', status: 'synced', label: '14 profiles updated', version: 'v1.03' },
  ],
};

export const CONFLICTS_V2: ReviewItem[] = [
  { id: 'c1', type: 'conflict', entity: 'Contact', recordName: 'Evan Roth',  field: 'email',  label: 'Email Address',   currentValue: 'evan.temp@company.com',  newValue: 'evan@company.com',     source: 'HubSpot', resolution: null },
  { id: 'c2', type: 'conflict', entity: 'Contact', recordName: 'Evan Roth',  field: 'phone',  label: 'Phone Number',    currentValue: '+1 (415) 000-1234',       newValue: '+1 (628) 555-9876',    source: 'HubSpot', resolution: null },
  { id: 'c3', type: 'conflict', entity: 'Contact', recordName: 'Priya Nair', field: 'status', label: 'Account Status',  currentValue: 'active',                  newValue: 'suspended',            source: 'HubSpot', resolution: null, warning: 'Changing to "suspended" will prevent this user from logging in.' },
];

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

export function buildReviewItems(apiData: SyncApiData | null, existingConflicts: ReviewItem[]): ReviewItem[] {
  const items: ReviewItem[] = [];

  const changes = apiData?.sync_approval?.changes ?? [];
  changes.forEach(c => {
    const fieldParts = c.field_name.split('.');
    const rawLabel = fieldParts[fieldParts.length - 1] ?? c.field_name;
    const label = rawLabel.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

    items.push({
      id: c.id,
      type: 'update',
      entity: 'Contact',
      recordName: 'Evan Roth',
      field: c.field_name,
      label,
      currentValue: c.current_value,
      newValue: c.new_value,
      source: apiData?.sync_approval?.application_name ?? 'Integration',
      selected: true,
      resolution: null,
    });
  });

  (existingConflicts ?? []).forEach(c => {
    items.push({ ...c, resolution: null });
  });

  return items;
}

export const READONLY_EVENTS: Record<string, ReadonlyEvent> = {
  h5: {
    title: 'HubSpot sync — conflicts detected',
    ts: 'Today, 9:43 AM', version: 'v0.89', source: 'HubSpot',
    items: [
      { id: 'r1', type: 'conflict', entity: 'Contact', recordName: 'Evan Roth',  field: 'email',  label: 'Email Address',  currentValue: 'evan.temp@company.com', newValue: 'evan@company.com',    source: 'HubSpot', resolution: 'accept', resolvedBy: 'Sarah K.', note: '' },
      { id: 'r2', type: 'conflict', entity: 'Contact', recordName: 'Evan Roth',  field: 'phone',  label: 'Phone Number',   currentValue: '+1 (415) 000-1234',      newValue: '+1 (628) 555-9876',  source: 'HubSpot', resolution: 'keep',   resolvedBy: 'Sarah K.', note: '' },
      { id: 'r3', type: 'conflict', entity: 'Contact', recordName: 'Priya Nair', field: 'status', label: 'Account Status', currentValue: 'active',                 newValue: 'suspended',          source: 'HubSpot', resolution: 'keep',   resolvedBy: 'Sarah K.', note: 'Confirmed with customer — status should remain active.' },
    ],
  },
  h4: {
    title: 'HubSpot sync — 12 fields updated',
    ts: 'Today, 7:12 AM', version: 'v0.88', source: 'HubSpot',
    items: [
      { id: 'r4', type: 'update', entity: 'Contact', recordName: 'Evan Roth', field: 'contact.email', label: 'Email',      currentValue: 'old@domain.com', newValue: 'evan@company.com',  source: 'HubSpot', selected: true, resolution: null },
      { id: 'r5', type: 'update', entity: 'Contact', recordName: 'Evan Roth', field: 'contact.title', label: 'Job Title',  currentValue: 'Engineer',       newValue: 'Senior Engineer',   source: 'HubSpot', selected: true, resolution: null },
      { id: 'r6', type: 'update', entity: 'Deal',    recordName: 'Deal',      field: 'deal.stage',    label: 'Deal Stage', currentValue: 'Prospecting',    newValue: 'Qualified',         source: 'HubSpot', selected: true, resolution: null },
    ],
  },
  e10: {
    title: 'HubSpot conflict resolved by Sarah K.',
    ts: 'Yesterday, 10:30 AM', version: 'v0.86', source: 'HubSpot',
    items: [
      { id: 'r7', type: 'conflict', entity: 'Contact', recordName: 'Priya Nair', field: 'status', label: 'Account Status', currentValue: 'suspended', newValue: 'active', source: 'HubSpot', resolution: 'accept', resolvedBy: 'Sarah K.', note: 'Confirmed with customer directly.' },
    ],
  },
};

export const ALL_EVENTS: AuditEvent[] = [
  { id: 'e01', ts: 'Today, 9:43 AM',      integration: 'HubSpot',    status: 'conflict', actor: 'auto',     summary: '3 conflicts detected, pending review',              fields: ['user.email','user.phone','user.status'], version: 'v0.89' },
  { id: 'e02', ts: 'Today, 9:56 AM',      integration: 'Salesforce', status: 'synced',   actor: 'auto',     summary: '5 leads updated',                                   fields: ['lead.score','lead.stage','lead.owner','lead.lastContact','lead.nextStep'], version: 'v1.24' },
  { id: 'e03', ts: 'Today, 8:58 AM',      integration: 'Slack',      status: 'error',    actor: 'auto',     summary: '502 — integration server unreachable',               fields: [], version: 'v1.11' },
  { id: 'e04', ts: 'Today, 7:12 AM',      integration: 'HubSpot',    status: 'synced',   actor: 'auto',     summary: '12 fields updated automatically',                    fields: ['contact.email','contact.title','deal.stage','deal.amount','deal.closeDate','contact.phone','contact.company'], version: 'v0.88' },
  { id: 'e05', ts: 'Today, 6:58 AM',      integration: 'Intercom',   status: 'synced',   actor: 'auto',     summary: '14 customer profiles updated',                       fields: ['profile.email','profile.name','profile.plan'], version: 'v1.03' },
  { id: 'e06', ts: 'Today, 6:00 AM',      integration: 'Salesforce', status: 'synced',   actor: 'auto',     summary: '18 contacts synchronized',                          fields: ['contact.email','contact.phone'], version: 'v1.23' },
  { id: 'e07', ts: 'Yesterday, 6:04 PM',  integration: 'HubSpot',    status: 'synced',   actor: 'auto',     summary: '4 new contacts imported',                            fields: ['contact.name','contact.email'], version: 'v0.87' },
  { id: 'e08', ts: 'Yesterday, 2:15 PM',  integration: 'Salesforce', status: 'synced',   actor: 'auto',     summary: '2 opportunities updated',                           fields: ['opportunity.stage','opportunity.value'], version: 'v1.22' },
  { id: 'e09', ts: 'Yesterday, 12:00 PM', integration: 'Slack',      status: 'synced',   actor: 'auto',     summary: '3 users provisioned',                               fields: ['user.name','user.email','user.role'], version: 'v1.10' },
  { id: 'e10', ts: 'Yesterday, 10:30 AM', integration: 'HubSpot',    status: 'synced',   actor: 'Sarah K.', summary: '1 conflict resolved manually: user.status',         fields: ['user.status'], version: 'v0.86', resolvedBy: 'Sarah K.', note: 'Confirmed with customer directly.' },
  { id: 'e11', ts: 'Yesterday, 8:55 AM',  integration: 'Notion',     status: 'synced',   actor: 'auto',     summary: '6 pages exported',                                  fields: ['page.title','page.content'], version: 'v0.45' },
  { id: 'e12', ts: '2 days ago, 9:00 AM', integration: 'HubSpot',    status: 'synced',   actor: 'Marcus T.',summary: 'Bulk import: 89 records',                           fields: [], version: 'v0.85', resolvedBy: 'Marcus T.' },
];
