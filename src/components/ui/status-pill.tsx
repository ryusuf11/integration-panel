import { cn } from '@/lib/utils';

type Status = 'synced' | 'syncing' | 'conflict' | 'error';

interface StatusPillProps {
  status: Status;
  compact?: boolean;
}

const STATUS_MAP: Record<Status, { label: string; classes: string; dotClasses: string; pulse?: boolean }> = {
  synced:   {
    label: 'Synced',
    classes: 'bg-success-bg text-success border-success-border',
    dotClasses: 'bg-success',
  },
  syncing:  {
    label: 'Syncing',
    classes: 'bg-syncing-bg text-syncing border-syncing-border',
    dotClasses: 'bg-syncing animate-v2-pulse',
    pulse: true,
  },
  conflict: {
    label: 'Conflict',
    classes: 'bg-warning-bg text-warning border-warning-border',
    dotClasses: 'bg-warning',
  },
  error:    {
    label: 'Error',
    classes: 'bg-error-bg text-error border-error-border',
    dotClasses: 'bg-error',
  },
};

export function StatusPill({ status, compact }: StatusPillProps) {
  const c = STATUS_MAP[status] ?? STATUS_MAP.synced;
  return (
    <span
      className={cn(
        'inline-flex items-center gap-[5px] border rounded-[20px] font-medium leading-[1.4]',
        compact ? 'px-2 py-0.5 text-[11px]' : 'px-[10px] py-[3px] text-xs',
        c.classes
      )}
    >
      <span
        className={cn(
          'rounded-full shrink-0',
          compact ? 'w-[5px] h-[5px]' : 'w-1.5 h-1.5',
          c.dotClasses
        )}
      />
      {c.label}
    </span>
  );
}
