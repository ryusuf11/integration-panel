import { useState } from 'react';

import type { Integration } from '@/api/types';
import { StatusPill } from '@/components/StatusPill';
import { T } from '@/lib/tokens';

interface IntegrationCardProps {
  integration: Integration;
  onSelect: (integration: Integration) => void;
}

function getServiceColor(name: string): string {
  const colors = [
    '#533afd',
    '#0ea5e9',
    '#16a34a',
    '#d97706',
    '#dc2626',
    '#7c3aed',
    '#0891b2',
    '#059669',
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

function getServiceInitials(name: string): string {
  return name
    .split(/[\s_-]+/)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join('');
}

function formatLastSync(lastSync: string): string {
  try {
    const date = new Date(lastSync);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMin = Math.floor(diffMs / 60000);
    if (diffMin < 1) return 'Just now';
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    const diffDays = Math.floor(diffHr / 24);
    return `${diffDays}d ago`;
  } catch {
    return lastSync;
  }
}

export function IntegrationCard({ integration, onSelect }: IntegrationCardProps) {
  const [hovered, setHovered] = useState(false);

  const serviceColor = getServiceColor(integration.name);
  const initials = getServiceInitials(integration.name);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(integration)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(integration);
        }
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: T.white,
        border: `1px solid ${hovered ? T.borderHover : T.border}`,
        borderRadius: T.r.xl,
        padding: '16px',
        cursor: 'pointer',
        transition: 'box-shadow 0.15s ease, border-color 0.15s ease, transform 0.15s ease',
        boxShadow: hovered ? T.shadow.sm : T.shadow.xs,
        transform: hovered ? 'translateY(-1px)' : 'translateY(0)',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        userSelect: 'none',
      }}
    >
      {/* Header: Icon + Name + Status */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        {/* Service Icon (colored initials) */}
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: T.r.lg,
            background: serviceColor,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            color: '#fff',
            fontSize: 12,
            fontWeight: 700,
            fontFamily: T.font,
            letterSpacing: '0.02em',
          }}
        >
          {initials}
        </div>

        {/* Name + Category */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: T.navy,
              fontFamily: T.font,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              lineHeight: 1.3,
            }}
          >
            {integration.name}
          </div>
          <div
            style={{
              fontSize: 12,
              color: T.muted,
              fontFamily: T.font,
              marginTop: 2,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {integration.category}
          </div>
        </div>

        {/* Status pill */}
        <StatusPill status={integration.status} compact />
      </div>

      {/* Footer: Last sync + Version */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: 10,
          borderTop: `1px solid ${T.border}`,
        }}
      >
        <div
          style={{
            fontSize: 12,
            color: T.body,
            fontFamily: T.font,
            fontFeatureSettings: '"tnum"',
          }}
        >
          {formatLastSync(integration.lastSync)}
        </div>
        <div
          style={{
            fontSize: 11,
            color: T.muted,
            fontFamily: T.mono,
            fontFeatureSettings: '"tnum"',
            background: T.bg,
            border: `1px solid ${T.border}`,
            borderRadius: T.r.sm,
            padding: '2px 6px',
            letterSpacing: '0.02em',
          }}
        >
          v{integration.version}
        </div>
      </div>
    </div>
  );
}
