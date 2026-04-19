import { useState, useCallback } from 'react';
import { cn } from '@/lib/utils';
import type { ReviewItem, ReadonlyEventMeta } from '@/api/types';

interface SyncReviewProps {
  items: ReviewItem[];
  source: string;
  readonly?: boolean;
  readonlyMeta?: ReadonlyEventMeta;
  onApply: (total: number) => void;
  onCancel: () => void;
}

export function SyncReview({ items: initialItems, source, readonly, readonlyMeta, onApply, onCancel }: SyncReviewProps) {
  const [items, setItems] = useState<ReviewItem[]>(() =>
    initialItems.map(i => ({ ...i, selected: i.selected ?? i.type === 'update' }))
  );

  const resolveConflict = useCallback((id: string, resolution: 'keep' | 'accept') => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, resolution } : i));
  }, []);

  const toggleSelected = useCallback((id: string) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, selected: !i.selected } : i));
  }, []);

  const conflicts = items.filter(i => i.type === 'conflict');
  const updates   = items.filter(i => i.type === 'update');
  const unresolved = conflicts.filter(i => i.resolution === null).length;
  const selectedUpdates = updates.filter(i => i.selected).length;
  const totalToApply = (readonly ? 0 : (conflicts.filter(i => i.resolution !== null).length + selectedUpdates));

  const canApply = !readonly && unresolved === 0;

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Top bar */}
      <div className="sticky top-0 z-50 bg-white border-b border-border px-6 h-[52px] flex items-center justify-between">
        <button
          onClick={onCancel}
          className="text-[13px] font-medium text-primary border-none bg-transparent cursor-pointer flex items-center gap-1.5 hover:opacity-70 transition-opacity"
        >
          ← {readonly ? 'Close' : 'Back'}
        </button>
        <div className="text-[13px] font-semibold text-navy">
          {readonly ? readonlyMeta?.title ?? 'Sync Review' : `${source} — review changes`}
        </div>
        <div className="flex gap-2">
          {!readonly && (
            <button
              onClick={() => onApply(totalToApply)}
              disabled={!canApply}
              className={cn(
                'text-[13px] font-semibold px-4 py-1.5 rounded-sm border-none transition-all cursor-pointer',
                canApply
                  ? 'bg-primary text-white hover:bg-primary-hover'
                  : 'bg-background text-muted cursor-not-allowed'
              )}
            >
              Apply {totalToApply > 0 ? `${totalToApply} change${totalToApply !== 1 ? 's' : ''}` : 'changes'}
            </button>
          )}
        </div>
      </div>

      <div className="max-w-[760px] mx-auto px-6 py-8 flex flex-col gap-8">
        {/* Header */}
        <div>
          <h1 className="text-[20px] font-bold text-navy tracking-[-0.025em] m-0">
            {readonly ? readonlyMeta?.title ?? 'Sync Review' : `Review: ${source}`}
          </h1>
          {readonly && readonlyMeta && (
            <div className="mt-1 text-xs text-muted flex gap-3">
              <span>{readonlyMeta.ts}</span>
              <span>{readonlyMeta.version}</span>
            </div>
          )}
          {!readonly && (
            <p className="text-sm text-body mt-1">
              {unresolved > 0
                ? `${unresolved} conflict${unresolved !== 1 ? 's' : ''} must be resolved before applying.`
                : 'All conflicts resolved. Review your changes and apply.'}
            </p>
          )}
        </div>

        {/* Conflicts section */}
        {conflicts.length > 0 && (
          <section>
            <SectionHeader
              icon="⚠"
              label={`${conflicts.length} Conflict${conflicts.length !== 1 ? 's' : ''}`}
              description="These fields differ between systems. Choose which value to keep."
              className="text-warning"
            />
            <div className="flex flex-col gap-3 mt-3">
              {conflicts.map(item => (
                <ConflictCard
                  key={item.id}
                  item={item}
                  readonly={readonly}
                  onResolve={resolveConflict}
                />
              ))}
            </div>
          </section>
        )}

        {/* Updates section */}
        {updates.length > 0 && (
          <section>
            <SectionHeader
              icon="↻"
              label={`${updates.length} Update${updates.length !== 1 ? 's' : ''}`}
              description={readonly ? 'These fields were synced automatically.' : 'These changes will be applied automatically. Uncheck any you want to skip.'}
              className="text-primary"
            />
            <div className="flex flex-col gap-2 mt-3">
              {updates.map(item => (
                <UpdateRow
                  key={item.id}
                  item={item}
                  readonly={readonly}
                  onToggle={toggleSelected}
                />
              ))}
            </div>
          </section>
        )}

        {/* Empty state */}
        {items.length === 0 && (
          <div className="text-center py-16 text-muted text-sm">
            Nothing to review.
          </div>
        )}

        {/* Apply bar (bottom) */}
        {!readonly && (
          <div className="border-t border-border pt-6 flex items-center justify-between">
            <button
              onClick={onCancel}
              className="text-[13px] text-body border-none bg-transparent cursor-pointer hover:text-navy transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => onApply(totalToApply)}
              disabled={!canApply}
              className={cn(
                'text-[13px] font-semibold px-6 py-2.5 rounded-sm border-none transition-all',
                canApply
                  ? 'bg-primary text-white cursor-pointer hover:bg-primary-hover'
                  : 'bg-background text-muted cursor-not-allowed'
              )}
            >
              {canApply
                ? `Apply ${totalToApply} change${totalToApply !== 1 ? 's' : ''}`
                : `Resolve ${unresolved} conflict${unresolved !== 1 ? 's' : ''} first`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── ConflictCard ─────────────────────────────────────────────────────────────

function ConflictCard({
  item,
  readonly,
  onResolve,
}: {
  item: ReviewItem;
  readonly?: boolean;
  onResolve: (id: string, resolution: 'keep' | 'accept') => void;
}) {
  const resolved = item.resolution !== null;
  return (
    <div
      className={cn(
        'rounded-md border p-5 transition-all',
        resolved ? 'border-border bg-white' : 'border-warning-border bg-warning-bg'
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="text-[13px] font-semibold text-navy">{item.label}</div>
          <div className="text-xs text-muted mt-0.5">{item.entity} · {item.recordName}</div>
        </div>
        {resolved && (
          <span className="text-[11px] font-medium text-success bg-success-bg border border-success-border rounded-[20px] px-2 py-0.5">
            Resolved ✓
          </span>
        )}
      </div>

      {/* Warning */}
      {item.warning && (
        <div className="text-xs text-warning bg-warning-bg border border-warning-border rounded-sm px-3 py-2 mb-3">
          ⚠ {item.warning}
        </div>
      )}

      {/* Value choices */}
      <div className="grid grid-cols-2 gap-3">
        {/* Keep current */}
        <ValueCard
          label="Your current value"
          value={item.currentValue}
          chosen={item.resolution === 'keep'}
          readonly={readonly}
          onClick={() => !readonly && onResolve(item.id, 'keep')}
        />
        {/* Accept incoming */}
        <ValueCard
          label={`From ${item.source}`}
          value={item.newValue}
          chosen={item.resolution === 'accept'}
          readonly={readonly}
          onClick={() => !readonly && onResolve(item.id, 'accept')}
        />
      </div>

      {/* Readonly: who resolved */}
      {readonly && item.resolvedBy && (
        <div className="mt-3 text-xs text-muted">
          Resolved by {item.resolvedBy}
          {item.note ? ` — "${item.note}"` : ''}
        </div>
      )}
    </div>
  );
}

function ValueCard({
  label,
  value,
  chosen,
  readonly,
  onClick,
}: {
  label: string;
  value: string;
  chosen: boolean;
  readonly?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      disabled={readonly}
      className={cn(
        'text-left flex flex-col gap-1.5 p-3 rounded-sm border transition-all',
        'cursor-pointer disabled:cursor-default',
        chosen
          ? 'border-primary bg-primary-light'
          : readonly
            ? 'border-border bg-background'
            : 'border-border bg-background hover:border-border-hover hover:bg-white'
      )}
    >
      <div className="text-[11px] font-semibold text-body uppercase tracking-[0.04em]">{label}</div>
      <div className="text-[13px] font-medium text-navy font-mono break-all">{value}</div>
      {chosen && !readonly && (
        <div className="text-[11px] font-semibold text-primary">✓ Selected</div>
      )}
    </button>
  );
}

// ─── UpdateRow ────────────────────────────────────────────────────────────────

function UpdateRow({
  item,
  readonly,
  onToggle,
}: {
  item: ReviewItem;
  readonly?: boolean;
  onToggle: (id: string) => void;
}) {
  return (
    <div
      className={cn(
        'flex items-start gap-3 px-4 py-3 rounded-sm border transition-all',
        item.selected ? 'border-border bg-white' : 'border-border bg-background opacity-60'
      )}
    >
      {!readonly && (
        <input
          type="checkbox"
          checked={!!item.selected}
          onChange={() => onToggle(item.id)}
          className="mt-0.5 w-4 h-4 accent-primary cursor-pointer shrink-0"
        />
      )}
      <div className="flex-1 min-w-0">
        <div className="text-[13px] font-medium text-navy">{item.label}</div>
        <div className="text-xs text-muted mt-0.5">{item.entity} · {item.recordName}</div>
        <div className="flex items-center gap-2 mt-1.5 text-xs font-mono">
          <span className="text-body line-through">{item.currentValue}</span>
          <span className="text-muted">→</span>
          <span className="text-navy font-medium">{item.newValue}</span>
        </div>
      </div>
      {readonly && item.resolvedBy && (
        <div className="text-xs text-muted shrink-0">{item.resolvedBy}</div>
      )}
    </div>
  );
}

// ─── SectionHeader ────────────────────────────────────────────────────────────

function SectionHeader({
  icon,
  label,
  description,
  className,
}: {
  icon: string;
  label: string;
  description: string;
  className?: string;
}) {
  return (
    <div className="mb-2">
      <div className={cn('text-[13px] font-bold flex items-center gap-1.5', className)}>
        <span>{icon}</span> {label}
      </div>
      <div className="text-xs text-muted mt-0.5">{description}</div>
    </div>
  );
}
