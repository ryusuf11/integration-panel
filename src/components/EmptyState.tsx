import { T } from '@/lib/tokens';

interface EmptyStateProps {
  title: string;
  description: string;
  onAction?: () => void;
  actionLabel?: string;
}

export function EmptyState({ title, description, onAction, actionLabel }: EmptyStateProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px',
        border: `1px dashed ${T.border}`,
        borderRadius: T.r.lg,
        textAlign: 'center',
        maxWidth: 400,
        margin: '0 auto',
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          marginBottom: 16,
          color: T.muted,
        }}
      >
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" width="40" height="40">
          <rect x="8" y="14" width="24" height="18" rx="3" stroke={T.muted} strokeWidth="1.5" />
          <path d="M14 14V11a6 6 0 0 1 12 0v3" stroke={T.muted} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="20" cy="23" r="2" fill={T.muted} />
        </svg>
      </div>
      <h3
        style={{
          fontSize: 15,
          fontWeight: 600,
          color: T.navy,
          margin: '0 0 6px 0',
          fontFamily: T.font,
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: 13,
          color: T.body,
          margin: '0 0 20px 0',
          lineHeight: 1.5,
          fontFamily: T.font,
        }}
      >
        {description}
      </p>
      {onAction && actionLabel && (
        <button
          onClick={onAction}
          style={{
            fontSize: 13,
            fontWeight: 500,
            color: T.purple,
            background: T.purpleLight,
            border: `1px solid ${T.purpleBorder}`,
            borderRadius: T.r.md,
            padding: '6px 16px',
            cursor: 'pointer',
            fontFamily: T.font,
          }}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
