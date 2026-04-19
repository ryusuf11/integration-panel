import { useState } from 'react';

import type { Integration } from '@/api/types';
import { IntegrationsList } from '@/features/integrations/IntegrationsList';
import { T } from '@/lib/tokens';

export default function App() {
  const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null);

  const handleSelect = (integration: Integration) => {
    setSelectedIntegration(integration);
  };

  const handleCloseDetail = () => {
    setSelectedIntegration(null);
  };

  return (
    <div style={{ fontFamily: T.font, minHeight: '100vh', background: T.bg }}>
      <nav
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(10px)',
          borderBottom: `1px solid ${T.border}`,
          padding: '0 24px',
          height: 52,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: '7px',
              background: T.navy,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path
                d="M1.5 6.5h10M6.5 1.5l5 5-5 5"
                stroke="#fff"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span style={{ fontSize: 14, fontWeight: 700, color: T.navy, letterSpacing: '-0.02em' }}>
            portier
          </span>
        </div>
        <div
          style={{
            fontSize: 11,
            color: T.body,
            background: T.bg,
            border: `1px solid ${T.border}`,
            borderRadius: '20px',
            padding: '3px 10px',
          }}
        >
          Acme Corp
        </div>
      </nav>

      <main>
        <IntegrationsList onSelect={handleSelect} />
      </main>

      {/* Detail panel placeholder — wired up in Phase 4 */}
      {selectedIntegration && (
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
          {/* Backdrop */}
          <div
            onClick={handleCloseDetail}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(6,27,49,0.25)',
            }}
          />

          {/* Detail panel */}
          <div
            style={{
              position: 'relative',
              width: 420,
              height: '100vh',
              background: T.white,
              borderLeft: `1px solid ${T.border}`,
              boxShadow: T.shadow.md,
              display: 'flex',
              flexDirection: 'column',
              padding: '24px',
              gap: 16,
              overflowY: 'auto',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h2
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: T.navy,
                  fontFamily: T.font,
                  margin: 0,
                  letterSpacing: '-0.02em',
                }}
              >
                {selectedIntegration.name}
              </h2>
              <button
                onClick={handleCloseDetail}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: T.muted,
                  padding: 4,
                  borderRadius: T.r.sm,
                  lineHeight: 1,
                }}
                aria-label="Close"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <p style={{ fontSize: 13, color: T.body, fontFamily: T.font, margin: 0 }}>
              Detail view coming in Phase 4.
            </p>

            <dl style={{ fontSize: 13, fontFamily: T.font, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                ['Category', selectedIntegration.category],
                ['Status', selectedIntegration.status],
                ['Version', `v${selectedIntegration.version}`],
                ['Records', String(selectedIntegration.records)],
                ['Last Sync', selectedIntegration.lastSync],
              ].map(([label, value]) => (
                <div key={label} style={{ display: 'flex', gap: 12 }}>
                  <dt style={{ width: 80, color: T.muted, flexShrink: 0 }}>{label}</dt>
                  <dd style={{ color: T.navy, margin: 0, fontFeatureSettings: '"tnum"' }}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}
