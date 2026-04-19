import type { ReviewItem } from '@/api/types';
import { cn } from '@/lib/utils';

import { ConflictCard } from './ConflictCard';

interface TimelineRowProps {
  fieldLabel: string;
  items: ReviewItem[];
  readonly?: boolean;
  onToggle: (id: string) => void;
  onResolve: (id: string, resolution: 'keep' | 'accept') => void;
}

export function TimelineRow({ fieldLabel, items, readonly, onToggle, onResolve }: TimelineRowProps) {
  return (
    <div className="flex flex-col gap-0 border border-border rounded-lg overflow-hidden shadow-sm">
      <div className="bg-slate-50 border-b border-border px-4 py-2 text-[12px] font-semibold text-navy flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg
            className="w-3.5 h-3.5 text-muted"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span>{fieldLabel}</span>
        </div>
        <span className="text-[10px] bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full font-medium tracking-wide">
          {items.length} VERSIONS
        </span>
      </div>
      <div className="flex flex-col flex-col-reverse divide-y divide-y-reverse divide-border/50 bg-white">
        {items.map((item) => {
          if (item.type === 'conflict') {
            return (
              <div key={item.id} className="p-3 border-l-4 border-l-warning">
                <ConflictCard item={item} readonly={readonly} onResolve={onResolve} />
              </div>
            );
          }
          return <TimelineChangeItem key={item.id} item={item} readonly={readonly} onToggle={onToggle} />;
        })}
      </div>
    </div>
  );
}

function TimelineChangeItem({
  item,
  readonly,
  onToggle,
}: {
  item: ReviewItem;
  readonly?: boolean;
  onToggle: (id: string) => void;
}) {
  const isDelete = item.type === 'delete';
  const isAdd = item.type === 'add';
  const isUpdate = item.type === 'update';

  return (
    <label
      className={cn(
        'group flex items-start gap-4 px-4 py-3 transition-colors',
        item.selected ? 'bg-white' : 'bg-background opacity-70 grayscale-[0.2]',
        !readonly && 'cursor-pointer hover:bg-slate-50'
      )}
    >
      {!readonly && (
        <div className="mt-[2px]">
          <input
            type="checkbox"
            checked={!!item.selected}
            onChange={() => onToggle(item.id)}
            className="w-[16px] h-[16px] accent-primary cursor-pointer border-border"
          />
        </div>
      )}
      <div className="flex-1 min-w-0 flex flex-col md:flex-row md:items-center gap-3">
        <div className="w-[100px] shrink-0">
          <div className="flex items-center gap-2 mb-0.5">
            {isAdd && (
              <span className="text-[9px] font-bold uppercase tracking-wider text-[#1e8b4e] bg-[#e1ecd9] border border-[#d2e2c8] px-1.5 py-[1px] rounded-sm shadow-sm">
                + ADDED
              </span>
            )}
            {isDelete && (
              <span className="text-[9px] font-bold uppercase tracking-wider text-[#d0192e] bg-[#ffebee] border border-[#ffcdd2] px-1.5 py-[1px] rounded-sm shadow-sm">
                - DELETED
              </span>
            )}
            {isUpdate && (
              <span className="text-[9px] font-bold uppercase tracking-wider text-primary bg-primary-light border border-primary/20 px-1.5 py-[1px] rounded-sm shadow-sm">
                ↻ UPDATED
              </span>
            )}
          </div>
        </div>

        <div className="flex-1 py-1 px-3 bg-[#fafafc] border border-border/50 rounded-md font-mono text-[12px] flex items-center shadow-inner overflow-hidden">
          {isAdd && (
            <span className="text-[#15723b] font-medium py-0.5 break-all bg-green-50 w-full px-2">{item.newValue}</span>
          )}
          {isDelete && (
            <span className="text-[#d0192e] font-medium py-0.5 line-through break-all opacity-80 decoration-[#d0192e]/50 decoration-2 w-full px-2 bg-red-50">
              {item.currentValue}
            </span>
          )}
          {isUpdate && (
            <div className="flex flex-col sm:flex-row sm:items-center w-full min-w-0">
              <span className="text-body line-through decoration-body/50 break-all px-2 py-0.5 bg-red-50/50 rounded-l-sm flex-1 sm:border-r border-border/50">
                {item.currentValue}
              </span>
              <span className="hidden sm:flex text-muted px-2 shrink-0 bg-[#fafafc]">→</span>
              <span className="text-navy font-medium break-all px-2 py-0.5 bg-green-50/50 rounded-r-sm flex-1 mt-1 sm:mt-0">
                {item.newValue}
              </span>
            </div>
          )}
        </div>
      </div>

      {readonly && item.resolvedBy && (
        <div className="text-[11px] text-muted shrink-0 mt-[2px] font-medium bg-background border border-border px-2 py-1 rounded-sm">
          {item.resolvedBy}
        </div>
      )}
    </label>
  );
}
