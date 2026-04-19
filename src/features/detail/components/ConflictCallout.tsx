import type { Integration } from '@/api/types';

interface ConflictCalloutProps {
  integration: Integration;
}

export function ConflictCallout({ integration }: ConflictCalloutProps) {
  if (integration.status !== 'conflict') return null;

  return (
    <div className="bg-warning-bg border border-warning-border rounded-sm px-4 py-3 text-sm text-warning flex flex-col gap-2 shadow-sm">
      <div className="flex items-start gap-3">
        <span className="text-lg">⚠</span>
        <div className="flex flex-col gap-0.5">
          <span className="font-bold">Conflicts Detected</span>
          <span>
            Changes from {integration.name} conflict with existing records. Review or sync again to attempt auto-resolution.
          </span>
        </div>
      </div>
    </div>
  );
}
