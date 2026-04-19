import type { AppView } from '@/api/types';
import { cn } from '@/lib/utils';

interface AppNavProps {
  activeView: AppView;
  onDashboard: () => void;
  onAudit: () => void;
}

export function AppNav({
  activeView,
  onDashboard,
  onAudit,
}: AppNavProps) {
  const tabs = [
    { label: 'Integrations', view: 'dashboard' as AppView, action: onDashboard },
    { label: 'Audit Log',    view: 'audit'     as AppView, action: onAudit },
  ];

  return (
    <nav className="sticky top-0 z-[100] bg-white/95 backdrop-blur-[10px] border-b border-border h-[52px] flex items-center justify-between px-4 md:px-6">
      {/* Left: logo + tabs */}
      <div className="flex items-center gap-3 md:gap-5">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-[26px] h-[26px] rounded-[7px] bg-navy flex items-center justify-center shrink-0">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M1.5 6.5h10M6.5 1.5l5 5-5 5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="text-sm font-bold text-navy tracking-[-0.02em] hidden sm:inline">Integration Panel</span>
        </div>

        {/* Nav tabs */}
        <div className="flex gap-0.5">
          {tabs.map(item => (
            <button
              key={item.view}
              onClick={item.action}
              className={cn(
                'text-[12px] md:text-[13px] font-medium cursor-pointer px-2 md:px-3 py-1.5 rounded-sm border-none transition-all duration-[120ms] whitespace-nowrap',
                activeView === item.view
                  ? 'bg-primary-light text-primary'
                  : 'bg-transparent text-body hover:bg-primary-light hover:text-primary'
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Right: user pill + avatar */}
      <div className="flex items-center gap-2">
        <div className="hidden md:block text-[11px] text-body bg-background border border-border rounded-[20px] px-[10px] py-[3px] truncate max-w-[100px]">
          Acme Corp
        </div>
        <div className="w-7 h-7 rounded-full bg-navy text-white text-[11px] font-semibold flex items-center justify-center shrink-0">
          SC
        </div>
      </div>
    </nav>
  );
}
