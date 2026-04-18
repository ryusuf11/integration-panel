import { T } from '../../lib/tokens';
import { Btn } from '../../components/Btn';

export interface SyncError {
  code: number | 'NET';
  msg: string;
}

interface SyncErrorCalloutProps {
  error: SyncError;
  integrationName: string;
  onRetry: () => void;
  onDismiss: () => void;
}

interface ErrorConfig {
  icon: string;
  iconBg: string;
  iconBorder: string;
  title: string;
  body: string;
  actions: Array<{ label: string; variant: 'primary' | 'neutral'; fn: () => void }>;
  hint: string | null;
  accentColor: string;
  accentBg: string;
  accentBorder: string;
}

export function SyncErrorCallout({ error, integrationName, onRetry, onDismiss }: SyncErrorCalloutProps) {
  const configs: Record<number | 'NET', ErrorConfig> = {
    400: {
      icon: '🔑', iconBg: '#fef9c3', iconBorder: '#fde047',
      title: 'Credentials need attention',
      body: `The connection to ${integrationName} was rejected. Your API key or access permissions may have changed.`,
      actions: [{ label: 'Go to Settings', variant: 'primary', fn: () => alert('Settings → ' + integrationName) }],
      hint: 'This usually happens when an API key is rotated or a permission is removed.',
      accentColor: T.warning, accentBg: '#fffbeb', accentBorder: T.warningBorder,
    },
    500: {
      icon: '⚙️', iconBg: '#fee2e2', iconBorder: '#fca5a5',
      title: 'Something went wrong on our end',
      body: `This isn't caused by ${integrationName} — portier encountered an internal error. It's almost always temporary.`,
      actions: [{ label: 'Retry now', variant: 'neutral', fn: onRetry }],
      hint: 'If this keeps happening, contact support.',
      accentColor: T.error, accentBg: T.errorBg, accentBorder: T.errorBorder,
    },
    502: {
      icon: '🔌', iconBg: '#ede9fe', iconBorder: '#c4b5fd',
      title: `${integrationName} is temporarily unreachable`,
      body: `${integrationName}'s server isn't responding. This is a ${integrationName}-side issue — not portier — and usually resolves in a few minutes.`,
      actions: [{ label: 'Try again', variant: 'neutral', fn: onRetry }],
      hint: 'You can safely close this and come back later.',
      accentColor: '#7c3aed', accentBg: '#f5f3ff', accentBorder: '#ddd6fe',
    },
    NET: {
      icon: '📡', iconBg: '#f1f5f9', iconBorder: T.border,
      title: 'No network connection',
      body: 'Check your internet connection and try again.',
      actions: [{ label: 'Retry', variant: 'neutral', fn: onRetry }],
      hint: null,
      accentColor: T.muted, accentBg: T.bg, accentBorder: T.border,
    },
  };

  const c = configs[error.code] ?? {
    icon: '⚠️', iconBg: T.errorBg, iconBorder: T.errorBorder,
    title: `Error ${error.code}`, body: error.msg,
    actions: [{ label: 'Retry', variant: 'neutral' as const, fn: onRetry }],
    hint: null,
    accentColor: T.error, accentBg: T.errorBg, accentBorder: T.errorBorder,
  };

  return (
    <div style={{
      background: c.accentBg, border: `1px solid ${c.accentBorder}`,
      borderRadius: T.r.md, overflow: 'hidden',
    }}>
      <div style={{ height: 3, background: c.accentColor }} />
      <div style={{ padding: '16px 18px' }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <div style={{
            width: 36, height: 36, borderRadius: T.r.sm, flexShrink: 0,
            background: c.iconBg, border: `1px solid ${c.iconBorder}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
          }}>{c.icon}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: T.navy, marginBottom: 4, letterSpacing: '-0.01em' }}>
              {c.title}
            </div>
            <div style={{ fontSize: 12, color: T.label, lineHeight: 1.6, marginBottom: 12 }}>
              {c.body}
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              {c.actions.map((a, idx) => (
                <Btn key={idx} variant={a.variant} size="sm" onClick={a.fn}>{a.label}</Btn>
              ))}
              <button onClick={onDismiss} style={{
                fontSize: 12, color: T.muted, background: 'none', border: 'none',
                cursor: 'pointer', padding: 0, fontFamily: T.font,
              }}>Dismiss</button>
            </div>
            {c.hint && (
              <div style={{ marginTop: 10, fontSize: 11, color: T.muted, lineHeight: 1.5 }}>
                {c.hint}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
