import type { ReviewItem } from '@/api/types';
import { cn } from '@/lib/utils';

interface ChangeRowProps {
  item: ReviewItem;
  readonly?: boolean;
  onToggle: (id: string) => void;
}

export function ChangeRow({ item, readonly, onToggle }: ChangeRowProps) {
  const isDelete = item.type === 'delete';
  const isAdd = item.type === 'add';
  const isUpdate = item.type === 'update';

  return (
    <label
      className={cn(
        'group flex items-start gap-4 px-4 py-3.5 rounded-lg border transition-all shadow-sm',
        item.selected ? 'border-border bg-white' : 'border-border/60 bg-background opacity-70 grayscale-[0.2]',
        !readonly && 'cursor-pointer hover:border-body/30 hover:shadow-md hover:-translate-y-[1px]'
      )}
    >
      {!readonly && (
        <div className="mt-[2px]">
          <input
            type="checkbox"
            checked={!!item.selected}
            onChange={() => onToggle(item.id)}
            className="w-[18px] h-[18px] accent-primary cursor-pointer border-border"
          />
        </div>
      )}
      <div className="flex-1 min-w-0 flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
        {/* Left column: Badge & Label */}
        <div className="xl:w-[200px] shrink-0">
          <div className="flex items-center gap-2 mb-1">
            {isAdd && (
              <span className="text-[9px] font-bold uppercase tracking-wider text-[#1e8b4e] bg-[#e1ecd9] border border-[#d2e2c8] px-1.5 py-[1px] rounded-sm flex items-center gap-1 shadow-sm">
                + ADDED
              </span>
            )}
            {isDelete && (
              <span className="text-[9px] font-bold uppercase tracking-wider text-[#d0192e] bg-[#ffebee] border border-[#ffcdd2] px-1.5 py-[1px] rounded-sm flex items-center gap-1 shadow-sm">
                - DELETED
              </span>
            )}
            {isUpdate && (
              <span className="text-[9px] font-bold uppercase tracking-wider text-primary bg-primary-light border border-primary/20 px-1.5 py-[1px] rounded-sm flex items-center gap-1 shadow-sm">
                ↻ UPDATED
              </span>
            )}
          </div>
          <div className="text-[13px] font-semibold text-navy truncate">{item.label}</div>
        </div>

        {/* Right column: Values */}
        <div className="flex-1 py-1 px-3 bg-[#fafafc] border border-border/50 rounded-md font-mono text-[12px] flex items-center shadow-inner overflow-hidden">
          {isAdd && (
            <span className="text-[#15723b] font-medium py-1 break-all bg-green-50 w-full px-2">{item.newValue}</span>
          )}
          {isDelete && (
            <span className="text-[#d0192e] font-medium py-1 line-through break-all opacity-80 decoration-[#d0192e]/50 decoration-2 w-full px-2 bg-red-50">
              {item.currentValue}
            </span>
          )}
          {isUpdate && (
            <div className="flex flex-col sm:flex-row sm:items-center w-full min-w-0">
              <span className="text-body line-through decoration-body/50 break-all px-2 py-1 bg-red-50/50 rounded-l-sm flex-1 sm:border-r border-border/50">
                {item.currentValue}
              </span>
              <span className="hidden sm:flex text-muted px-2 shrink-0 bg-[#fafafc]">→</span>
              <span className="text-navy font-medium break-all px-2 py-1 bg-green-50/50 rounded-r-sm flex-1 mt-1 sm:mt-0">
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
