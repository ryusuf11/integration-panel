
// SyncReview — unified single-page review for both updates and conflicts
// Replaces ConflictWizard + ReviewChanges
// readonly=true shows past event detail from history

// ─── Mock data builders ──────────────────────────────────────────────────────

// HubSpot pre-existing conflicts
const CONFLICTS_V2 = [
  { id:'c1', entity:'Contact', recordName:'Evan Roth',  field:'email',  label:'Email Address', description:'Primary contact email',   currentValue:'evan.temp@company.com', incomingValue:'evan@company.com',      source:'HubSpot', updatedAt:'2 hours ago',  changeType:'UPDATE' },
  { id:'c2', entity:'Contact', recordName:'Evan Roth',  field:'phone',  label:'Phone Number',  description:'Primary phone',           currentValue:'+1 (415) 000-1234',      incomingValue:'+1 (628) 555-9876',    source:'HubSpot', updatedAt:'2 hours ago',  changeType:'UPDATE' },
  { id:'c3', entity:'Contact', recordName:'Priya Nair', field:'status', label:'Account Status',description:'User account status',     currentValue:'active',                 incomingValue:'suspended',            source:'HubSpot', updatedAt:'15 min ago',   changeType:'UPDATE' },
];
window.CONFLICTS_V2 = CONFLICTS_V2;

// Called when Sync Now API returns data — merge API changes + existing conflicts
function buildReviewItems(apiData, existingConflicts) {
  const items = [];

  // Map API changes as 'update' type
  const changes = apiData?.sync_approval?.changes || [];
  changes.forEach(c => {
    items.push({
      id: c.id,
      type: 'update',
      entity: 'Contact',
      recordName: 'Evan Roth',
      field: c.field_name,
      label: c.field_name.split('.').pop().replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      currentValue: c.current_value,
      newValue: c.new_value,
      source: apiData?.sync_approval?.application_name || 'Integration',
      selected: true,
    });
  });

  // Map existing conflicts as 'conflict' type
  (existingConflicts || []).forEach(c => {
    items.push({
      id: c.id,
      type: 'conflict',
      entity: c.entity,
      recordName: c.recordName,
      field: c.field,
      label: c.label,
      currentValue: c.currentValue,
      newValue: c.incomingValue,
      source: c.source,
      resolution: null,
      warning: c.field === 'status' ? 'Changing to "suspended" will prevent this user from logging in.' : null,
    });
  });

  return items;
}

// Readonly history item sets — keyed by event id
const READONLY_EVENTS = {
  h5: {
    title: 'HubSpot sync — conflicts detected',
    ts: 'Today, 9:43 AM', version: 'v0.89', source: 'HubSpot',
    items: [
      { id:'r1', type:'conflict', entity:'Contact', recordName:'Evan Roth',   field:'email',  label:'Email Address',   currentValue:'evan.temp@company.com',  newValue:'evan@company.com',       source:'HubSpot', resolution:'accept',  resolvedBy:'Sarah K.', note:'' },
      { id:'r2', type:'conflict', entity:'Contact', recordName:'Evan Roth',   field:'phone',  label:'Phone Number',    currentValue:'+1 (415) 000-1234',       newValue:'+1 (628) 555-9876',       source:'HubSpot', resolution:'keep',    resolvedBy:'Sarah K.', note:'' },
      { id:'r3', type:'conflict', entity:'Contact', recordName:'Priya Nair',  field:'status', label:'Account Status',  currentValue:'active',                  newValue:'suspended',              source:'HubSpot', resolution:'keep',    resolvedBy:'Sarah K.', note:'Confirmed with customer — status should remain active.' },
    ],
  },
  h4: {
    title: 'HubSpot sync — 12 fields updated',
    ts: 'Today, 7:12 AM', version: 'v0.88', source: 'HubSpot',
    items: [
      { id:'r4', type:'update', entity:'Contact', recordName:'Evan Roth',  field:'contact.email', label:'Email',        currentValue:'old@domain.com',  newValue:'evan@company.com',   source:'HubSpot', selected:true },
      { id:'r5', type:'update', entity:'Contact', recordName:'Evan Roth',  field:'contact.title', label:'Job Title',    currentValue:'Engineer',        newValue:'Senior Engineer',    source:'HubSpot', selected:true },
      { id:'r6', type:'Contact',recordName:'Deal',field:'deal.stage',      label:'Deal Stage',     currentValue:'Prospecting',     newValue:'Qualified',          entity:'Deal', source:'HubSpot', selected:true },
    ],
  },
  e10: {
    title: 'HubSpot conflict resolved by Sarah K.',
    ts: 'Yesterday, 10:30 AM', version: 'v0.86', source: 'HubSpot',
    items: [
      { id:'r7', type:'conflict', entity:'Contact', recordName:'Priya Nair', field:'status', label:'Account Status', currentValue:'suspended', newValue:'active', source:'HubSpot', resolution:'accept', resolvedBy:'Sarah K.', note:'Confirmed with customer directly.' },
    ],
  },
};

window.buildReviewItems = buildReviewItems;
window.READONLY_EVENTS = READONLY_EVENTS;

// ─── Main component ──────────────────────────────────────────────────────────

function SyncReview({ items: initialItems, source, onApply, onCancel, readonly, readonlyMeta }) {
  const [items, setItems] = React.useState(initialItems || []);

  const updates   = items.filter(i => i.type === 'update');
  const conflicts = items.filter(i => i.type === 'conflict');
  const resolvedConflicts = conflicts.filter(i => i.resolution !== null);
  const selectedUpdates   = updates.filter(i => i.selected);
  const unresolvedCount   = conflicts.filter(i => i.resolution === null).length;
  const canApply = !readonly && unresolvedCount === 0 && (selectedUpdates.length > 0 || resolvedConflicts.length > 0);
  const totalActions = selectedUpdates.length + resolvedConflicts.filter(i => i.resolution === 'accept').length;

  const [applying, setApplying] = React.useState(false);

  const setResolution = (id, resolution) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, resolution } : i));
  };
  const setSelected = (id, selected) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, selected } : i));
  };
  const setAllUpdates = (selected) => {
    setItems(prev => prev.map(i => i.type === 'update' ? { ...i, selected } : i));
  };

  const handleApply = async () => {
    setApplying(true);
    await new Promise(r => setTimeout(r, 1200));
    setApplying(false);
    onApply(items);
  };

  // Group items by entity+recordName
  const groups = React.useMemo(() => {
    const map = {};
    items.forEach(item => {
      const key = `${item.entity}·${item.recordName}`;
      if (!map[key]) map[key] = { entity: item.entity, recordName: item.recordName, items: [] };
      map[key].items.push(item);
    });
    return Object.values(map);
  }, [items]);

  return (
    <div style={{ minHeight: '100vh', background: DS2.bg, fontFamily: DS2.font, display: 'flex', flexDirection: 'column' }}>
      {/* Sticky top bar */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 20,
        background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(10px)',
        borderBottom: `1px solid ${DS2.border}`,
        padding: '0 28px', height: 56,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button onClick={onCancel} style={{ background: 'none', border: 'none', cursor: 'pointer', color: DS2.body, fontSize: 13, fontFamily: DS2.font, padding: 0 }}>
            ← {readonly ? 'Close' : 'Cancel'}
          </button>
          <div style={{ width: 1, height: 16, background: DS2.border }} />
          {source && <IntLogo name={source} size={22} />}
          <span style={{ fontSize: 14, fontWeight: 700, color: DS2.navy, letterSpacing: '-0.02em' }}>
            {readonly ? readonlyMeta?.title || 'Change History' : `Review changes from ${source}`}
          </span>
          {readonly && readonlyMeta?.ts && (
            <span style={{ fontSize: 12, color: DS2.muted }}>{readonlyMeta.ts}</span>
          )}
        </div>

        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {!readonly && (
            <>
              {unresolvedCount > 0 && (
                <span style={{ fontSize: 12, color: DS2.warning, fontWeight: 500 }}>
                  {unresolvedCount} conflict{unresolvedCount !== 1 ? 's' : ''} need a decision
                </span>
              )}
              <Btn variant="neutral" size="sm" onClick={onCancel}>Discard</Btn>
              <Btn variant="primary" size="sm" onClick={handleApply} disabled={!canApply} loading={applying}>
                {applying ? 'Applying…' : `Apply ${totalActions} change${totalActions !== 1 ? 's' : ''}`}
              </Btn>
            </>
          )}
          {readonly && (
            <span style={{
              fontSize: 12, fontFamily: DS2.mono, color: DS2.purple,
              background: 'rgba(3,105,161,0.07)', border: '1px solid rgba(3,105,161,0.15)',
              borderRadius: '4px', padding: '2px 8px',
            }}>{readonlyMeta?.version}</span>
          )}
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, maxWidth: 760, margin: '0 auto', width: '100%', padding: '32px 24px' }}>

        {/* Summary pills */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
          {conflicts.length > 0 && (
            <SummaryPill
              label={readonly ? `${conflicts.length} conflict${conflicts.length !== 1 ? 's' : ''}` : `${conflicts.length} conflict${conflicts.length !== 1 ? 's' : ''} — choose one`}
              color={readonly ? DS2.success : DS2.warning}
              bg={readonly ? DS2.successBg : DS2.warningBg}
              border={readonly ? DS2.successBorder : DS2.warningBorder}
            />
          )}
          {updates.length > 0 && (
            <SummaryPill
              label={readonly ? `${updates.filter(u => u.selected !== false).length} update${updates.length !== 1 ? 's' : ''} applied` : `${updates.length} update${updates.length !== 1 ? 's' : ''}`}
              color={DS2.purple} bg="rgba(3,105,161,0.07)" border="rgba(3,105,161,0.2)"
            />
          )}
          {!readonly && (
            <span style={{ fontSize: 12, color: DS2.muted, marginLeft: 'auto', alignSelf: 'center' }}>
              {source} · {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
          )}
        </div>

        {/* Groups */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {groups.map(group => (
            <EntityGroup
              key={`${group.entity}-${group.recordName}`}
              group={group}
              readonly={readonly}
              onResolve={setResolution}
              onToggle={setSelected}
              source={source || readonlyMeta?.source}
            />
          ))}
        </div>

        {/* Sticky bottom apply bar */}
        {!readonly && (
          <div style={{
            position: 'sticky', bottom: 0,
            background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(10px)',
            borderTop: `1px solid ${DS2.border}`,
            marginTop: 32, padding: '14px 0',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
          }}>
            <div style={{ fontSize: 13, color: DS2.body }}>
              {unresolvedCount > 0 ? (
                <span style={{ color: DS2.warning }}>Resolve {unresolvedCount} conflict{unresolvedCount !== 1 ? 's' : ''} before applying.</span>
              ) : canApply ? (
                <><span style={{ fontWeight: 600, color: DS2.success }}>{totalActions} change{totalActions !== 1 ? 's' : ''}</span> ready to apply.</>
              ) : (
                <span style={{ color: DS2.muted }}>Select at least one change to apply.</span>
              )}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Btn variant="neutral" size="md" onClick={onCancel}>Cancel</Btn>
              <Btn variant="primary" size="md" onClick={handleApply} disabled={!canApply} loading={applying}>
                {applying ? 'Applying…' : `Apply ${totalActions} change${totalActions !== 1 ? 's' : ''}`}
              </Btn>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Entity group ────────────────────────────────────────────────────────────

function EntityGroup({ group, readonly, onResolve, onToggle, source }) {
  return (
    <div style={{
      background: DS2.white, border: `1px solid ${DS2.border}`,
      borderRadius: DS2.r.lg, overflow: 'hidden', boxShadow: DS2.shadow.xs,
    }}>
      {/* Group header */}
      <div style={{
        padding: '10px 18px', background: DS2.bg,
        borderBottom: `1px solid ${DS2.border}`,
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: DS2.muted }}>
          {group.entity}
        </span>
        <span style={{ fontSize: 12, color: DS2.border }}>·</span>
        <span style={{ fontSize: 13, fontWeight: 600, color: DS2.label }}>{group.recordName}</span>
      </div>

      {/* Items */}
      <div>
        {group.items.map((item, i) => (
          <div key={item.id} style={{ borderBottom: i < group.items.length - 1 ? `1px solid ${DS2.border}` : 'none' }}>
            {item.type === 'update'
              ? <UpdateRow item={item} readonly={readonly} onToggle={onToggle} source={source} />
              : <ConflictRow item={item} readonly={readonly} onResolve={onResolve} source={source} />
            }
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Update row (simple before→after) ────────────────────────────────────────

function UpdateRow({ item, readonly, onToggle, source }) {
  const applied = item.selected !== false;
  return (
    <div style={{
      padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 14,
      opacity: applied ? 1 : 0.5, transition: 'opacity 0.15s',
    }}>
      {/* Checkbox or status */}
      {readonly ? (
        <div style={{
          width: 20, height: 20, borderRadius: '50%', flexShrink: 0,
          background: applied ? DS2.successBg : '#f1f5f9',
          border: `1.5px solid ${applied ? DS2.successBorder : DS2.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 10, color: applied ? DS2.success : DS2.muted,
        }}>
          {applied ? '✓' : '–'}
        </div>
      ) : (
        <Checkbox checked={applied} onChange={() => onToggle(item.id, !applied)} />
      )}

      {/* Field label */}
      <div style={{ width: 140, flexShrink: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: DS2.navy }}>{item.label}</div>
        <div style={{ fontSize: 11, fontFamily: DS2.mono, color: DS2.muted, marginTop: 1 }}>{item.field}</div>
      </div>

      {/* Before → After */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <span style={{
          fontSize: 13, fontFamily: DS2.mono, color: '#991b1b',
          background: '#fef2f2', border: '1px solid #fecaca',
          borderRadius: '6px', padding: '4px 10px',
          textDecoration: applied ? 'line-through' : 'none',
        }}>{item.currentValue}</span>
        <span style={{ color: DS2.muted, fontSize: 14 }}>→</span>
        <span style={{
          fontSize: 13, fontFamily: DS2.mono, color: '#166534',
          background: '#f0fdf4', border: '1px solid #bbf7d0',
          borderRadius: '6px', padding: '4px 10px', fontWeight: 600,
        }}>{item.newValue}</span>
      </div>

      {/* Tag */}
      <span style={{
        fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em',
        color: DS2.purple, background: 'rgba(3,105,161,0.07)',
        border: '1px solid rgba(3,105,161,0.2)', borderRadius: '4px', padding: '2px 7px', flexShrink: 0,
      }}>Update</span>
    </div>
  );
}

// ─── Conflict row (side-by-side choice) ──────────────────────────────────────

function ConflictRow({ item, readonly, onResolve, source }) {
  const resolved = item.resolution !== null;

  return (
    <div style={{ padding: '16px 18px' }}>
      {/* Field header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: DS2.navy }}>{item.label}</span>
        <span style={{
          fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em',
          color: DS2.warning, background: DS2.warningBg,
          border: `1px solid ${DS2.warningBorder}`, borderRadius: '4px', padding: '2px 7px',
        }}>Conflict</span>
        {item.warning && (
          <span style={{ fontSize: 11, color: DS2.error, background: DS2.errorBg, border: `1px solid ${DS2.errorBorder}`, borderRadius: '4px', padding: '2px 8px' }}>
            ⚠ {item.warning}
          </span>
        )}
        {readonly && item.resolvedBy && (
          <span style={{ fontSize: 11, color: DS2.muted, marginLeft: 'auto' }}>Resolved by {item.resolvedBy}</span>
        )}
      </div>

      {/* Two options side by side */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <ConflictOption
          label="Your current value"
          value={item.currentValue}
          chosen={item.resolution === 'keep'}
          accepted={item.resolution === 'accept'}
          readonly={readonly}
          onClick={() => !readonly && onResolve(item.id, 'keep')}
          source="Your system"
          type="keep"
        />
        <ConflictOption
          label={`From ${item.source || source}`}
          value={item.newValue}
          chosen={item.resolution === 'accept'}
          accepted={item.resolution === 'keep'}
          readonly={readonly}
          onClick={() => !readonly && onResolve(item.id, 'accept')}
          source={item.source || source}
          type="accept"
        />
      </div>

      {/* Readonly note */}
      {readonly && item.note && (
        <div style={{ marginTop: 8, fontSize: 12, color: DS2.body, fontStyle: 'italic', paddingLeft: 2 }}>
          Note: "{item.note}"
        </div>
      )}
    </div>
  );
}

function ConflictOption({ label, value, chosen, accepted, readonly, onClick, source, type }) {
  const [hov, setHov] = React.useState(false);
  const isChosen = chosen;
  const isDimmed = accepted; // the other one was chosen
  const borderColor = isChosen ? DS2.success : (hov && !readonly ? DS2.purple : DS2.border);
  const bg = isChosen ? (type === 'keep' ? '#f8fafc' : '#f0fdf4') : (isDimmed ? '#f8fafc' : DS2.white);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        border: `2px solid ${borderColor}`, borderRadius: DS2.r.md,
        padding: '12px 14px', cursor: readonly ? 'default' : 'pointer',
        background: bg, opacity: isDimmed ? 0.5 : 1,
        transition: 'all 0.15s ease', position: 'relative',
      }}
    >
      {/* Chosen badge */}
      {isChosen && (
        <div style={{
          position: 'absolute', top: -1, right: -1,
          background: DS2.success, color: '#fff',
          fontSize: 10, fontWeight: 700, padding: '2px 8px',
          borderRadius: '0 8px 0 6px', letterSpacing: '0.04em',
        }}>
          {readonly ? '✓ Chosen' : '✓ Selected'}
        </div>
      )}
      <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: DS2.muted, marginBottom: 6 }}>
        {label}
      </div>
      <div style={{ fontSize: 15, fontWeight: 700, color: DS2.navy, fontFamily: DS2.mono, wordBreak: 'break-all', marginBottom: 2 }}>
        {value}
      </div>
      {!isChosen && !isDimmed && !readonly && (
        <div style={{ fontSize: 11, color: DS2.purple, marginTop: 6, fontWeight: 500 }}>Click to select</div>
      )}
    </div>
  );
}

function SummaryPill({ label, color, bg, border }) {
  return (
    <span style={{
      fontSize: 12, fontWeight: 500, padding: '3px 12px', borderRadius: '20px',
      background: bg, color, border: `1px solid ${border}`,
    }}>{label}</span>
  );
}

window.SyncReview = SyncReview;
window.buildReviewItems = buildReviewItems;
window.READONLY_EVENTS = READONLY_EVENTS;
