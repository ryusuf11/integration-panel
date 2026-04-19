import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'

import { IntLogo } from '@/components/ui/int-logo'
import { MiniSpinner } from '@/components/ui/mini-spinner'
import { getAuditLog } from '@/api/sync'
import { REVIEWABLE_EVENT_IDS } from '@/lib/mockData'
import { cn } from '@/lib/utils'

interface AuditLogPageProps {
  onBack: () => void
  onOpenReview: (eventId: string) => void
}

const STATUS_CONFIG: Record<
  string,
  { dot: string; label: string; bg: string; text: string; border: string; icon: string }
> = {
  synced: {
    dot: 'bg-success',
    label: 'Synced',
    bg: 'bg-success-bg',
    text: 'text-success',
    border: 'border-success-border',
    icon: '✓',
  },
  error: {
    dot: 'bg-error',
    label: 'Error',
    bg: 'bg-error-bg',
    text: 'text-error',
    border: 'border-error-border',
    icon: '!',
  },
  conflict: {
    dot: 'bg-warning',
    label: 'Conflict',
    bg: 'bg-warning-bg',
    text: 'text-warning',
    border: 'border-warning-border',
    icon: '⚡',
  },
  syncing: {
    dot: 'bg-syncing animate-v2-pulse',
    label: 'Syncing',
    bg: 'bg-border',
    text: 'text-navy',
    border: 'border-border',
    icon: '↻',
  },
}

export function AuditLogPage({ onBack, onOpenReview }: AuditLogPageProps) {
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'synced' | 'conflict' | 'error' | 'syncing'
  >('all')
  const [integrationFilter, setIntegrationFilter] = useState<string>('all')
  const [expanded, setExpanded] = useState<string | null>(null)

  const { data: events = [], isLoading } = useQuery({
    queryKey: ['auditLog'],
    queryFn: getAuditLog,
  })

  const integrations = ['all', ...Array.from(new Set(events.map((e) => e.integration)))]

  const filtered = events.filter((e) => {
    if (statusFilter !== 'all' && e.status !== statusFilter) return false
    if (integrationFilter !== 'all' && e.integration !== integrationFilter) return false
    return true
  })

  return (
    <div className="min-h-screen bg-background font-sans">
      <div className="max-w-[800px] mx-auto py-9 px-6">
        {/* Page header */}
        <div className="flex items-center gap-2.5 mb-1.5">
          <button
            onClick={onBack}
            className="bg-transparent border-none cursor-pointer text-body text-[13px] font-sans p-0 flex items-center gap-1 hover:opacity-80 transition-opacity"
          >
            ← Back
          </button>
        </div>
        <div className="mb-6">
          <h1 className="text-[22px] font-bold text-navy m-0 tracking-[-0.03em]">Audit Log</h1>
          <p className="text-sm text-body mt-1">
            Complete record of every sync event, change, and decision.
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-16">
            <MiniSpinner size={24} />
          </div>
        ) : (
          <>
            {/* Filters */}
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              {/* Status tabs */}
              <div className="flex gap-1 bg-white border border-border rounded-sm p-[3px]">
                {(['all', 'synced', 'conflict', 'error'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setStatusFilter(f)}
                    className={cn(
                      'font-sans text-xs font-medium px-3 py-1 rounded-[4px] border-none cursor-pointer capitalize transition-all duration-150',
                      statusFilter === f
                        ? 'bg-navy text-white'
                        : 'bg-transparent text-body hover:bg-black/5',
                    )}
                  >
                    {f === 'all' ? 'All events' : f}
                  </button>
                ))}
              </div>

              {/* Integration select */}
              <select
                value={integrationFilter}
                onChange={(e) => setIntegrationFilter(e.target.value)}
                className="font-sans text-xs text-label border border-border rounded-sm py-1.5 px-2.5 bg-white cursor-pointer outline-none hover:border-border-hover transition-colors"
              >
                {integrations.map((i) => (
                  <option key={i} value={i}>
                    {i === 'all' ? 'All integrations' : i}
                  </option>
                ))}
              </select>

              <span className="text-xs text-muted ml-auto">
                {filtered.length} event{filtered.length !== 1 ? 's' : ''}
              </span>
            </div>

            {/* Timeline */}
            <div className="flex flex-col relative">
              {/* Vertical guideline */}
              <div className="absolute left-[9px] top-2.5 bottom-2.5 w-0.5 bg-border rounded-[1px]" />

              {filtered.map((event) => {
                const sc = STATUS_CONFIG[event.status]
                const isOpen = expanded === event.id
                const hasReview = REVIEWABLE_EVENT_IDS.has(event.id)

                return (
                  <div key={event.id} className="flex gap-4 pb-3 relative z-10">
                    {/* Timeline dot */}
                    <div className="pt-3 shrink-0">
                      <div
                        className={cn(
                          'w-5 h-5 rounded-full flex items-center justify-center border-2 bg-white',
                          sc.border,
                        )}
                      >
                        <span className={cn('text-[9px] font-bold', sc.text)}>{sc.icon}</span>
                      </div>
                    </div>

                    {/* Event card */}
                    <div
                      className={cn(
                        'flex-1 bg-white border border-border rounded-md overflow-hidden transition-shadow duration-150',
                        isOpen ? 'shadow-sm' : 'shadow-xs',
                      )}
                    >
                      {/* Card header (clickable) */}
                      <div
                        onClick={() => setExpanded(isOpen ? null : event.id)}
                        className={cn(
                          'px-4 py-3 cursor-pointer flex items-start gap-3 transition-colors',
                          isOpen ? 'bg-[#fafbff]' : 'bg-white hover:bg-background',
                        )}
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-[3px]">
                            <IntLogo name={event.integration} size={18} />
                            <span className="text-[13px] font-semibold text-navy">
                              {event.integration}
                            </span>
                            <span className="text-xs text-muted">·</span>
                            <span className="text-xs text-body">{event.summary}</span>
                          </div>
                          <div className="flex gap-2.5 items-center flex-wrap">
                            <span className="text-[11px] text-muted">{event.ts}</span>
                            {event.actor !== 'auto' && (
                              <span className="text-[11px] text-body">by {event.actor}</span>
                            )}
                            <span className="text-[10px] font-mono text-primary bg-primary-light border border-primary-border rounded-[3px] px-1.5 py-[1px]">
                              {event.version}
                            </span>
                            {event.note && (
                              <span className="text-[11px] text-body italic">"{event.note}"</span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span
                            className={cn(
                              'text-[11px] font-medium px-2 py-0.5 rounded-[20px] border',
                              sc.bg,
                              sc.text,
                              sc.border,
                            )}
                          >
                            {sc.label}
                          </span>
                          {hasReview && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                onOpenReview(event.id)
                              }}
                              className="font-sans text-[11px] font-medium text-primary bg-primary-light border border-primary-border rounded-sm px-2 py-0.5 cursor-pointer whitespace-nowrap hover:bg-primary hover:text-white transition-colors"
                            >
                              View changes →
                            </button>
                          )}
                          <span className="text-xs text-muted w-3 text-center">
                            {isOpen ? '▲' : '▼'}
                          </span>
                        </div>
                      </div>

                      {/* Expanded field tags */}
                      {isOpen && event.fields.length > 0 && (
                        <div className="border-t border-border px-4 py-3 bg-[#fafbff]">
                          <div className="text-[10px] font-semibold uppercase tracking-[0.07em] text-muted mb-2">
                            Fields affected
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {event.fields.map((f) => (
                              <span
                                key={f}
                                className="text-[11px] font-mono text-label bg-white border border-border rounded px-2 py-[3px]"
                              >
                                {f}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      {isOpen && event.fields.length === 0 && event.status !== 'error' && (
                        <div className="border-t border-border px-4 py-3 bg-[#fafbff] text-xs text-muted">
                          Field-level detail not available for bulk events.
                        </div>
                      )}
                      {isOpen && event.status === 'error' && (
                        <div className="border-t border-error-border px-4 py-3 bg-error-bg">
                          <div className="text-xs text-error font-medium">
                            502 Gateway Error — integration server was unreachable at time of sync.
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-16 px-6 text-muted text-sm">
                No events match the current filters.
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
