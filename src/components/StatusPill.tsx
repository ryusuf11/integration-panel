import { T } from '../lib/tokens';
import type { IntegrationStatus } from '../lib/mockData';

interface StatusPillProps {
  status: IntegrationStatus;
  compact?: boolean;
}

const statusMap: Record<IntegrationStatus, { label: string; dot: string; bg: string; text: string; border: string; pulse?: boolean }> = {
  synced:   { label: 'Synced',   dot: T.success,  bg: T.successBg,  text: T.success,  border: T.successBorder },
  syncing:  { label: 'Syncing',  dot: T.syncing,  bg: T.syncingBg,  text: T.syncing,  border: T.syncingBorder,  pulse: true },
  conflict: { label: 'Conflict', dot: T.warning,  bg: T.warningBg,  text: T.warning,  border: T.warningBorder },
  error:    { label: 'Error',    dot: T.error,    bg: T.errorBg,    text: T.error,    border: T.errorBorder },
};

export function StatusPill({ status, compact }: StatusPillProps) {
  const c = statusMap[status] ?? statusMap.synced;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      background: c.bg, color: c.text, border: `1px solid ${c.border}`,
      borderRadius: '20px', padding: compact ? '2px 8px' : '3px 10px',
      fontSize: compact ? 11 : 12, fontWeight: 500, lineHeight: 1.4,
    }}>
      <span style={{
        width: compact ? 5 : 6, height: compact ? 5 : 6, borderRadius: '50%',
        background: c.dot, flexShrink: 0,
        animation: c.pulse ? 'pulse 1.4s ease-in-out infinite' : 'none',
      }} />
      {c.label}
    </span>
  );
}
