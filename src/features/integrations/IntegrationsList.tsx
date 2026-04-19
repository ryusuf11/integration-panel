import { useEffect, useState } from 'react';

import { getIntegrations } from '@/api/sync';
import type { Integration } from '@/api/types';
import { EmptyState } from '@/components/EmptyState';
import { MiniSpinner } from '@/components/MiniSpinner';
import { T } from '@/lib/tokens';

import { IntegrationCard } from './IntegrationCard';

interface IntegrationsListProps {
  onSelect: (integration: Integration) => void;
}

export function IntegrationsList({ onSelect }: IntegrationsListProps) {
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchIntegrations = () => {
    setLoading(true);
    getIntegrations()
      .then((data) => {
        setIntegrations(data);
      })
      .catch(() => {
        setIntegrations([]);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    void getIntegrations()
      .then((data) => {
        setIntegrations(data);
      })
      .catch(() => {
        setIntegrations([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const needsAttention = integrations.filter(
    (i) => i.status === 'conflict' || i.status === 'error'
  );

  return (
    <div style={{ padding: '24px', maxWidth: 1100, margin: '0 auto' }}>
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 20,
        }}
      >
        <div>
          <h1
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: T.navy,
              fontFamily: T.font,
              margin: 0,
              lineHeight: 1.3,
              letterSpacing: '-0.02em',
            }}
          >
            Integrations
          </h1>
          {!loading && (
            <p
              style={{
                fontSize: 13,
                color: T.body,
                fontFamily: T.font,
                margin: '3px 0 0 0',
              }}
            >
              {integrations.length} integration{integrations.length !== 1 ? 's' : ''} connected
            </p>
          )}
        </div>

        {/* Refresh button */}
        <button
          onClick={fetchIntegrations}
          disabled={loading}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 13,
            fontWeight: 500,
            fontFamily: T.font,
            color: loading ? T.muted : T.purple,
            background: T.purpleLight,
            border: `1px solid ${T.purpleBorder}`,
            borderRadius: T.r.md,
            padding: '6px 14px',
            cursor: loading ? 'not-allowed' : 'pointer',
            transition: 'opacity 0.15s ease',
            opacity: loading ? 0.6 : 1,
          }}
        >
          {loading && <MiniSpinner size={12} color={T.purple} />}
          Refresh
        </button>
      </div>

      {/* Needs Attention Banner (D-05: conflict + error) */}
      {!loading && needsAttention.length > 0 && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: T.warningBg,
            border: `1px solid ${T.warningBorder}`,
            borderRadius: T.r.lg,
            padding: '10px 14px',
            marginBottom: 20,
            fontFamily: T.font,
          }}
        >
          {/* Warning icon */}
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" flexShrink={0 as never} style={{ flexShrink: 0 }}>
            <path
              d="M8 1.5L14.5 13H1.5L8 1.5Z"
              stroke={T.warning}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path d="M8 6v3.5" stroke={T.warning} strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="8" cy="11" r="0.75" fill={T.warning} />
          </svg>
          <span style={{ fontSize: 13, color: T.warning, fontWeight: 500 }}>
            {needsAttention.length} integration{needsAttention.length !== 1 ? 's' : ''} need
            {needsAttention.length === 1 ? 's' : ''} attention
          </span>
          <span style={{ fontSize: 12, color: T.body, marginLeft: 'auto' }}>
            {needsAttention.filter((i) => i.status === 'conflict').length} conflict
            {needsAttention.filter((i) => i.status === 'conflict').length !== 1 ? 's' : ''},&nbsp;
            {needsAttention.filter((i) => i.status === 'error').length} error
            {needsAttention.filter((i) => i.status === 'error').length !== 1 ? 's' : ''}
          </span>
        </div>
      )}

      {/* Loading state */}
      {loading && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '60px 0',
            gap: 12,
          }}
        >
          <MiniSpinner size={24} color={T.purple} />
          <span style={{ fontSize: 13, color: T.body, fontFamily: T.font }}>
            Loading integrations…
          </span>
        </div>
      )}

      {/* Empty state (D-04) */}
      {!loading && integrations.length === 0 && (
        <EmptyState
          title="No integrations found"
          description="Connect your first integration to start syncing data."
          onAction={fetchIntegrations}
          actionLabel="Refresh"
        />
      )}

      {/* Integration grid */}
      {!loading && integrations.length > 0 && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: 16,
          }}
        >
          {integrations.map((integration) => (
            <IntegrationCard
              key={integration.id}
              integration={integration}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
}
