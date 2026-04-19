import type { Integration } from '@/api/types';
import { IntLogo } from '@/components/ui/int-logo';
import { StatusPill } from '@/components/ui/status-pill';

interface DetailHeaderProps {
  integration: Integration;
}

export function DetailHeader({ integration }: DetailHeaderProps) {
  return (
    <div className="flex items-center gap-4">
      <IntLogo name={integration.name} size={48} />
      <div>
        <h2 className="text-[22px] font-bold text-navy tracking-[-0.03em] m-0">
          {integration.name}
        </h2>
        <div className="flex items-center gap-2 mt-1">
          <StatusPill status={integration.status} />
          <span className="text-[11px] text-muted">{integration.lastSync}</span>
        </div>
      </div>
    </div>
  );
}
