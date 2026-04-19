import type {
  AuditEvent,
  HistoryEvent,
  Integration,
  ReadonlyEvent,
  ReviewItem,
  SyncApiData,
} from '@/api/types';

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
    { id: 'h4', ts: 'Today, 7:12 AM',       status: 'synced',   label: '12 fields updated automatically', version: 'v0.88' },
    { id: 'h3', ts: 'Yesterday, 6:04 PM',   status: 'synced',   label: '4 new contacts imported',         version: 'v0.87' },
    { id: 'h2', ts: 'Yesterday, 10:30 AM',  status: 'synced',   label: '1 conflict resolved by Sarah K.', version: 'v0.86' },
  ],
  salesforce: [
    { id: 's4', ts: 'Today, 10:15 AM',     status: 'synced', label: '11 complex updates processed', version: 'v1.25' },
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
  s4: {
    title: 'Salesforce sync — 11 complex updates',
    ts: 'Today, 10:15 AM', version: 'v1.25', source: 'Salesforce',
    items: [
      { id: 'change_001', type: 'delete', entity: 'User', recordName: 'User', field: 'id', label: 'user.id', currentValue: '7c8d9e0f-1a2b-3c4d-5e6f-7a8b9c0d1e2f', newValue: '', source: 'Salesforce', resolution: null },
      { id: 'change_002', type: 'update', entity: 'User', recordName: 'User', field: 'phone', label: 'user.phone', currentValue: '+1-800-555-0101', newValue: '+1-800-555-0199', source: 'Salesforce', resolution: null },
      { id: 'change_003', type: 'update', entity: 'User', recordName: 'User', field: 'email', label: 'user.email', currentValue: 'alice@techcorp.com', newValue: 'alice.wong@techcorp.com', source: 'Salesforce', resolution: null },
      { id: 'change_004', type: 'update', entity: 'User', recordName: 'User', field: 'name', label: 'user.name', currentValue: 'Charlie B.', newValue: 'Charlie Brown', source: 'Salesforce', resolution: null },
      { id: 'change_005', type: 'update', entity: 'User', recordName: 'User', field: 'role', label: 'user.role', currentValue: 'guest', newValue: 'user', source: 'Salesforce', resolution: null },
      { id: 'change_006', type: 'update', entity: 'User', recordName: 'User', field: 'status', label: 'user.status', currentValue: 'suspended', newValue: 'active', source: 'Salesforce', resolution: null },
      { id: 'change_007', type: 'update', entity: 'User', recordName: 'User', field: 'email', label: 'user.email', currentValue: 'bob.old@corp.com', newValue: 'bob@corp.com', source: 'Salesforce', resolution: null },
      { id: 'change_008', type: 'update', entity: 'Key', recordName: 'Key', field: 'key_type', label: 'key.key_type', currentValue: 'temporary', newValue: 'permanent', source: 'Salesforce', resolution: null },
      { id: 'change_009', type: 'add', entity: 'Key', recordName: 'Key', field: 'id', label: 'key.id', currentValue: '', newValue: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', source: 'Salesforce', resolution: null },
      { id: 'change_010', type: 'update', entity: 'User', recordName: 'User', field: 'name', label: 'user.name', currentValue: 'Alice Tan', newValue: 'Alice Tan-Wong', source: 'Salesforce', resolution: null },
      { id: 'change_011', type: 'delete', entity: 'Key', recordName: 'Key', field: 'id', label: 'key.id', currentValue: 'd4e5f6a7-b8c9-0d1e-2f3a-4b5c6d7e8f90', newValue: '', source: 'Salesforce', resolution: null },
    ],
  }
};

export const ALL_EVENTS: AuditEvent[] = [
  { id: 's4', ts: 'Today, 10:15 AM',      integration: 'Salesforce', status: 'synced',   actor: 'auto',     summary: '11 complex updates processed',                      fields: ['user.id','user.phone','user.email','user.name','user.role','user.status','key.key_type','key.id'], version: 'v1.25' },
  { id: 'e01', ts: 'Today, 9:43 AM',      integration: 'HubSpot',    status: 'synced',   actor: 'auto',     summary: '3 conflicts resolved automatically',                fields: ['user.email','user.phone','user.status'], version: 'v0.89' },
  { id: 'e02', ts: 'Today, 9:56 AM',      integration: 'Salesforce', status: 'synced',   actor: 'auto',     summary: '5 leads updated',                                   fields: ['lead.score','lead.stage','lead.owner','lead.lastContact','lead.nextStep'], version: 'v1.24' },
  { id: 'e03', ts: 'Today, 8:58 AM',      integration: 'Slack',      status: 'error',    actor: 'auto',     summary: '502 — integration server unreachable',               fields: [], version: 'v1.11' },
  { id: 'e04', ts: 'Today, 7:12 AM',      integration: 'HubSpot',    status: 'synced',   actor: 'auto',     summary: '12 fields updated automatically',                    fields: ['contact.email','contact.title','deal.stage','deal.amount','deal.closeDate','contact.phone','contact.company'], version: 'v0.88' },
  { id: 'e05', ts: 'Today, 6:58 AM',      integration: 'Intercom',   status: 'synced',   actor: 'auto',     summary: '14 customer profiles updated',                       fields: ['profile.email','profile.name','profile.plan'], version: 'v1.03' },
  { id: 'e06', ts: 'Today, 6:00 AM',      integration: 'Salesforce', status: 'synced',   actor: 'auto',     summary: '18 contacts synchronized',                          fields: ['contact.email','contact.phone'], version: 'v1.23' },
  { id: 'e07', ts: 'Yesterday, 6:04 PM',  integration: 'HubSpot',    status: 'synced',   actor: 'auto',     summary: '4 new contacts imported',                            fields: ['contact.name','contact.email'], version: 'v0.87' },
  { id: 'e08', ts: 'Yesterday, 21:15 PM',  integration: 'Salesforce', status: 'synced',   actor: 'auto',     summary: '2 opportunities updated',                           fields: ['opportunity.stage','opportunity.value'], version: 'v1.22' },
  { id: 'e09', ts: 'Yesterday, 12:00 PM', integration: 'Slack',      status: 'synced',   actor: 'auto',     summary: '3 users provisioned',                               fields: ['user.name','user.email','user.role'], version: 'v1.10' },
  { id: 'e10', ts: 'Yesterday, 10:30 AM', integration: 'HubSpot',    status: 'synced',   actor: 'Sarah K.', summary: '1 conflict resolved manually: user.status',         fields: ['user.status'], version: 'v0.86', resolvedBy: 'Sarah K.', note: 'Confirmed with customer directly.' },
  { id: 'e11', ts: 'Yesterday, 8:55 AM',  integration: 'Notion',     status: 'synced',   actor: 'auto',     summary: '6 pages exported',                                  fields: ['page.title','page.content'], version: 'v0.45' },
  { id: 'e12', ts: '2 days ago, 9:00 AM', integration: 'HubSpot',    status: 'synced',   actor: 'Marcus T.',summary: 'Bulk import: 89 records',                           fields: [], version: 'v0.85', resolvedBy: 'Marcus T.' },
];

export const REVIEWABLE_EVENT_IDS = new Set(Object.keys(READONLY_EVENTS));
