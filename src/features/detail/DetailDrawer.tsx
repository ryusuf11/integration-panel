import { useState } from 'react';
import type { Integration } from '@/api/types';
import { MiniSpinner } from '@/components/MiniSpinner';
import { useSyncMutation } from '@/hooks/useSyncMutation';
import { T } from '@/lib/tokens';
import { DemoModePills } from './DemoModePills';
import type { SimulateMode } from './DemoModePills';

interface DetailDrawerProps {
  integration: Integration;
  onClose: () => void;
  onResolveConflicts?: () => void;
  onOpenHistoryReview?: (eventId: string) => void;
  onReviewFromSync?: (items: import('@/api/types').ReviewItem[], source: string) => void;
  drawerError?: { code: number | string; msg: string } | null;
  onSetDrawerError?: (err: { code: number | string; msg: string } | null) => void;
  isLoading?: boolean;
}

export function DetailDrawer({ integration, onClose, onResolveConflicts, isLoading = false }: DetailDrawerProps) {
  const [simulateMode, setSimulateMode] = useState<SimulateMode>('live');
  const { mutate, isPending } = useSyncMutation(integration.id);

  const handleSync = () => {
    mutate({ mode: simulateMode });
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'flex-end',
      }}
    >
      <div
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(6,27,49,0.25)',
        }}
      />

      <div
        style={{
          position: 'relative',
          width: 480,
          height: '100vh',
          background: '#ffffff',
          borderLeft: `1px solid ${T.border}`,
          boxShadow: 'rgba(50,50,93,0.25) 0px 30px 45px -30px, rgba(0,0,0,0.1) 0px 18px 36px -18px',
          display: 'flex',
          flexDirection: 'column',
          padding: '24px',
          gap: 24,
          overflowY: 'auto',
          fontFamily: T.font,
          fontFeatureSettings: '"ss01" 1',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#533afd',
              fontSize: 14,
              fontWeight: 600,
              padding: 0,
              display: 'flex',
              alignItems: 'center',
            }}
            aria-label="Back to Integrations"
          >
            ← Back to Integrations
          </button>
          
          <DemoModePills value={simulateMode} onChange={setSimulateMode} />
        </div>

        {isLoading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div style={{ width: '60%', height: 28, background: '#f1f5f9', borderRadius: 4, animation: 'pulse 2s infinite' }} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ width: 60, height: 14, background: '#f1f5f9', borderRadius: 2 }} />
                  <div style={{ width: 100, height: 16, background: '#f1f5f9', borderRadius: 2 }} />
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} style={{ width: '100%', height: 48, background: '#f1f5f9', borderRadius: 8, animation: 'pulse 2s infinite', animationDelay: `${i * 0.1}s` }} />
              ))}
            </div>
          </div>
        ) : (
          <>
            <h2
              style={{
                fontSize: 22,
                fontWeight: 300,
                color: '#061b31',
                margin: 0,
                letterSpacing: '-0.22px',
              }}
            >
              {integration.name}
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[
                ['Category', integration.category],
                ['Status', integration.status],
                ['Version', `v${integration.version}`],
                ['Records', String(integration.records)],
                ['Last Sync', integration.lastSync],
              ].map(([label, value]) => (
                <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <dt style={{ fontSize: 14, fontWeight: 300, textTransform: 'uppercase', color: '#94a3b8' }}>{label}</dt>
                  <dd style={{ fontSize: 14, color: '#061b31', margin: 0, fontFeatureSettings: '"tnum" 1' }}>{value}</dd>
                </div>
              ))}
            </div>

            <div>
              {integration.status === 'conflict' ? (
                <button
                  onClick={onResolveConflicts}
                  style={{
                    background: '#533afd',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: 4,
                    padding: '8px 16px',
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  Resolve {integration.conflicts} Conflicts
                </button>
              ) : (
                <button
                  onClick={handleSync}
                  disabled={isPending}
                  style={{
                    background: '#533afd',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: 4,
                    padding: '8px 16px',
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: isPending ? 'not-allowed' : 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    opacity: isPending ? 0.7 : 1,
                  }}
                >
                  {isPending && <MiniSpinner size={14} color="#ffffff" />}
                  {isPending ? 'Syncing...' : '↻ Sync Now'}
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
