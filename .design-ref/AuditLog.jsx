
// Audit Log — global timeline of all sync events across all integrations

const ALL_EVENTS = [
  { id:'e01', ts:'Today, 9:43 AM',    integration:'HubSpot',    status:'conflict', actor:'auto',     summary:'3 conflicts detected, pending review',     fields:['user.email','user.phone','user.status'], version:'v0.89' },
  { id:'e02', ts:'Today, 9:56 AM',    integration:'Salesforce', status:'synced',   actor:'auto',     summary:'5 leads updated',                          fields:['lead.score','lead.stage','lead.owner','lead.lastContact','lead.nextStep'], version:'v1.24' },
  { id:'e03', ts:'Today, 8:58 AM',    integration:'Slack',      status:'error',    actor:'auto',     summary:'502 — integration server unreachable',      fields:[], version:'v1.11' },
  { id:'e04', ts:'Today, 7:12 AM',    integration:'HubSpot',    status:'synced',   actor:'auto',     summary:'12 fields updated automatically',           fields:['contact.email','contact.title','deal.stage','deal.amount','deal.closeDate','contact.phone','contact.company'], version:'v0.88' },
  { id:'e05', ts:'Today, 6:58 AM',    integration:'Intercom',   status:'synced',   actor:'auto',     summary:'14 customer profiles updated',              fields:['profile.email','profile.name','profile.plan'], version:'v1.03' },
  { id:'e06', ts:'Today, 6:00 AM',    integration:'Salesforce', status:'synced',   actor:'auto',     summary:'18 contacts synchronized',                  fields:['contact.email','contact.phone'], version:'v1.23' },
  { id:'e07', ts:'Yesterday, 6:04 PM',integration:'HubSpot',    status:'synced',   actor:'auto',     summary:'4 new contacts imported',                   fields:['contact.name','contact.email'], version:'v0.87' },
  { id:'e08', ts:'Yesterday, 2:15 PM',integration:'Salesforce', status:'synced',   actor:'auto',     summary:'2 opportunities updated',                   fields:['opportunity.stage','opportunity.value'], version:'v1.22' },
  { id:'e09', ts:'Yesterday, 12:00 PM',integration:'Slack',     status:'synced',   actor:'auto',     summary:'3 users provisioned',                       fields:['user.name','user.email','user.role'], version:'v1.10' },
  { id:'e10', ts:'Yesterday, 10:30 AM',integration:'HubSpot',   status:'synced',   actor:'Sarah K.', summary:'1 conflict resolved manually: user.status', fields:['user.status'], version:'v0.86', resolvedBy:'Sarah K.', note:'Confirmed with customer directly.' },
  { id:'e11', ts:'Yesterday, 8:55 AM',integration:'Notion',     status:'synced',   actor:'auto',     summary:'6 pages exported',                          fields:['page.title','page.content'], version:'v0.45' },
  { id:'e12', ts:'2 days ago, 9:00 AM',integration:'HubSpot',   status:'synced',   actor:'Marcus T.',summary:'Bulk import: 89 records',                  fields:[], version:'v0.85', resolvedBy:'Marcus T.' },
];

window.ALL_EVENTS = ALL_EVENTS;

function AuditLog({ onBack, onOpenReview }) {
  const [filter, setFilter] = React.useState('all'); // all | conflict | error | synced
  const [integrationFilter, setIntegrationFilter] = React.useState('all');
  const [expanded, setExpanded] = React.useState(null);

  const integrations = ['all', ...Array.from(new Set(ALL_EVENTS.map(e => e.integration)))];

  const filtered = ALL_EVENTS.filter(e => {
    if (filter !== 'all' && e.status !== filter) return false;
    if (integrationFilter !== 'all' && e.integration !== integrationFilter) return false;
    return true;
  });

  const statusConfig = {
    synced:   { dot: DS2.success,  label: 'Synced',   bg: DS2.successBg,  text: DS2.success,  border: DS2.successBorder },
    error:    { dot: DS2.error,    label: 'Error',     bg: DS2.errorBg,    text: DS2.error,    border: DS2.errorBorder },
    conflict: { dot: DS2.warning,  label: 'Conflict',  bg: DS2.warningBg,  text: DS2.warning,  border: DS2.warningBorder },
  };

  return (
    <div style={{ minHeight: '100vh', background: DS2.bg, fontFamily: DS2.font }}>
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '36px 24px' }}>

        {/* Page header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', color: DS2.body, fontSize: 13, fontFamily: DS2.font, padding: 0, display: 'flex', alignItems: 'center', gap: 4 }}>
            ← Back
          </button>
        </div>
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: DS2.navy, margin: 0, letterSpacing: '-0.03em' }}>Audit Log</h1>
          <p style={{ fontSize: 14, color: DS2.body, marginTop: 4 }}>
            Complete record of every sync event, change, and decision.
          </p>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
          {/* Status filter */}
          <div style={{ display: 'flex', gap: 4, background: DS2.white, border: `1px solid ${DS2.border}`, borderRadius: DS2.r.sm, padding: 3 }}>
            {['all','synced','conflict','error'].map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{
                fontFamily: DS2.font, fontSize: 12, fontWeight: 500, padding: '4px 12px',
                borderRadius: '4px', border: 'none', cursor: 'pointer',
                background: filter === f ? DS2.navy : 'transparent',
                color: filter === f ? '#fff' : DS2.body,
                textTransform: 'capitalize', transition: 'all 0.12s',
              }}>{f === 'all' ? 'All events' : f}</button>
            ))}
          </div>

          {/* Integration filter */}
          <select
            value={integrationFilter}
            onChange={e => setIntegrationFilter(e.target.value)}
            style={{
              fontFamily: DS2.font, fontSize: 12, color: DS2.label,
              border: `1px solid ${DS2.border}`, borderRadius: DS2.r.sm,
              padding: '6px 10px', background: DS2.white, cursor: 'pointer', outline: 'none',
            }}
          >
            {integrations.map(i => (
              <option key={i} value={i}>{i === 'all' ? 'All integrations' : i}</option>
            ))}
          </select>

          <span style={{ fontSize: 12, color: DS2.muted, marginLeft: 'auto' }}>
            {filtered.length} event{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0, position: 'relative' }}>
          {/* Vertical guide line */}
          <div style={{
            position: 'absolute', left: 9, top: 10, bottom: 10,
            width: 2, background: DS2.border, borderRadius: 1,
          }} />

          {filtered.map((event, i) => {
            const sc = statusConfig[event.status];
            const isOpen = expanded === event.id;
            return (
              <div key={event.id} style={{ display: 'flex', gap: 16, paddingBottom: 12 }}>
                {/* Timeline dot */}
                <div style={{ paddingTop: 12, flexShrink: 0 }}>
                  <div style={{
                    width: 20, height: 20, borderRadius: '50%',
                    background: sc.bg, border: `2px solid ${sc.border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    position: 'relative', zIndex: 1,
                  }}>
                    <span style={{ fontSize: 9, fontWeight: 700, color: sc.text }}>
                      {event.status === 'synced' ? '✓' : event.status === 'error' ? '!' : '⚡'}
                    </span>
                  </div>
                </div>

                {/* Event card */}
                <div style={{
                  flex: 1, background: DS2.white, border: `1px solid ${DS2.border}`,
                  borderRadius: DS2.r.md, overflow: 'hidden',
                  boxShadow: isOpen ? DS2.shadow.sm : DS2.shadow.xs,
                  transition: 'box-shadow 0.15s',
                }}>
                  <div
                    onClick={() => setExpanded(isOpen ? null : event.id)}
                    style={{
                      padding: '12px 16px', cursor: 'pointer',
                      display: 'flex', alignItems: 'flex-start', gap: 12,
                      background: isOpen ? '#fafbff' : DS2.white,
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 3 }}>
                        <IntLogo name={event.integration} size={18} />
                        <span style={{ fontSize: 13, fontWeight: 600, color: DS2.navy }}>{event.integration}</span>
                        <span style={{ fontSize: 12, color: DS2.muted }}>·</span>
                        <span style={{ fontSize: 12, color: DS2.body }}>{event.summary}</span>
                      </div>
                      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: 11, color: DS2.muted }}>{event.ts}</span>
                        {event.actor !== 'auto' && (
                          <span style={{ fontSize: 11, color: DS2.body }}>by {event.actor}</span>
                        )}
                        <span style={{
                          fontSize: 10, fontFamily: DS2.mono, color: DS2.purple,
                          background: 'rgba(3,105,161,0.07)', border: `1px solid rgba(3,105,161,0.15)`,
                          borderRadius: '3px', padding: '1px 5px',
                        }}>{event.version}</span>
                        {event.note && (
                          <span style={{ fontSize: 11, color: DS2.body, fontStyle: 'italic' }}>"{event.note}"</span>
                        )}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                      <span style={{
                        fontSize: 11, fontWeight: 500, padding: '2px 8px', borderRadius: '20px',
                        background: sc.bg, color: sc.text, border: `1px solid ${sc.border}`,
                      }}>{sc.label}</span>
                      {READONLY_EVENTS[event.id] && (
                        <button
                          onClick={e => { e.stopPropagation(); onOpenReview(event.id); }}
                          style={{
                            fontFamily: DS2.font, fontSize: 11, fontWeight: 500,
                            color: DS2.purple, background: 'rgba(3,105,161,0.07)',
                            border: '1px solid rgba(3,105,161,0.2)',
                            borderRadius: DS2.r.sm, padding: '2px 8px', cursor: 'pointer',
                            whiteSpace: 'nowrap',
                          }}
                        >View changes →</button>
                      )}
                      <span style={{ fontSize: 12, color: DS2.muted }}>{isOpen ? '▲' : '▼'}</span>
                    </div>
                  </div>

                  {/* Expanded detail */}
                  {isOpen && event.fields.length > 0 && (
                    <div style={{ borderTop: `1px solid ${DS2.border}`, padding: '12px 16px', background: '#fafbff' }}>
                      <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: DS2.muted, marginBottom: 8 }}>
                        Fields affected
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {event.fields.map(f => (
                          <span key={f} style={{
                            fontSize: 11, fontFamily: DS2.mono, color: DS2.label,
                            background: DS2.white, border: `1px solid ${DS2.border}`,
                            borderRadius: '4px', padding: '3px 8px',
                          }}>{f}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  {isOpen && event.fields.length === 0 && event.status !== 'error' && (
                    <div style={{ borderTop: `1px solid ${DS2.border}`, padding: '12px 16px', background: '#fafbff', fontSize: 12, color: DS2.muted }}>
                      Field-level detail not available for bulk events.
                    </div>
                  )}
                  {isOpen && event.status === 'error' && (
                    <div style={{ borderTop: `1px solid ${DS2.border}`, padding: '12px 16px', background: DS2.errorBg }}>
                      <div style={{ fontSize: 12, color: DS2.error, fontWeight: 500 }}>502 Gateway Error — integration server was unreachable at time of sync.</div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

window.AuditLog = AuditLog;
