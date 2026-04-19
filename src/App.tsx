import { useState } from 'react';

import type { Integration, ReviewItem } from '@/api/types';
import { DetailDrawer } from '@/features/detail/DetailDrawer';
import { IntegrationsList } from '@/features/integrations/IntegrationsList';
import { ConflictRow } from '@/features/review/ConflictRow';
import { CONFLICTS_V2, INTEGRATIONS_V2 } from '@/lib/mockData';
import { T } from '@/lib/tokens';

export default function App() {
  const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null);
  const [view, setView] = useState<'dashboard' | 'review'>('dashboard');
  const [reviewSource, setReviewSource] = useState<string>('');
  const [reviewItems, setReviewItems] = useState<ReviewItem[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleSelect = (integration: Integration) => {
    setSelectedIntegration(integration);
  };

  const handleCloseDetail = () => {
    setSelectedIntegration(null);
  };

  const handleResolveConflicts = () => {
    if (!selectedIntegration) return;
    setReviewSource(selectedIntegration.name);
    setReviewItems(CONFLICTS_V2);
    setSelectedIntegration(null);
    setView('review');
  };

  const handleApplyReview = () => {
    // Mock updating the status
    const target = INTEGRATIONS_V2.find(i => i.name === reviewSource);
    if (target) {
      target.status = 'synced';
      target.conflicts = 0;
    }
    setView('dashboard');
    setToastMessage('Conflicts resolved successfully');
    setTimeout(() => setToastMessage(null), 3000);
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

      {toastMessage && (
        <div style={{ position: 'fixed', top: 60, right: 24, background: '#10b981', color: 'white', padding: '12px 24px', borderRadius: 8, zIndex: 1000, fontWeight: 600 }}>
          {toastMessage}
        </div>
      )}

      {view === 'dashboard' && (
        <main>
          <IntegrationsList onSelect={handleSelect} />
        </main>
      )}

      {view === 'review' && (
        <main style={{ padding: '24px', maxWidth: 800, margin: '0 auto' }}>
          <h2>Review Conflicts: {reviewSource}</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {reviewItems.map(item => (
              <ConflictRow key={item.id} item={item} source={reviewSource} />
            ))}
          </div>
          <div style={{ marginTop: 24 }}>
            <button
              onClick={handleApplyReview}
              style={{
                background: '#533afd',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: 4,
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              Apply {reviewItems.length} changes
            </button>
          </div>
        </main>
      )}

      {selectedIntegration && (
        <DetailDrawer
          integration={selectedIntegration}
          onClose={handleCloseDetail}
          onResolveConflicts={handleResolveConflicts}
        />
      )}
    </div>
  );
}
