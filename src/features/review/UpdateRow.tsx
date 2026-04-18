import { Checkbox } from '../../components/Checkbox';
import type { ReviewItem } from '../../lib/mockData';
import { T } from '../../lib/tokens';

interface UpdateRowProps {
  item: ReviewItem;
  readonly: boolean;
  onToggle: (id: string, selected: boolean) => void;
  source: string;
}

export function UpdateRow({ item, readonly, onToggle }: UpdateRowProps) {
  const applied = item.selected !== false;

  return (
    <div style={{
      padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 14,
      opacity: applied ? 1 : 0.5, transition: 'opacity 0.15s',
    }}>
      {readonly ? (
        <div style={{
          width: 20, height: 20, borderRadius: '50%', flexShrink: 0,
          background: applied ? T.successBg : '#f1f5f9',
          border: `1.5px solid ${applied ? T.successBorder : T.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 10, color: applied ? T.success : T.muted,
        }}>
          {applied ? '✓' : '–'}
        </div>
      ) : (
        <Checkbox checked={applied} onChange={(v) => onToggle(item.id, v)} />
      )}

      <div style={{ width: 140, flexShrink: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: T.navy }}>{item.label}</div>
        <div style={{ fontSize: 11, fontFamily: T.mono, color: T.muted, marginTop: 1 }}>{item.field}</div>
      </div>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <span style={{
          fontSize: 13, fontFamily: T.mono, color: '#991b1b',
          background: '#fef2f2', border: '1px solid #fecaca',
          borderRadius: '6px', padding: '4px 10px',
          textDecoration: applied ? 'line-through' : 'none',
        }}>{item.currentValue}</span>
        <span style={{ color: T.muted, fontSize: 14 }}>→</span>
        <span style={{
          fontSize: 13, fontFamily: T.mono, color: '#166534',
          background: '#f0fdf4', border: '1px solid #bbf7d0',
          borderRadius: '6px', padding: '4px 10px', fontWeight: 600,
        }}>{item.newValue}</span>
      </div>

      <span style={{
        fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em',
        color: T.purple, background: T.purpleLight,
        border: `1px solid ${T.purpleBorder}`, borderRadius: '4px', padding: '2px 7px', flexShrink: 0,
      }}>Update</span>
    </div>
  );
}
