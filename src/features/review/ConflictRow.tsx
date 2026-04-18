import { useState } from 'react';

import type { Resolution,ReviewItem } from '../../lib/mockData';
import { T } from '../../lib/tokens';

interface ConflictOptionProps {
  label: string;
  value: string;
  chosen: boolean;
  accepted: boolean;
  readonly: boolean;
  onClick: () => void;
  type: 'keep' | 'accept';
}

function ConflictOption({ label, value, chosen, accepted, readonly, onClick, type }: ConflictOptionProps) {
  const [hov, setHov] = useState(false);
  const isDimmed = accepted;
  const borderColor = chosen ? T.success : (hov && !readonly ? T.purple : T.border);
  const bg = chosen ? (type === 'keep' ? '#f8fafc' : '#f0fdf4') : (isDimmed ? '#f8fafc' : T.white);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        border: `2px solid ${borderColor}`, borderRadius: T.r.md,
        padding: '12px 14px', cursor: readonly ? 'default' : 'pointer',
        background: bg, opacity: isDimmed ? 0.5 : 1,
        transition: 'all 0.15s ease', position: 'relative',
      }}
    >
      {chosen && (
        <div style={{
          position: 'absolute', top: -1, right: -1,
          background: T.success, color: '#fff',
          fontSize: 10, fontWeight: 700, padding: '2px 8px',
          borderRadius: '0 8px 0 6px', letterSpacing: '0.04em',
        }}>
          {readonly ? '✓ Chosen' : '✓ Selected'}
        </div>
      )}
      <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: T.muted, marginBottom: 6 }}>
        {label}
      </div>
      <div style={{ fontSize: 15, fontWeight: 700, color: T.navy, fontFamily: T.mono, wordBreak: 'break-all', marginBottom: 2 }}>
        {value}
      </div>
      {!chosen && !isDimmed && !readonly && (
        <div style={{ fontSize: 11, color: T.purple, marginTop: 6, fontWeight: 500 }}>Click to select</div>
      )}
    </div>
  );
}

interface ConflictRowProps {
  item: ReviewItem;
  readonly: boolean;
  onResolve: (id: string, resolution: Resolution) => void;
  source: string;
}

export function ConflictRow({ item, readonly, onResolve, source }: ConflictRowProps) {
  return (
    <div style={{ padding: '16px 18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: T.navy }}>{item.label}</span>
        <span style={{
          fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em',
          color: T.warning, background: T.warningBg,
          border: `1px solid ${T.warningBorder}`, borderRadius: '4px', padding: '2px 7px',
        }}>Conflict</span>
        {item.warning && (
          <span style={{ fontSize: 11, color: T.error, background: T.errorBg, border: `1px solid ${T.errorBorder}`, borderRadius: '4px', padding: '2px 8px' }}>
            ⚠ {item.warning}
          </span>
        )}
        {readonly && item.resolvedBy && (
          <span style={{ fontSize: 11, color: T.muted, marginLeft: 'auto' }}>Resolved by {item.resolvedBy}</span>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <ConflictOption
          label="Your current value"
          value={item.currentValue}
          chosen={item.resolution === 'keep'}
          accepted={item.resolution === 'accept'}
          readonly={readonly}
          onClick={() => !readonly && onResolve(item.id, 'keep')}
          type="keep"
        />
        <ConflictOption
          label={`From ${item.source ?? source}`}
          value={item.newValue}
          chosen={item.resolution === 'accept'}
          accepted={item.resolution === 'keep'}
          readonly={readonly}
          onClick={() => !readonly && onResolve(item.id, 'accept')}
          type="accept"
        />
      </div>

      {readonly && item.note && (
        <div style={{ marginTop: 8, fontSize: 12, color: T.body, fontStyle: 'italic', paddingLeft: 2 }}>
          Note: "{item.note}"
        </div>
      )}
    </div>
  );
}
