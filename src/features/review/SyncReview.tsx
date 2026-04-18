import { useState, useMemo } from 'react';
import { T } from '../../lib/tokens';
import type { ReviewItem, Resolution, ReadonlyEvent } from '../../lib/mockData';
import { IntLogo } from '../../components/IntLogo';
import { Btn } from '../../components/Btn';
import { EntityGroup } from './EntityGroup';

interface SyncReviewProps {
  items: ReviewItem[];
  source: string;
  onApply: (items: ReviewItem[]) => void;
  onCancel: () => void;
  readonly?: boolean;
  readonlyMeta?: ReadonlyEvent | null;
}

function SummaryPill({ label, color, bg, border }: { label: string; color: string; bg: string; border: string }) {
  return (
    <span style={{
      fontSize: 12, fontWeight: 500, padding: '3px 12px', borderRadius: '20px',
      background: bg, color, border: `1px solid ${border}`,
    }}>{label}</span>
  );
}

export function SyncReview({ items: initialItems, source, onApply, onCancel, readonly = false, readonlyMeta }: SyncReviewProps) {
  const [items, setItems] = useState<ReviewItem[]>(initialItems ?? []);
  const [applying, setApplying] = useState(false);

  const updates = items.filter(i => i.type === 'update');
  const conflicts = items.filter(i => i.type === 'conflict');
  const resolvedConflicts = conflicts.filter(i => i.resolution !== null);
  const selectedUpdates = updates.filter(i => i.selected !== false);
  const unresolvedCount = conflicts.filter(i => i.resolution === null).length;
  const canApply = !readonly && unresolvedCount === 0 && (selectedUpdates.length > 0 || resolvedConflicts.length > 0);
  const totalActions = selectedUpdates.length + resolvedConflicts.filter(i => i.resolution === 'accept').length;

  const setResolution = (id: string, resolution: Resolution) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, resolution } : i));
  };

  const setSelected = (id: string, selected: boolean) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, selected } : i));
  };

  const handleApply = async () => {
    setApplying(true);
    await new Promise(r => setTimeout(r, 1200));
    setApplying(false);
    onApply(items);
  };

  const groups = useMemo(() => {
    const map: Record<string, { entity: string; recordName: string; items: ReviewItem[] }> = {};
    items.forEach(item => {
      const key = `${item.entity}·${item.recordName}`;
      if (!map[key]) map[key] = { entity: item.entity, recordName: item.recordName, items: [] };
      map[key].items.push(item);
    });
    return Object.values(map);
  }, [items]);

  return (
    <div style={{ minHeight: '100vh', background: T.bg, fontFamily: T.font, display: 'flex', flexDirection: 'column' }}>
      {/* Sticky top bar */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 20,
        background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(10px)',
        borderBottom: `1px solid ${T.border}`,
        padding: '0 28px', height: 56,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button onClick={onCancel} style={{ background: 'none', border: 'none', cursor: 'pointer', color: T.body, fontSize: 13, fontFamily: T.font, padding: 0 }}>
            ← {readonly ? 'Close' : 'Cancel'}
          </button>
          <div style={{ width: 1, height: 16, background: T.border }} />
          {source && <IntLogo name={source} size={22} />}
          <span style={{ fontSize: 14, fontWeight: 700, color: T.navy, letterSpacing: '-0.02em' }}>
            {readonly ? readonlyMeta?.title ?? 'Change History' : `Review changes from ${source}`}
          </span>
          {readonly && readonlyMeta?.ts && (
            <span style={{ fontSize: 12, color: T.muted }}>{readonlyMeta.ts}</span>
          )}
        </div>

        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {!readonly && (
            <>
              {unresolvedCount > 0 && (
                <span style={{ fontSize: 12, color: T.warning, fontWeight: 500 }}>
                  {unresolvedCount} conflict{unresolvedCount !== 1 ? 's' : ''} need a decision
                </span>
              )}
              <Btn variant="neutral" size="sm" onClick={onCancel}>Discard</Btn>
              <Btn variant="primary" size="sm" onClick={handleApply} disabled={!canApply} loading={applying}>
                {applying ? 'Applying…' : `Apply ${totalActions} change${totalActions !== 1 ? 's' : ''}`}
              </Btn>
            </>
          )}
          {readonly && readonlyMeta?.version && (
            <span style={{
              fontSize: 12, fontFamily: T.mono, color: T.purple,
              background: T.purpleLight, border: `1px solid ${T.purpleBorder}`,
              borderRadius: '4px', padding: '2px 8px',
            }}>{readonlyMeta.version}</span>
          )}
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, maxWidth: 760, margin: '0 auto', width: '100%', padding: '32px 24px' }}>

        <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
          {conflicts.length > 0 && (
            <SummaryPill
              label={readonly ? `${conflicts.length} conflict${conflicts.length !== 1 ? 's' : ''}` : `${conflicts.length} conflict${conflicts.length !== 1 ? 's' : ''} — choose one`}
              color={readonly ? T.success : T.warning}
              bg={readonly ? T.successBg : T.warningBg}
              border={readonly ? T.successBorder : T.warningBorder}
            />
          )}
          {updates.length > 0 && (
            <SummaryPill
              label={readonly ? `${updates.filter(u => u.selected !== false).length} update${updates.length !== 1 ? 's' : ''} applied` : `${updates.length} update${updates.length !== 1 ? 's' : ''}`}
              color={T.purple} bg={T.purpleLight} border={T.purpleBorder}
            />
          )}
          {!readonly && (
            <span style={{ fontSize: 12, color: T.muted, marginLeft: 'auto', alignSelf: 'center' }}>
              {source} · {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {groups.map(group => (
            <EntityGroup
              key={`${group.entity}-${group.recordName}`}
              group={group}
              readonly={readonly}
              onResolve={setResolution}
              onToggle={setSelected}
              source={source ?? readonlyMeta?.source ?? ''}
            />
          ))}
        </div>

        {!readonly && (
          <div style={{
            position: 'sticky', bottom: 0,
            background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(10px)',
            borderTop: `1px solid ${T.border}`,
            marginTop: 32, padding: '14px 0',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
          }}>
            <div style={{ fontSize: 13, color: T.body }}>
              {unresolvedCount > 0 ? (
                <span style={{ color: T.warning }}>Resolve {unresolvedCount} conflict{unresolvedCount !== 1 ? 's' : ''} before applying.</span>
              ) : canApply ? (
                <><span style={{ fontWeight: 600, color: T.success }}>{totalActions} change{totalActions !== 1 ? 's' : ''}</span> ready to apply.</>
              ) : (
                <span style={{ color: T.muted }}>Select at least one change to apply.</span>
              )}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Btn variant="neutral" size="md" onClick={onCancel}>Cancel</Btn>
              <Btn variant="primary" size="md" onClick={handleApply} disabled={!canApply} loading={applying}>
                {applying ? 'Applying…' : `Apply ${totalActions} change${totalActions !== 1 ? 's' : ''}`}
              </Btn>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
