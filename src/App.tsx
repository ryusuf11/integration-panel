import { useState } from 'react';
import { cn } from '@/lib/utils';
import type { Integration, ReviewItem } from '@/api/types';
import { DetailDrawer } from '@/features/detail/DetailDrawer';
import { IntegrationsList } from '@/features/integrations/IntegrationsList';
import { SyncReview } from '@/features/review/SyncReview';
import { AuditLogPage } from '@/features/audit/AuditLogPage';
import { Toast } from '@/components/shared/Toast';

type View = 'dashboard' | 'audit' | 'review' | 'review-readonly';

export default function App() {
  const [view, setView]                               = useState<View>('dashboard');
  const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null);
  const [drawerError, setDrawerError]                 = useState<{ code: number | string; msg: string } | null>(null);
  const [reviewSource, setReviewSource]               = useState<string>('');
  const [reviewItems, setReviewItems]                 = useState<ReviewItem[]>([]);
  const [readonlyMeta]                                = useState<{ title: string; ts: string; version: string; source: string } | null>(null);
  const [toast, setToast]                             = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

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
    setToast({ msg: `${total} change${total !== 1 ? 's' : ''} applied from ${reviewSource}.`, type: 'success' });
  };

  const handleOpenHistoryReview = (eventId: string) => {
    // Will be wired properly in Plan 09-02
    void eventId;
    setView('review-readonly');
  };

  const handleResolveConflicts = () => {
    if (!selectedIntegration) return;
    setReviewSource(selectedIntegration.name);
    setReviewItems([]);
    setSelectedIntegration(null);
    setView('review');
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
        {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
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
          onResolveConflicts={handleResolveConflicts}
          onOpenHistoryReview={handleOpenHistoryReview}
          onReviewFromSync={handleReviewFromSync}
          drawerError={drawerError}
          onSetDrawerError={setDrawerError}
        />
      )}

      {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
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
