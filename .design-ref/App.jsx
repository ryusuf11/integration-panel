
// v2 App — wires SyncReview for Sync Now, conflict review, and history readonly

const API_URL = 'https://portier-takehometest.onrender.com/api/v1/data/sync';

function AppV2() {
  const [integrations, setIntegrations] = React.useState(INTEGRATIONS_V2);
  const [view, setView] = React.useState('dashboard'); // dashboard | audit | review | review-readonly
  const [drawerOpen, setDrawerOpen] = React.useState(null);
  const [toast, setToast] = React.useState(null);
  const [syncing, setSyncing] = React.useState(false);
  const [reviewItems, setReviewItems] = React.useState([]);
  const [reviewSource, setReviewSource] = React.useState(null);
  const [readonlyMeta, setReadonlyMeta] = React.useState(null);
  const [tweaksOpen, setTweaksOpen] = React.useState(false);
  const [tweaks, setTweaks] = React.useState(V2_TWEAK_DEFAULTS);
  const [simulateMode, setSimulateMode] = React.useState('live'); // live | 200 | 400 | 500 | 502

  const MOCK_200 = {
    data: {
      sync_approval: {
        application_name: 'HubSpot',
        changes: [
          { id: 'change_001', field_name: 'user.email',   change_type: 'UPDATE', current_value: 'evan.temp@company.com', new_value: 'evan@company.com' },
          { id: 'change_002', field_name: 'user.name',    change_type: 'UPDATE', current_value: 'Evan R.',               new_value: 'Evan Roth' },
        ]
      }
    }
  };

  React.useEffect(() => {
    const handler = (e) => {
      if (e.data?.type === '__activate_edit_mode') setTweaksOpen(true);
      if (e.data?.type === '__deactivate_edit_mode') setTweaksOpen(false);
    };
    window.addEventListener('message', handler);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', handler);
  }, []);

  const selectedIntegration = integrations.find(i => i.id === drawerOpen);

  const [drawerError, setDrawerError] = React.useState(null);

  const openDrawer = (integration) => { setDrawerOpen(integration.id); setDrawerError(null); };
  const closeDrawer = () => { setDrawerOpen(null); setDrawerError(null); };

  // Sync Now → fetch API → go to unified Review page
  const handleSyncNow = async () => {
    setSyncing(true);
    setDrawerError(null);
    const intId = drawerOpen;

    // Simulate mode — bypass real API
    const simulate = async () => {
      if (simulateMode === '400') return { ok: false, status: 400 };
      if (simulateMode === '500') return { ok: false, status: 500 };
      if (simulateMode === '502') return { ok: false, status: 502 };
      if (simulateMode === '200') return { ok: true, json: async () => MOCK_200 };
      return fetch(API_URL); // live
    };

    try {
      await new Promise(r => setTimeout(r, 900)); // loading feel
      const res = await simulate();
      if (!res.ok) {
        const code = res.status;
        const intName = integrations.find(i => i.id === intId)?.name || 'Integration';
        const msg = code === 502 ? `${intName} is temporarily unreachable.`
          : code >= 500 ? 'portier encountered an unexpected server error.'
          : `Connection rejected — check your API credentials (${code}).`;
        setDrawerError({ code, msg });
        setSyncing(false);
        return;
      }
      const json = await res.json();
      const integration = integrations.find(i => i.id === intId);
      const existingConflicts = intId === 'hubspot' ? CONFLICTS_V2 : [];
      const items = buildReviewItems(json.data, existingConflicts);
      if (items.length === 0) {
        setToast({ msg: 'Everything is up to date — no changes found.', type: 'success' });
        setIntegrations(prev => prev.map(i => i.id === intId ? { ...i, status: 'synced', lastSync: 'Just now' } : i));
        setSyncing(false);
        return;
      }
      setReviewSource(json.data?.sync_approval?.application_name || integration?.name || 'Integration');
      setReviewItems(items);
      setDrawerOpen(null);
      setDrawerError(null);
      setView('review');
    } catch {
      setDrawerError({ code: 'NET', msg: 'Unable to connect. Check your network.' });
    }
    setSyncing(false);
  };

  // Apply reviewed changes
  const handleApplyReview = (appliedItems) => {
    const acceptedConflicts = appliedItems.filter(i => i.type === 'conflict' && i.resolution === 'accept').length;
    const keptConflicts     = appliedItems.filter(i => i.type === 'conflict' && i.resolution === 'keep').length;
    const appliedUpdates    = appliedItems.filter(i => i.type === 'update' && i.selected !== false).length;
    const total = acceptedConflicts + appliedUpdates;

    // Mark the relevant integration as synced
    const sourceIntId = reviewSource === 'HubSpot' ? 'hubspot'
      : reviewSource === 'Salesforce' ? 'salesforce'
      : reviewSource === 'Slack' ? 'slack' : null;

    if (sourceIntId) {
      setIntegrations(prev => prev.map(i =>
        i.id === sourceIntId ? { ...i, status: 'synced', conflicts: 0, lastSync: 'Just now' } : i
      ));
    }

    setReviewItems([]);
    setView('dashboard');
    setToast({ msg: `${total} change${total !== 1 ? 's' : ''} applied from ${reviewSource}.`, type: 'success' });
  };

  // History row → open readonly review
  const handleOpenHistoryReview = (eventId) => {
    const ev = READONLY_EVENTS[eventId];
    if (!ev) return;
    setReadonlyMeta({ title: ev.title, ts: ev.ts, version: ev.version, source: ev.source });
    setReviewItems(ev.items);
    setReviewSource(ev.source);
    setView('review-readonly');
  };

  // ── Render views ────────────────────────────────────────────────────────────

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
        {toast && <Toast2 msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
      </>
    );
  }

  if (view === 'audit') {
    return (
      <>
        <AppNav onDashboard={() => setView('dashboard')} onAudit={() => setView('audit')} activeView={view} />
        <AuditLog onBack={() => setView('dashboard')} onOpenReview={handleOpenHistoryReview} />
        {toast && <Toast2 msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
      </>
    );
  }

  // Dashboard (default)
  return (
    <div style={{ fontFamily: DS2.font, minHeight: '100vh', background: DS2.bg }}>
      <AppNav onDashboard={() => setView('dashboard')} onAudit={() => setView('audit')} activeView={view} />
      <Dashboard integrations={integrations} onSelect={openDrawer} />

      {drawerOpen && selectedIntegration && (
        <DetailDrawer
          integration={selectedIntegration}
          history={HISTORY_V2}
          onClose={closeDrawer}
          onSyncNow={handleSyncNow}
          syncing={syncing}
          drawerError={drawerError}
          onRetry={(clear) => { if (clear === null) { setDrawerError(null); } else { handleSyncNow(); } }}
          onOpenHistoryReview={handleOpenHistoryReview}
          simulateMode={simulateMode}
        />
      )}

      {toast && <Toast2 msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}

      {tweaksOpen && (
        <div style={{
          position: 'fixed', bottom: 20, right: 20, zIndex: 300,
          background: DS2.white, border: `1px solid ${DS2.border}`,
          borderRadius: DS2.r.lg, padding: '16px 18px', width: 230,
          boxShadow: DS2.shadow.lg,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: DS2.navy }}>Tweaks</span>
            <button onClick={() => setTweaksOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: DS2.muted, fontSize: 16 }}>×</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <TweakRow label="Simulate Sync Now">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4, width: '100%' }}>
                {[
                  { code: 'live', label: '🌐 Live API' },
                  { code: '200',  label: '✅ 200 — Success' },
                  { code: '400',  label: '🔑 400 — Config error' },
                  { code: '500',  label: '⚙️ 500 — Server error' },
                  { code: '502',  label: '🔌 502 — Gateway error' },
                ].map(opt => (
                  <button key={opt.code} onClick={() => setSimulateMode(opt.code)} style={{
                    fontFamily: DS2.font, fontSize: 12, padding: '5px 10px', textAlign: 'left',
                    borderRadius: DS2.r.sm, border: `1px solid ${simulateMode === opt.code ? DS2.purple : DS2.border}`,
                    background: simulateMode === opt.code ? DS2.purpleLight : 'transparent',
                    color: simulateMode === opt.code ? DS2.purple : DS2.label,
                    cursor: 'pointer', width: '100%',
                  }}>{opt.label}</button>
                ))}
              </div>
            </TweakRow>
            <TweakRow label="Card density">
              {['cozy','compact'].map(opt => (
                <TweakBtn key={opt} active={tweaks.density === opt} onClick={() => {
                  const next = { ...tweaks, density: opt };
                  setTweaks(next);
                  window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { density: opt } }, '*');
                }}>{opt}</TweakBtn>
              ))}
            </TweakRow>
            <TweakRow label="Show record count">
              <TweakBtn active={tweaks.showStats} onClick={() => {
                const next = { ...tweaks, showStats: !tweaks.showStats };
                setTweaks(next);
                window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { showStats: next.showStats } }, '*');
              }}>{tweaks.showStats ? 'On' : 'Off'}</TweakBtn>
            </TweakRow>
          </div>
        </div>
      )}
    </div>
  );
}

function AppNav({ onDashboard, onAudit, activeView }) {
  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)',
      borderBottom: `1px solid ${DS2.border}`,
      padding: '0 24px', height: 52,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 26, height: 26, borderRadius: '7px', background: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M1.5 6.5h10M6.5 1.5l5 5-5 5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span style={{ fontSize: 14, fontWeight: 700, color: DS2.navy, letterSpacing: '-0.02em' }}>portier</span>
        </div>
        <div style={{ display: 'flex', gap: 2 }}>
          {[
            { label: 'Integrations', view: 'dashboard', action: onDashboard },
            { label: 'Audit Log',    view: 'audit',     action: onAudit },
          ].map(item => (
            <button key={item.view} onClick={item.action} style={{
              fontFamily: DS2.font, fontSize: 13, fontWeight: 500, cursor: 'pointer',
              padding: '5px 12px', borderRadius: DS2.r.sm, border: 'none',
              background: activeView === item.view ? DS2.purpleLight : 'transparent',
              color: activeView === item.view ? DS2.purple : DS2.body,
              transition: 'all 0.12s',
            }}>{item.label}</button>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ fontSize: 11, color: DS2.body, background: DS2.bg, border: `1px solid ${DS2.border}`, borderRadius: '20px', padding: '3px 10px' }}>Acme Corp</div>
        <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#0f172a', color: '#fff', fontSize: 11, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>SC</div>
      </div>
    </nav>
  );
}

function TweakRow({ label, children }) {
  return (
    <div>
      <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: DS2.muted, marginBottom: 6 }}>{label}</div>
      <div style={{ display: 'flex', gap: 6 }}>{children}</div>
    </div>
  );
}
function TweakBtn({ children, active, onClick }) {
  return (
    <button onClick={onClick} style={{
      fontFamily: DS2.font, fontSize: 12, padding: '4px 10px', borderRadius: DS2.r.sm,
      cursor: 'pointer', border: `1px solid ${active ? DS2.purple : DS2.border}`,
      background: active ? DS2.purple : 'transparent', color: active ? '#fff' : DS2.label,
    }}>{children}</button>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AppV2 />);
