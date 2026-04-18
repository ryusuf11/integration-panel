import { useState } from 'react';

import { IntLogo } from '../../components/IntLogo';
import { ALL_EVENTS, READONLY_EVENTS } from '../../lib/mockData';
import { T } from '../../lib/tokens';

interface AuditLogProps {
  onBack: () => void;
  onOpenReview: (eventId: string) => void;
}

const statusConfig: Record<string, { dot: string; label: string; bg: string; text: string; border: string }> = {
  synced:   { dot: T.success, label: 'Synced',   bg: T.successBg, text: T.success, border: T.successBorder },
  error:    { dot: T.error,   label: 'Error',     bg: T.errorBg,   text: T.error,   border: T.errorBorder },
  conflict: { dot: T.warning, label: 'Conflict',  bg: T.warningBg, text: T.warning, border: T.warningBorder },
};

export function AuditLog({ onBack, onOpenReview }: AuditLogProps) {
  const [filter, setFilter] = useState<'all' | 'synced' | 'conflict' | 'error'>('all');
  const [integrationFilter, setIntegrationFilter] = useState('all');
  const [expanded, setExpanded] = useState<string | null>(null);

  const integrations = ['all', ...Array.from(new Set(ALL_EVENTS.map(e => e.integration)))];

  const filtered = ALL_EVENTS.filter(e => {
    if (filter !== 'all' && e.status !== filter) return false;
    if (integrationFilter !== 'all' && e.integration !== integrationFilter) return false;
    return true;
  });

  return (
    <div style={{ minHeight: '100vh', background: T.bg, fontFamily: T.font }}>
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '36px 24px' }}>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', color: T.body, fontSize: 13, fontFamily: T.font, padding: 0, display: 'flex', alignItems: 'center', gap: 4 }}>
            ← Back
          </button>
        </div>
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: T.navy, margin: 0, letterSpacing: '-0.03em' }}>Audit Log</h1>
          <p style={{ fontSize: 14, color: T.body, marginTop: 4 }}>
            Complete record of every sync event, change, and decision.
          </p>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 4, background: T.white, border: `1px solid ${T.border}`, borderRadius: T.r.sm, padding: 3 }}>
            {(['all', 'synced', 'conflict', 'error'] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{
                fontFamily: T.font, fontSize: 12, fontWeight: 500, padding: '4px 12px',
                borderRadius: '4px', border: 'none', cursor: 'pointer',
                background: filter === f ? T.navy : 'transparent',
                color: filter === f ? '#fff' : T.body,
                textTransform: 'capitalize', transition: 'all 0.12s',
              }}>{f === 'all' ? 'All events' : f}</button>
            ))}
          </div>

          <select
            value={integrationFilter}
            onChange={e => setIntegrationFilter(e.target.value)}
            style={{
              fontFamily: T.font, fontSize: 12, color: T.label,
              border: `1px solid ${T.border}`, borderRadius: T.r.sm,
              padding: '6px 10px', background: T.white, cursor: 'pointer', outline: 'none',
            }}
          >
            {integrations.map(i => (
              <option key={i} value={i}>{i === 'all' ? 'All integrations' : i}</option>
            ))}
          </select>

          <span style={{ fontSize: 12, color: T.muted, marginLeft: 'auto' }}>
            {filtered.length} event{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0, position: 'relative' }}>
          <div style={{ position: 'absolute', left: 9, top: 10, bottom: 10, width: 2, background: T.border, borderRadius: 1 }} />

          {filtered.map((event) => {
            const sc = statusConfig[event.status];
            const isOpen = expanded === event.id;

            return (
              <div key={event.id} style={{ display: 'flex', gap: 16, paddingBottom: 12 }}>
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

                <div style={{
                  flex: 1, background: T.white, border: `1px solid ${T.border}`,
                  borderRadius: T.r.md, overflow: 'hidden',
                  boxShadow: isOpen ? T.shadow.sm : T.shadow.xs,
                  transition: 'box-shadow 0.15s',
                }}>
                  <div
                    onClick={() => setExpanded(isOpen ? null : event.id)}
                    style={{
                      padding: '12px 16px', cursor: 'pointer',
                      display: 'flex', alignItems: 'flex-start', gap: 12,
                      background: isOpen ? '#fafbff' : T.white,
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 3 }}>
                        <IntLogo name={event.integration} size={18} />
                        <span style={{ fontSize: 13, fontWeight: 600, color: T.navy }}>{event.integration}</span>
                        <span style={{ fontSize: 12, color: T.muted }}>·</span>
                        <span style={{ fontSize: 12, color: T.body }}>{event.summary}</span>
                      </div>
                      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: 11, color: T.muted }}>{event.ts}</span>
                        {event.actor !== 'auto' && (
                          <span style={{ fontSize: 11, color: T.body }}>by {event.actor}</span>
                        )}
                        <span style={{
                          fontSize: 10, fontFamily: T.mono, color: T.purple,
                          background: T.purpleLight, border: `1px solid ${T.purpleBorder}`,
                          borderRadius: '3px', padding: '1px 5px',
                        }}>{event.version}</span>
                        {event.note && (
                          <span style={{ fontSize: 11, color: T.body, fontStyle: 'italic' }}>"{event.note}"</span>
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
                            fontFamily: T.font, fontSize: 11, fontWeight: 500,
                            color: T.purple, background: T.purpleLight,
                            border: `1px solid ${T.purpleBorder}`,
                            borderRadius: T.r.sm, padding: '2px 8px', cursor: 'pointer',
                            whiteSpace: 'nowrap',
                          }}
                        >View changes →</button>
                      )}
                      <span style={{ fontSize: 12, color: T.muted }}>{isOpen ? '▲' : '▼'}</span>
                    </div>
                  </div>

                  {isOpen && event.fields.length > 0 && (
                    <div style={{ borderTop: `1px solid ${T.border}`, padding: '12px 16px', background: '#fafbff' }}>
                      <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: T.muted, marginBottom: 8 }}>
                        Fields affected
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {event.fields.map(f => (
                          <span key={f} style={{
                            fontSize: 11, fontFamily: T.mono, color: T.label,
                            background: T.white, border: `1px solid ${T.border}`,
                            borderRadius: '4px', padding: '3px 8px',
                          }}>{f}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  {isOpen && event.fields.length === 0 && event.status !== 'error' && (
                    <div style={{ borderTop: `1px solid ${T.border}`, padding: '12px 16px', background: '#fafbff', fontSize: 12, color: T.muted }}>
                      Field-level detail not available for bulk events.
                    </div>
                  )}
                  {isOpen && event.status === 'error' && (
                    <div style={{ borderTop: `1px solid ${T.border}`, padding: '12px 16px', background: T.errorBg }}>
                      <div style={{ fontSize: 12, color: T.error, fontWeight: 500 }}>502 Gateway Error — integration server was unreachable at time of sync.</div>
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
