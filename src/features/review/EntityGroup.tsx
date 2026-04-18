import { T } from '../../lib/tokens';
import type { ReviewItem, Resolution } from '../../lib/mockData';
import { UpdateRow } from './UpdateRow';
import { ConflictRow } from './ConflictRow';

interface EntityGroupData {
  entity: string;
  recordName: string;
  items: ReviewItem[];
}

interface EntityGroupProps {
  group: EntityGroupData;
  readonly: boolean;
  onResolve: (id: string, resolution: Resolution) => void;
  onToggle: (id: string, selected: boolean) => void;
  source: string;
}

export function EntityGroup({ group, readonly, onResolve, onToggle, source }: EntityGroupProps) {
  return (
    <div style={{
      background: T.white, border: `1px solid ${T.border}`,
      borderRadius: T.r.lg, overflow: 'hidden', boxShadow: T.shadow.xs,
    }}>
      <div style={{
        padding: '10px 18px', background: T.bg,
        borderBottom: `1px solid ${T.border}`,
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: T.muted }}>
          {group.entity}
        </span>
        <span style={{ fontSize: 12, color: T.border }}>·</span>
        <span style={{ fontSize: 13, fontWeight: 600, color: T.label }}>{group.recordName}</span>
      </div>

      <div>
        {group.items.map((item, i) => (
          <div key={item.id} style={{ borderBottom: i < group.items.length - 1 ? `1px solid ${T.border}` : 'none' }}>
            {item.type === 'update'
              ? <UpdateRow item={item} readonly={readonly} onToggle={onToggle} source={source} />
              : <ConflictRow item={item} readonly={readonly} onResolve={onResolve} source={source} />
            }
          </div>
        ))}
      </div>
    </div>
  );
}
