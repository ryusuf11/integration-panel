import { useEffect, useState } from 'react';

import { fetchSync, getConflicts, getHistory, getIntegrations, type SimulateMode } from '@/api/sync';
import { EmptyState } from '@/components/EmptyState';
import { MiniSpinner } from '@/components/MiniSpinner';
import { Toast } from '@/components/Toast';
import { DetailDrawer } from '@/features/detail/DetailDrawer';
import type { SyncError } from '@/features/detail/SyncErrorCallout';
import { AuditLog } from '@/features/history/AuditLog';
import { IntegrationsList } from '@/features/integrations/IntegrationsList';
import { SyncReview } from '@/features/review/SyncReview';
import {
  buildReviewItems,
  type HistoryEvent,
  type Integration,
  READONLY_EVENTS,
  type ReadonlyEvent,
  type ReviewItem,
} from '@/lib/mockData';
import { T } from '@/lib/tokens';

type AppView = 'dashboard' | 'audit' | 'review' | 'review-readonly';

interface ToastState {
  msg: string;
  type: 'success' | 'error';
}

function AppNav({ onDashboard, onAudit, activeView }: { onDashboard: () => void; onAudit: () => void; activeView: AppView }) {
  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)',
      borderBottom: `1px solid ${T.border}`,
      padding: '0 24px', height: 52,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 26, height: 26, borderRadius: '7px', background: T.navy,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M1.5 6.5h10M6.5 1.5l5 5-5 5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span style={{ fontSize: 14, fontWeight: 700, color: T.navy, letterSpacing: '-0.02em' }}>portier</span>
        </div>
        <div style={{ display: 'flex', gap: 2 }}>
          {[
            { label: 'Integrations', view: 'dashboard' as const, action: onDashboard },
            { label: 'Audit Log',    view: 'audit' as const,     action: onAudit },
          ].map(item => (
            <button key={item.view} onClick={item.action} style={{
              fontFamily: T.font, fontSize: 13, fontWeight: 500, cursor: 'pointer',
              padding: '5px 12px', borderRadius: T.r.sm, border: 'none',
              background: activeView === item.view ? T.purpleLight : 'transparent',
              color: activeView === item.view ? T.purple : T.body,
              transition: 'all 0.12s',
            }}>{item.label}</button>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ fontSize: 11, color: T.body, background: T.bg, border: `1px solid ${T.border}`, borderRadius: '20px', padding: '3px 10px' }}>
          Acme Corp
        </div>
        <div style={{
          width: 28, height: 28, borderRadius: '50%', background: T.navy,
          color: '#fff', fontSize: 11, fontWeight: 600,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>SC</div>
      </div>
    </nav>
  );
}

export default function App() {
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [history, setHistory] = useState<HistoryEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<AppView>('dashboard');
  const [drawerOpen, setDrawerOpen] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [reviewItems, setReviewItems] = useState<ReviewItem[]>([]);
  const [reviewSource, setReviewSource] = useState<string>('');
  const [readonlyMeta, setReadonlyMeta] = useState<ReadonlyEvent | null>(null);
  const [drawerError, setDrawerError] = useState<SyncError | null>(null);
  const [simulateMode, setSimulateMode] = useState<SimulateMode>('live');
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    const data = await getIntegrations();
    setIntegrations(data);
    setRefreshing(false);
    setToast({ msg: 'Integrations refreshed.', type: 'success' });
  };

  useEffect(() => {
    getIntegrations().then(data => {
      setIntegrations(data);
      setLoading(false);
    });
  }, []);

  const [historyLoading, setHistoryLoading] = useState(false);

  const selectedIntegration = integrations.find(i => i.id === drawerOpen) ?? null;

  const openDrawer = async (integration: Integration) => {
    setDrawerOpen(integration.id);
    setDrawerError(null);
    setHistoryLoading(true);
    try {
      const data = await getHistory(integration.id);
      setHistory(data);
    } catch {
      setHistory([]);
    } finally {
      setHistoryLoading(false);
    }
  };

  const closeDrawer = () => {
    setDrawerOpen(null);
    setDrawerError(null);
  };

  const handleSyncNow = async () => {
    if (!drawerOpen) return;
    setSyncing(true);
    setDrawerError(null);
    const intId = drawerOpen;

    setIntegrations(prev => prev.map(i => i.id === intId ? { ...i, status: 'syncing' } : i));

    try {
      await new Promise(r => setTimeout(r, 900));
      const result = await fetchSync(simulateMode, intId);

      if (!result.ok) {
        const code = result.status;
        const intName = integrations.find(i => i.id === intId)?.name ?? 'Integration';
        const msg = code === 502
          ? `${intName} is temporarily unreachable.`
          : code >= 500
          ? 'portier encountered an unexpected server error.'
          : `Connection rejected — check your API credentials (${code}).`;
        setDrawerError({ code: code === 0 ? 'NET' : code, msg });
        setIntegrations(prev => prev.map(i => i.id === intId ? { ...i, status: 'error' } : i));
        setSyncing(false);
        return;
      }

      const json = result.data;
      const integration = integrations.find(i => i.id === intId);
      const existingConflicts = await getConflicts(intId);
      const items = buildReviewItems(json.data.sync_approval ? { sync_approval: json.data.sync_approval } : null, existingConflicts);

      if (items.length === 0) {
        setToast({ msg: 'Everything is up to date — no changes found.', type: 'success' });
        setIntegrations(prev => prev.map(i => i.id === intId ? { ...i, status: 'synced', lastSync: 'Just now' } : i));
        setSyncing(false);
        return;
      }

      setReviewSource(json.data.sync_approval?.application_name ?? integration?.name ?? 'Integration');
      setReviewItems(items);
      setDrawerOpen(null);
      setDrawerError(null);
      setView('review');
    } catch {
      setDrawerError({ code: 'NET', msg: 'Unable to connect. Check your network.' });
      setIntegrations(prev => prev.map(i => i.id === intId ? { ...i, status: 'error' } : i));
    }

    setSyncing(false);
  };

  const handleApplyReview = (appliedItems: ReviewItem[]) => {
    const acceptedConflicts = appliedItems.filter(i => i.type === 'conflict' && i.resolution === 'accept').length;
    const appliedUpdates = appliedItems.filter(i => i.type === 'update' && i.selected !== false).length;
    const total = acceptedConflicts + appliedUpdates;

    const sourceIntId = reviewSource === 'HubSpot' ? 'hubspot'
      : reviewSource === 'Salesforce' ? 'salesforce'
      : reviewSource === 'Slack' ? 'slack' : null;

    if (sourceIntId) {
      setIntegrations(prev => prev.map(i =>
        i.id === sourceIntId ? { ...i, status: 'synced', conflicts: 0, lastSync: 'Just now' } : i,
      ));
    }

    setReviewItems([]);
    setView('dashboard');
    setToast({ msg: `${total} change${total !== 1 ? 's' : ''} applied from ${reviewSource}.`, type: 'success' });
  };

  const handleOpenHistoryReview = (eventId: string) => {
    const ev = READONLY_EVENTS[eventId];
    if (!ev) return;
    setReadonlyMeta(ev);
    setReviewItems(ev.items);
    setReviewSource(ev.source);
    setView('review-readonly');
  };

  if (view === 'review' || view === 'review-readonly') {
    return (
      <>
        <SyncReview
          items={reviewItems}
          source={reviewSource}
          readonly={view === 'review-readonly'}
          readonlyMeta={readonlyMeta}
          onApply={handleApplyReview}
          onCancel={() => { setView('dashboard'); setReviewItems([]); }}
        />
        {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
      </>
    );
  }

  if (view === 'audit') {
    return (
      <>
        <AppNav onDashboard={() => setView('dashboard')} onAudit={() => setView('audit')} activeView={view} />
        <AuditLog onBack={() => setView('dashboard')} onOpenReview={handleOpenHistoryReview} />
        {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
      </>
    );
  }

  return (
    <div style={{ fontFamily: T.font, minHeight: '100vh', background: T.bg }}>
      <AppNav onDashboard={() => setView('dashboard')} onAudit={() => setView('audit')} activeView={view} />
      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', gap: 12 }}>
          <MiniSpinner size={24} color={T.purple} />
          <span style={{ fontSize: 13, color: T.body }}>Loading integrations...</span>
        </div>
      ) : integrations.length === 0 ? (
        <EmptyState />
      ) : (
        <IntegrationsList integrations={integrations} onSelect={openDrawer} onRefresh={handleRefresh} isRefreshing={refreshing} />
      )}

      {drawerOpen && selectedIntegration && (
        <DetailDrawer
          integration={selectedIntegration}
          history={history}
          historyLoading={historyLoading}
          onClose={closeDrawer}
          onSyncNow={handleSyncNow}
          syncing={syncing}
          drawerError={drawerError}
          onRetry={handleSyncNow}
          onDismissError={() => setDrawerError(null)}
          onOpenHistoryReview={handleOpenHistoryReview}
          simulateMode={simulateMode}
          onSimulateModeChange={setSimulateMode}
        />
      )}

      {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
