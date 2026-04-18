import { Btn } from '../../components/Btn';
import type { Integration } from '../../lib/mockData';
import { T } from '../../lib/tokens';
import { IntegrationCard } from './IntegrationCard';

interface IntegrationsListProps {
  integrations: Integration[];
  onSelect: (integration: Integration) => void;
}

export function IntegrationsList({ integrations, onSelect }: IntegrationsListProps) {
  const needsAttention = integrations.filter(i => i.status === 'conflict' || i.status === 'error');

  return (
    <div style={{ minHeight: '100vh', background: T.bg, fontFamily: T.font }}>
      <div style={{ maxWidth: 880, margin: '0 auto', padding: '40px 24px' }}>

        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: T.navy, margin: 0, letterSpacing: '-0.03em' }}>
            Integrations
          </h1>
          <p style={{ fontSize: 14, color: T.body, marginTop: 4 }}>
            {integrations.length} connected services · last checked just now
          </p>
        </div>

        {needsAttention.length > 0 && (
          <div style={{
            background: T.warningBg, border: `1px solid ${T.warningBorder}`,
            borderRadius: T.r.md, padding: '14px 18px', marginBottom: 28,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
          }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <span style={{ fontSize: 16 }}>⚠️</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: T.navy }}>
                  {needsAttention.length} integration{needsAttention.length > 1 ? 's' : ''} need{needsAttention.length === 1 ? 's' : ''} your attention
                </div>
                <div style={{ fontSize: 12, color: T.label, marginTop: 1 }}>
                  {needsAttention.map(i => i.name).join(' and ')} {needsAttention.length === 1 ? 'has' : 'have'} issues that may affect your data.
                </div>
              </div>
            </div>
            <Btn variant="neutral" size="sm" onClick={() => onSelect(needsAttention[0])}>
              Review now →
            </Btn>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14 }}>
          {integrations.map(i => (
            <IntegrationCard key={i.id} integration={i} onClick={() => onSelect(i)} />
          ))}
        </div>
      </div>
    </div>
  );
}
