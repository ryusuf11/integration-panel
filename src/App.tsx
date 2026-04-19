import { useState } from 'react';

import type { Integration } from '@/api/types';
import { IntegrationsList } from '@/features/integrations/IntegrationsList';
import { DetailDrawer } from '@/features/detail/DetailDrawer';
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

      {selectedIntegration && (
        <DetailDrawer integration={selectedIntegration} onClose={handleCloseDetail} />
      )}
    </div>
  );
}
