import type { DrawerErrorState, ReadonlyEventMeta, ReviewItem } from '@/api/types';
import { fetchReadonlyEvent } from '@/api/sync';
import { Toast } from '@/components/ui/toast';
import { AuditLogPage } from '@/features/audit/AuditLogPage';
import { DetailDrawer } from '@/features/detail/DetailDrawer';
import { IntegrationsList } from '@/features/integrations/IntegrationsList';
import { SyncReview } from '@/features/review/SyncReview';
import { useToast } from '@/hooks/useToast';
import { cn } from '@/lib/utils';
import type { Integration } from '@/api/types';
import { useState } from 'react';

type View = 'dashboard' | 'audit' | 'review' | 'review-readonly';

export default function App() {
  const [view, setView]                               = useState<View>('dashboard');
  const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null);
  const [drawerError, setDrawerError]                 = useState<DrawerErrorState>(null);
  const [reviewSource, setReviewSource]               = useState<string>('');
  const [reviewItems, setReviewItems]                 = useState<ReviewItem[]>([]);
  const [readonlyMeta, setReadonlyMeta]               = useState<ReadonlyEventMeta | null>(null);
  const { toast, showToast, hideToast }               = useToast();

  const openDrawer  = (integration: Integration) => { setSelectedIntegration(integration); setDrawerError(null); };
  const closeDrawer = ()                          => { setSelectedIntegration(null); setDrawerError(null); };

  const handleReviewFromSync = (items: ReviewItem[], source: string) => {
    setReviewItems(items);
    setReviewSource(source);
    setSelectedIntegration(null);
    setDrawerError(null);
    setView('review');
  };

  const handleApplyReview = (total: number) => {
    setReviewItems([]);
    setView('dashboard');
    showToast(`${total} change${total !== 1 ? 's' : ''} applied from ${reviewSource}.`, 'success');
  };

  const handleOpenHistoryReview = async (eventId: string) => {
    try {
      const data = await fetchReadonlyEvent(eventId);
      if (data) {
        setReviewItems(data.items);
        setReviewSource(data.source);
        const { title, ts, version, source } = data;
        setReadonlyMeta({ title, ts, version, source });
        setView('review-readonly');
      } else {
        showToast('Cannot load readonly history data', 'error');
      }
    } catch {
      showToast('Failed fetching history details', 'error');
    }
  };

  // Full-page views (no nav)
  if (view === 'review' || view === 'review-readonly') {
    return (
      <>
        <SyncReview
          items={reviewItems}
          source={reviewSource}
          readonly={view === 'review-readonly'}
          readonlyMeta={readonlyMeta ?? undefined}
          onApply={handleApplyReview}
          onCancel={() => { setView('dashboard'); setReviewItems([]); }}
        />
        {toast && <Toast msg={toast.msg} type={toast.type} onClose={hideToast} />}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-background font-sans">
      <AppNav activeView={view} onDashboard={() => setView('dashboard')} onAudit={() => setView('audit')} />

      {view === 'dashboard' && (
        <main>
          <IntegrationsList onSelect={openDrawer} />
        </main>
      )}

      {view === 'audit' && (
        <AuditLogPage onBack={() => setView('dashboard')} onOpenReview={handleOpenHistoryReview} />
      )}

      {selectedIntegration && (
        <DetailDrawer
          integration={selectedIntegration}
          onClose={closeDrawer}
          onOpenHistoryReview={handleOpenHistoryReview}
          onReviewFromSync={handleReviewFromSync}
          drawerError={drawerError}
          onSetDrawerError={setDrawerError}
        />
      )}

      {toast && <Toast msg={toast.msg} type={toast.type} onClose={hideToast} />}
    </div>
  );
}

// ─── AppNav ──────────────────────────────────────────────────────────────────

function AppNav({
  activeView,
  onDashboard,
  onAudit,
}: {
  activeView: View;
  onDashboard: () => void;
  onAudit: () => void;
}) {
  const tabs = [
    { label: 'Integrations', view: 'dashboard' as View, action: onDashboard },
    { label: 'Audit Log',    view: 'audit'     as View, action: onAudit },
  ];

  return (
    <nav className="sticky top-0 z-[100] bg-white/95 backdrop-blur-[10px] border-b border-border h-[52px] flex items-center justify-between px-6">
      {/* Left: logo + tabs */}
      <div className="flex items-center gap-5">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-[26px] h-[26px] rounded-[7px] bg-navy flex items-center justify-center">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M1.5 6.5h10M6.5 1.5l5 5-5 5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="text-sm font-bold text-navy tracking-[-0.02em]">portier</span>
        </div>

        {/* Nav tabs */}
        <div className="flex gap-0.5">
          {tabs.map(item => (
            <button
              key={item.view}
              onClick={item.action}
              className={cn(
                'text-[13px] font-medium cursor-pointer px-3 py-1.5 rounded-sm border-none transition-all duration-[120ms]',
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
        <div className="text-[11px] text-body bg-background border border-border rounded-[20px] px-[10px] py-[3px]">
          Acme Corp
        </div>
        <div className="w-7 h-7 rounded-full bg-navy text-white text-[11px] font-semibold flex items-center justify-center">
          SC
        </div>
      </div>
    </nav>
  );
}
