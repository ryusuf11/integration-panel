import { useState } from 'react';

import { IntLogo } from '../../components/IntLogo';
import { MiniSpinner } from '../../components/MiniSpinner';
import { StatusPill } from '../../components/StatusPill';
import type { Integration } from '../../lib/mockData';
import { T } from '../../lib/tokens';

interface IntegrationCardProps {
  integration: Integration;
  onClick: () => void;
}

export function IntegrationCard({ integration: i, onClick }: IntegrationCardProps) {
  const [hov, setHov] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      data-integration-id={i.id}
      style={{
        background: T.white, borderRadius: T.r.lg, cursor: 'pointer',
        border: `1px solid ${hov ? T.borderHover : T.border}`,
        boxShadow: hov ? T.shadow.md : T.shadow.xs,
        padding: '20px', transition: 'all 0.15s ease',
        transform: hov ? 'translateY(-1px)' : 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
        <IntLogo name={i.name} size={38} />
        <StatusPill status={i.status} compact />
      </div>
      <div style={{ fontSize: 15, fontWeight: 700, color: T.navy, marginBottom: 2, letterSpacing: '-0.02em' }}>
        {i.name}
      </div>
      <div style={{ fontSize: 12, color: T.body, marginBottom: 12 }}>{i.category}</div>

      {i.status === 'conflict' && (
        <div style={{ fontSize: 12, color: T.warning, fontWeight: 500 }}>
          {i.conflicts} field{i.conflicts > 1 ? 's' : ''} need your decision
        </div>
      )}
      {i.status === 'error' && (
        <div style={{ fontSize: 12, color: T.error, fontWeight: 500 }}>{i.errorMsg}</div>
      )}
      {i.status === 'syncing' && (
        <div style={{ fontSize: 12, color: T.syncing, display: 'flex', alignItems: 'center', gap: 5 }}>
          <MiniSpinner size={11} color={T.syncing} /> Syncing now…
        </div>
      )}
      {i.status === 'synced' && (
        <div style={{ fontSize: 12, color: T.body }}>Last synced {i.lastSync}</div>
      )}
    </div>
  );
}
