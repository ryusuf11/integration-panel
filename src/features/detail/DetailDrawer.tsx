import { T } from '../../lib/tokens';
import type { Integration, HistoryEvent } from '../../lib/mockData';
import { READONLY_EVENTS } from '../../lib/mockData';
import type { SyncError } from './SyncErrorCallout';
import type { SimulateMode } from '../../api/sync';
import { IntLogo } from '../../components/IntLogo';
import { StatusPill } from '../../components/StatusPill';
import { Btn } from '../../components/Btn';
import { SyncErrorCallout } from './SyncErrorCallout';
import { DemoModePills } from './DemoModePills';

interface DetailDrawerProps {
  integration: Integration;
  history: Record<string, HistoryEvent[]>;
  onClose: () => void;
  onSyncNow: () => void;
  syncing: boolean;
  drawerError: SyncError | null;
  onRetry: () => void;
  onDismissError: () => void;
  onOpenHistoryReview: (eventId: string) => void;
  simulateMode: SimulateMode;
  onSimulateModeChange: (mode: SimulateMode) => void;
}

export function DetailDrawer({
  integration,
  history,
  onClose,
  onSyncNow,
  syncing,
  drawerError,
  onRetry,
  onDismissError,
  onOpenHistoryReview,
  simulateMode,
  onSimulateModeChange,
}: DetailDrawerProps) {
  const hist = (history[integration.id] ?? []).slice(0, 4);

  return (
    <>
      <div onClick={onClose} style={{
        position: 'fixed', inset: 0, background: 'rgba(6,27,49,0.25)',
        zIndex: 200, animation: 'fadein 0.18s ease', right: 480,
      }} />
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0, width: 480,
        background: T.white, zIndex: 201, display: 'flex', flexDirection: 'column',
        boxShadow: '-8px 0 40px rgba(6,27,49,0.12)',
        animation: 'slidein 0.22s ease', overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{ padding: '22px 24px 18px', borderBottom: `1px solid ${T.border}`, background: '#fafbff' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <IntLogo name={integration.name} size={38} />
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: T.navy, letterSpacing: '-0.03em', lineHeight: 1.2 }}>
                  {integration.name}
                </div>
                <div style={{ fontSize: 12, color: T.body, marginTop: 2 }}>
                  {integration.category} · {integration.records?.toLocaleString()} records
                </div>
              </div>
            </div>
            <button onClick={onClose} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: T.muted, fontSize: 18, lineHeight: 1, padding: '4px 6px',
              borderRadius: T.r.sm, transition: 'background 0.12s',
            }}>×</button>
          </div>

          {/* Demo mode pills — always visible */}
          <div style={{ marginBottom: 12 }}>
            <DemoModePills simulateMode={simulateMode} onChange={onSimulateModeChange} />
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

          {drawerError && (
            <SyncErrorCallout
              error={drawerError}
              integrationName={integration.name}
              onRetry={onRetry}
              onDismiss={onDismissError}
            />
          )}

          {!drawerError && integration.status === 'conflict' && (
            <div style={{
              fontSize: 12, color: T.body, background: T.warningBg,
              border: `1px solid ${T.warningBorder}`, borderRadius: T.r.sm,
              padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 6,
            }}>
              <span style={{ fontSize: 13 }}>⚡</span>
              Last sync found <strong style={{ color: T.navy }}>{integration.conflicts} unresolved field{integration.conflicts !== 1 ? 's' : ''}</strong>.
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
                background: T.bg, borderRadius: T.r.sm, padding: '11px 14px',
                border: `1px solid ${T.border}`,
              }}>
                <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: T.muted, marginBottom: 5 }}>
                  {m.label}
                </div>
                <div style={{ fontSize: 13, fontWeight: 600, color: T.navy, fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.01em' }}>
                  {m.value}
                </div>
              </div>
            ))}
          </div>

          {/* History */}
          {hist.length > 0 && (
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: T.muted, marginBottom: 10 }}>
                Recent Activity
              </div>
              <div style={{ border: `1px solid ${T.border}`, borderRadius: T.r.md, overflow: 'hidden' }}>
                {hist.map((h, i) => {
                  const dotColor: Record<string, string> = { synced: T.success, error: T.error, conflict: T.warning };
                  return (
                    <div key={h.id} style={{
                      padding: '11px 16px',
                      borderBottom: i < hist.length - 1 ? `1px solid ${T.border}` : 'none',
                      background: T.white, display: 'flex', gap: 10, alignItems: 'center',
                    }}>
                      <span style={{ width: 7, height: 7, borderRadius: '50%', background: dotColor[h.status] ?? T.muted, flexShrink: 0 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 12, fontWeight: 500, color: T.label, lineHeight: 1.4 }}>{h.label}</div>
                        <div style={{ fontSize: 11, color: T.muted, marginTop: 2 }}>{h.ts}</div>
                      </div>
                      <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexShrink: 0 }}>
                        <span style={{
                          fontSize: 10, fontFamily: T.mono, color: T.purple,
                          background: 'rgba(83,58,253,0.07)', border: '1px solid rgba(83,58,253,0.15)',
                          borderRadius: '4px', padding: '1px 6px',
                        }}>{h.version}</span>
                        {READONLY_EVENTS[h.id] && (
                          <button onClick={() => onOpenHistoryReview(h.id)} style={{
                            fontFamily: T.font, fontSize: 10, fontWeight: 600,
                            color: T.purple, background: 'transparent',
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
