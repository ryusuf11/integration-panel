import type { Integration } from '@/api/types'
import { IntLogo } from '@/components/ui/int-logo'
import { LoadingState } from '@/components/ui/loading-state'
import { MiniSpinner } from '@/components/ui/mini-spinner'
import { StatusPill } from '@/components/ui/status-pill'
import { useIntegrations } from '@/hooks/useIntegrations'
import { cn } from '@/lib/utils'

interface IntegrationsListProps {
  onSelect: (integration: Integration) => void
}

export function IntegrationsList({ onSelect }: IntegrationsListProps) {
  const { data: integrations = [], isLoading } = useIntegrations()
  const needsAttention = integrations.filter((i) => i.status === 'conflict' || i.status === 'error')

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <LoadingState fullPage={false} message="Loading integrations..." />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background font-sans">
      <div className="app-container py-10">
        {/* Page title */}
        <div className="mb-7">
          <h1 className="text-[22px] font-bold text-navy m-0 tracking-[-0.03em]">Integrations</h1>
          <p className="text-sm text-body mt-1">
            {integrations.length} connected services · last checked just now
          </p>
        </div>

        {/* Attention banner */}
        {needsAttention.length > 0 && (
          <div className="bg-warning-bg border border-warning-border rounded-md px-[18px] py-[14px] mb-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex gap-[10px] items-start sm:items-center">
              <span className="text-base shrink-0">⚠️</span>
              <div>
                <div className="text-[13px] font-semibold text-navy">
                  {needsAttention.length} integration{needsAttention.length > 1 ? 's' : ''} need
                  {needsAttention.length === 1 ? 's' : ''} your attention
                </div>
                <div className="text-xs text-label mt-[1px]">
                  {needsAttention.map((i) => i.name).join(' and ')}{' '}
                  {needsAttention.length === 1 ? 'has' : 'have'} issues that may affect your data.
                </div>
              </div>
            </div>
            <button
              onClick={() => onSelect(needsAttention[0])}
              className="text-xs font-medium px-[14px] py-1.5 rounded-sm cursor-pointer bg-white text-label border border-border hover:bg-background transition-colors w-full sm:w-auto"
            >
              Review now →
            </button>
          </div>
        )}

        {/* Card grid */}
        <div className="grid grid-cols-integration-grid gap-[14px]">
          {integrations.map((i) => (
            <IntegrationCard key={i.id} integration={i} onClick={() => onSelect(i)} />
          ))}
        </div>

        {integrations.length === 0 && (
          <div className="text-center py-[60px] text-muted text-sm">
            No integrations connected yet.
          </div>
        )}
      </div>
    </div>
  )
}

function IntegrationCard({
  integration: i,
  onClick,
}: {
  integration: Integration
  onClick: () => void
}) {
  return (
    <div
      onClick={onClick}
      data-integration-id={i.id}
      className={cn(
        'bg-white rounded-lg cursor-pointer p-5 transition-all duration-150 ease-in-out',
        'border border-border shadow-xs',
        'hover:border-border-hover hover:shadow-md hover:-translate-y-px',
      )}
    >
      <div className="flex items-start justify-between mb-[14px]">
        <IntLogo name={i.name} size={38} />
        <StatusPill status={i.status} compact />
      </div>
      <div className="text-[15px] font-bold text-navy mb-0.5 tracking-[-0.02em]">{i.name}</div>
      <div className="text-xs text-body mb-3">{i.category}</div>

      {/* Status line */}
      {i.status === 'conflict' && (
        <div className="text-xs text-warning font-medium">
          {i.conflicts} field{i.conflicts !== 1 ? 's' : ''} need your decision
        </div>
      )}
      {i.status === 'error' && <div className="text-xs text-error font-medium">{i.errorMsg}</div>}
      {i.status === 'syncing' && (
        <div className="text-xs text-syncing flex items-center gap-[5px]">
          <MiniSpinner size={11} />
          Syncing now…
        </div>
      )}
      {i.status === 'synced' && <div className="text-xs text-body">Last synced {i.lastSync}</div>}
    </div>
  )
}
