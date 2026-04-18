
// v2 Main views: Dashboard grid + Integration detail drawer

const INTEGRATIONS_V2 = [
  { id: 'hubspot',    name: 'HubSpot',    category: 'CRM',         status: 'conflict', conflicts: 3, lastSync: '15 min ago', version: 'v0.89', records: 892  },
  { id: 'salesforce', name: 'Salesforce', category: 'CRM',         status: 'synced',   conflicts: 0, lastSync: '2 min ago',  version: 'v1.24', records: 1240 },
  { id: 'stripe',     name: 'Stripe',     category: 'Payments',    status: 'syncing',  conflicts: 0, lastSync: 'In progress',version: 'v2.01', records: 3401 },
  { id: 'slack',      name: 'Slack',      category: 'Messaging',   status: 'error',    conflicts: 0, lastSync: '1 hr ago',   version: 'v1.11', records: 445,
    errorMsg: 'Server unreachable. Check connection.' },
  { id: 'notion',     name: 'Notion',     category: 'Productivity',status: 'synced',   conflicts: 0, lastSync: '1 hr ago',   version: 'v0.45', records: 234  },
  { id: 'intercom',   name: 'Intercom',   category: 'Support',     status: 'synced',   conflicts: 0, lastSync: '3 hr ago',   version: 'v1.03', records: 667  },
];

const HISTORY_V2 = {
  hubspot: [
    { id:'h5', ts:'Today, 9:43 AM',   status:'conflict', label:'3 conflicts need review',         version:'v0.89' },
    { id:'h4', ts:'Today, 7:12 AM',   status:'synced',   label:'12 fields updated automatically',  version:'v0.88' },
    { id:'h3', ts:'Yesterday, 6:04 PM',status:'synced',  label:'4 new contacts imported',          version:'v0.87' },
    { id:'h2', ts:'Yesterday, 10:30 AM',status:'synced', label:'1 conflict resolved by Sarah K.',  version:'v0.86' },
  ],
  salesforce: [
    { id:'s3', ts:'Today, 9:56 AM',   status:'synced',  label:'5 leads updated',                  version:'v1.24' },
    { id:'s2', ts:'Today, 6:00 AM',   status:'synced',  label:'18 contacts synchronized',         version:'v1.23' },
    { id:'s1', ts:'Yesterday, 2:15 PM',status:'synced', label:'2 opportunities updated',          version:'v1.22' },
  ],
  slack: [
    { id:'sl2', ts:'Today, 8:58 AM',  status:'error',   label:'502 — server unreachable',         version:'v1.11' },
    { id:'sl1', ts:'Yesterday, 12:00 PM',status:'synced',label:'3 users provisioned',             version:'v1.10' },
  ],
  stripe: [], notion: [
    { id:'n1', ts:'Today, 8:55 AM',   status:'synced',  label:'6 pages exported',                 version:'v0.45' },
  ],
  intercom: [
    { id:'ic1', ts:'Today, 6:58 AM',  status:'synced',  label:'14 profiles updated',              version:'v1.03' },
  ],
};

window.INTEGRATIONS_V2 = INTEGRATIONS_V2;
window.HISTORY_V2 = HISTORY_V2;

// ─── Dashboard ──────────────────────────────────────────────────────────────

function Dashboard({ integrations, onSelect, onSyncAll }) {
  const needsAttention = integrations.filter(i => i.status === 'conflict' || i.status === 'error');
  return (
    <div style={{ minHeight: '100vh', background: DS2.bg, fontFamily: DS2.font }}>
      <div style={{ maxWidth: 880, margin: '0 auto', padding: '40px 24px' }}>

        {/* Page title */}
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: DS2.navy, margin: 0, letterSpacing: '-0.03em' }}>
            Integrations
          </h1>
          <p style={{ fontSize: 14, color: DS2.body, marginTop: 4 }}>
            {integrations.length} connected services · last checked just now
          </p>
        </div>

        {/* Attention banner */}
        {needsAttention.length > 0 && (
          <div style={{
            background: DS2.warningBg, border: `1px solid ${DS2.warningBorder}`,
            borderRadius: DS2.r.md, padding: '14px 18px', marginBottom: 28,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
          }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <span style={{ fontSize: 16 }}>⚠️</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: DS2.navy }}>
                  {needsAttention.length} integration{needsAttention.length > 1 ? 's' : ''} need{needsAttention.length === 1 ? 's' : ''} your attention
                </div>
                <div style={{ fontSize: 12, color: DS2.label, marginTop: 1 }}>
                  {needsAttention.map(i => i.name).join(' and ')} {needsAttention.length === 1 ? 'has' : 'have'} issues that may affect your data.
                </div>
              </div>
            </div>
            <Btn variant="neutral" size="sm" onClick={() => onSelect(needsAttention[0])}>
              Review now →
            </Btn>
          </div>
        )}

        {/* Integration cards grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14 }}>
          {integrations.map(i => (
            <IntegrationCard key={i.id} integration={i} onClick={() => onSelect(i)} />
          ))}
        </div>
      </div>
    </div>
  );
}

function IntegrationCard({ integration: i, onClick }) {
  const [hov, setHov] = React.useState(false);
  const needsAction = i.status === 'conflict' || i.status === 'error';

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      data-integration-id={i.id}
      style={{
        background: DS2.white, borderRadius: DS2.r.lg, cursor: 'pointer',
        border: `1px solid ${hov ? DS2.borderHover : DS2.border}`,
        boxShadow: hov ? DS2.shadow.md : DS2.shadow.xs,
        padding: '20px', transition: 'all 0.15s ease',
        transform: hov ? 'translateY(-1px)' : 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
        <IntLogo name={i.name} size={38} />
        <StatusPill status={i.status} compact />
      </div>
      <div style={{ fontSize: 15, fontWeight: 700, color: DS2.navy, marginBottom: 2, letterSpacing: '-0.02em' }}>
        {i.name}
      </div>
      <div style={{ fontSize: 12, color: DS2.body, marginBottom: 12 }}>
        {i.category}
      </div>

      {/* Status line */}
      {i.status === 'conflict' && (
        <div style={{ fontSize: 12, color: DS2.warning, fontWeight: 500 }}>
          {i.conflicts} field{i.conflicts > 1 ? 's' : ''} need your decision
        </div>
      )}
      {i.status === 'error' && (
        <div style={{ fontSize: 12, color: DS2.error, fontWeight: 500 }}>
          {i.errorMsg}
        </div>
      )}
      {i.status === 'syncing' && (
        <div style={{ fontSize: 12, color: DS2.syncing, display: 'flex', alignItems: 'center', gap: 5 }}>
          <MiniSpinner size={11} color={DS2.syncing} /> Syncing now…
        </div>
      )}
      {i.status === 'synced' && (
        <div style={{ fontSize: 12, color: DS2.body }}>
          Last synced {i.lastSync}
        </div>
      )}
    </div>
  );
}

// ─── Detail Drawer ──────────────────────────────────────────────────────────

function DetailDrawer({ integration, history, onClose, onSyncNow, syncing, onOpenHistoryReview, drawerError, onRetry }) {
  if (!integration) return null;
  const hist = (history[integration.id] || []).slice(0, 4);

  return (
    <>
      {/* Backdrop */}
      <div onClick={onClose} style={{
        position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.25)',
        zIndex: 200, animation: 'v2-fadein 0.18s ease',
        right: 480,
      }} />
      {/* Drawer */}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0, width: 480,
        background: DS2.white, zIndex: 201, display: 'flex', flexDirection: 'column',
        boxShadow: '-8px 0 40px rgba(15,23,42,0.12)',
        animation: 'v2-slidein 0.22s ease',
        overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{ padding: '22px 24px 18px', borderBottom: `1px solid ${DS2.border}`, background: '#fafbff' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <IntLogo name={integration.name} size={38} />
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: DS2.navy, letterSpacing: '-0.03em', lineHeight: 1.2 }}>
                  {integration.name}
                </div>
                <div style={{ fontSize: 12, color: DS2.body, marginTop: 2 }}>{integration.category} · {integration.records?.toLocaleString()} records</div>
              </div>
            </div>
            <button onClick={onClose} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: DS2.muted, fontSize: 18, lineHeight: 1, padding: '4px 6px',
              borderRadius: DS2.r.sm, transition: 'background 0.12s',
            }}>×</button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <StatusPill status={drawerError ? 'error' : integration.status} />
            <Btn
              variant="primary" size="sm"
              loading={syncing}
              disabled={syncing || integration.status === 'syncing'}
              onClick={onSyncNow}
            >
              {syncing ? 'Syncing…' : '↻  Sync Now'}
            </Btn>
          </div>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* Inline error state — replaces toast, stays visible */}
          {drawerError && (
            <SyncErrorCallout error={drawerError} integrationName={integration.name} onRetry={onRetry} onDismiss={() => onRetry(null)} />
          )}

          {/* Conflict status hint — subtle, no extra CTA needed */}
          {!drawerError && integration.status === 'conflict' && (
            <div style={{
              fontSize: 12, color: DS2.body, background: DS2.warningBg,
              border: `1px solid ${DS2.warningBorder}`, borderRadius: DS2.r.sm,
              padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 6,
            }}>
              <span style={{ fontSize: 13 }}>⚡</span>
              Last sync found <strong style={{ color: DS2.navy }}>{integration.conflicts} unresolved field{integration.conflicts !== 1 ? 's' : ''}</strong>.
              Click Sync Now to review.
            </div>
          )}

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {[
              { label: 'Last sync', value: integration.lastSync },
              { label: 'Version',   value: integration.version },
              { label: 'Direction', value: '⇄ Bidirectional' },
              { label: 'Status',    value: drawerError ? 'Error' : integration.status.charAt(0).toUpperCase() + integration.status.slice(1) },
            ].map(m => (
              <div key={m.label} style={{
                background: DS2.bg, borderRadius: DS2.r.sm, padding: '11px 14px',
                border: `1px solid ${DS2.border}`,
              }}>
                <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: DS2.muted, marginBottom: 5 }}>
                  {m.label}
                </div>
                <div style={{ fontSize: 13, fontWeight: 600, color: DS2.navy, fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.01em' }}>
                  {m.value}
                </div>
              </div>
            ))}
          </div>

          {/* History */}
          {hist.length > 0 && (
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: DS2.muted, marginBottom: 10 }}>
                Recent Activity
              </div>
              <div style={{ border: `1px solid ${DS2.border}`, borderRadius: DS2.r.md, overflow: 'hidden' }}>
                {hist.map((h, i) => {
                  const dotColor = { synced: DS2.success, error: DS2.error, conflict: DS2.warning }[h.status] || DS2.muted;
                  return (
                    <div key={h.id} style={{
                      padding: '11px 16px',
                      borderBottom: i < hist.length - 1 ? `1px solid ${DS2.border}` : 'none',
                      background: DS2.white, display: 'flex', gap: 10, alignItems: 'center',
                    }}>
                      <span style={{ width: 7, height: 7, borderRadius: '50%', background: dotColor, flexShrink: 0 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 12, fontWeight: 500, color: DS2.label, lineHeight: 1.4 }}>{h.label}</div>
                        <div style={{ fontSize: 11, color: DS2.muted, marginTop: 2 }}>{h.ts}</div>
                      </div>
                      <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexShrink: 0 }}>
                        <span style={{
                          fontSize: 10, fontFamily: DS2.mono, color: DS2.purple,
                          background: 'rgba(3,105,161,0.07)', border: '1px solid rgba(3,105,161,0.15)',
                          borderRadius: '4px', padding: '1px 6px',
                        }}>{h.version}</span>
                        {window.READONLY_EVENTS?.[h.id] && onOpenHistoryReview && (
                          <button onClick={() => onOpenHistoryReview(h.id)} style={{
                            fontFamily: DS2.font, fontSize: 10, fontWeight: 600,
                            color: DS2.purple, background: 'transparent',
                            border: 'none', cursor: 'pointer', padding: 0,
                          }}>View →</button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// ─── Sync Error Callout ────────────────────────────────────────────────────

function SyncErrorCallout({ error, integrationName, onRetry, onDismiss }) {
  const configs = {
    400: {
      icon: '🔑', iconBg: '#fef9c3', iconBorder: '#fde047',
      title: 'Credentials need attention',
      body: `The connection to ${integrationName} was rejected. Your API key or access permissions may have changed.`,
      actions: [{ label: 'Go to Settings', variant: 'primary', fn: () => alert('Settings → ' + integrationName) }],
      hint: 'This usually happens when an API key is rotated or a permission is removed.',
      accentColor: DS2.warning, accentBg: '#fffbeb', accentBorder: DS2.warningBorder,
    },
    500: {
      icon: '⚙️', iconBg: '#fee2e2', iconBorder: '#fca5a5',
      title: 'Something went wrong on our end',
      body: `This isn't caused by ${integrationName} — portier encountered an internal error. It's almost always temporary.`,
      actions: [{ label: 'Retry now', variant: 'neutral', fn: onRetry }],
      hint: 'If this keeps happening, contact support.',
      accentColor: DS2.error, accentBg: DS2.errorBg, accentBorder: DS2.errorBorder,
    },
    502: {
      icon: '🔌', iconBg: '#ede9fe', iconBorder: '#c4b5fd',
      title: `${integrationName} is temporarily unreachable`,
      body: `${integrationName}'s server isn't responding. This is a ${integrationName}-side issue — not portier — and usually resolves in a few minutes.`,
      actions: [{ label: 'Try again', variant: 'neutral', fn: onRetry }],
      hint: 'You can safely close this and come back later.',
      accentColor: '#7c3aed', accentBg: '#f5f3ff', accentBorder: '#ddd6fe',
    },
    NET: {
      icon: '📡', iconBg: '#f1f5f9', iconBorder: DS2.border,
      title: 'No network connection',
      body: 'Check your internet connection and try again.',
      actions: [{ label: 'Retry', variant: 'neutral', fn: onRetry }],
      hint: null,
      accentColor: DS2.muted, accentBg: DS2.bg, accentBorder: DS2.border,
    },
  };

  const c = configs[error.code] || {
    icon: '⚠️', iconBg: DS2.errorBg, iconBorder: DS2.errorBorder,
    title: `Error ${error.code}`, body: error.msg,
    actions: [{ label: 'Retry', variant: 'neutral', fn: onRetry }],
    hint: null,
    accentColor: DS2.error, accentBg: DS2.errorBg, accentBorder: DS2.errorBorder,
  };

  return (
    <div style={{
      background: c.accentBg, border: `1px solid ${c.accentBorder}`,
      borderRadius: DS2.r.md, overflow: 'hidden',
    }}>
      {/* Top accent bar */}
      <div style={{ height: 3, background: c.accentColor }} />
      <div style={{ padding: '16px 18px' }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          {/* Icon bubble */}
          <div style={{
            width: 36, height: 36, borderRadius: DS2.r.sm, flexShrink: 0,
            background: c.iconBg, border: `1px solid ${c.iconBorder}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
          }}>{c.icon}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: DS2.navy, marginBottom: 4, letterSpacing: '-0.01em' }}>
              {c.title}
            </div>
            <div style={{ fontSize: 12, color: DS2.label, lineHeight: 1.6, marginBottom: 12 }}>
              {c.body}
            </div>
            {/* Actions */}
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              {c.actions.map((a, i) => (
                <Btn key={i} variant={a.variant} size="sm" onClick={a.fn}>{a.label}</Btn>
              ))}
              <button onClick={onDismiss} style={{
                fontSize: 12, color: DS2.muted, background: 'none', border: 'none',
                cursor: 'pointer', padding: 0, fontFamily: DS2.font,
              }}>Dismiss</button>
            </div>
            {/* Hint */}
            {c.hint && (
              <div style={{ marginTop: 10, fontSize: 11, color: DS2.muted, lineHeight: 1.5 }}>
                {c.hint}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SyncPreviewCard({ data, onApply, onDismiss, applying, integrationName }) {
  const changes = data?.sync_approval?.changes || [];
  const appName = data?.sync_approval?.application_name || integrationName;
  return (
    <div style={{ border: `1px solid ${DS2.purpleBorder}`, borderRadius: DS2.r.md, overflow: 'hidden' }}>
      <div style={{ background: DS2.purpleLight, padding: '12px 16px', borderBottom: `1px solid ${DS2.purpleBorder}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: DS2.navy }}>{changes.length} update{changes.length !== 1 ? 's' : ''} from {appName}</div>
          <div style={{ fontSize: 12, color: DS2.body, marginTop: 1 }}>Review before applying</div>
        </div>
        <button onClick={onDismiss} style={{ background: 'none', border: 'none', cursor: 'pointer', color: DS2.muted, fontSize: 18 }}>×</button>
      </div>
      {changes.map((c, i) => (
        <div key={c.id} style={{ padding: '12px 16px', borderBottom: i < changes.length - 1 ? `1px solid ${DS2.border}` : 'none', background: DS2.white }}>
          <div style={{ fontSize: 11, fontFamily: DS2.mono, color: DS2.body, marginBottom: 6 }}>{c.field_name}</div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ fontSize: 12, fontFamily: DS2.mono, color: DS2.error, textDecoration: 'line-through' }}>{c.current_value}</span>
            <span style={{ fontSize: 12, color: DS2.muted }}>→</span>
            <span style={{ fontSize: 12, fontFamily: DS2.mono, color: DS2.success, fontWeight: 600 }}>{c.new_value}</span>
          </div>
        </div>
      ))}
      <div style={{ padding: '10px 16px', background: DS2.bg, display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
        <Btn variant="neutral" size="sm" onClick={onDismiss}>Cancel</Btn>
        <Btn variant="primary" size="sm" onClick={onApply} loading={applying}>
          Apply {changes.length} change{changes.length !== 1 ? 's' : ''}
        </Btn>
      </div>
    </div>
  );
}

Object.assign(window, { Dashboard, DetailDrawer, INTEGRATIONS_V2, HISTORY_V2 });
