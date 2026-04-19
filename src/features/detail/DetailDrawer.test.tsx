import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { DetailDrawer } from './DetailDrawer';
import type { Integration } from '@/api/types';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

const baseIntegration: Integration = {
  id: 'ind-hubspot',
  name: 'HubSpot',
  category: 'CRM',
  status: 'synced',
  version: '2.1.0',
  records: 12000,
  conflicts: 0,
  lastSync: '10m ago',
};

const renderComponent = (integration: Integration, onResolveConflicts = vi.fn()) => {
  return render(
    <QueryClientProvider client={queryClient}>
      <DetailDrawer integration={integration} onClose={vi.fn()} onResolveConflicts={onResolveConflicts} />
    </QueryClientProvider>
  );
};

describe('DetailDrawer', () => {
  it('shows Sync Now button when status is not conflict', () => {
    renderComponent({ ...baseIntegration, status: 'synced' });
    expect(screen.getByText('↻ Sync Now')).toBeInTheDocument();
    expect(screen.queryByText(/Resolve .* Conflicts/)).not.toBeInTheDocument();
  });

  it('shows Resolve Conflicts button when status is conflict', () => {
    const onResolveConflicts = vi.fn();
    renderComponent(
      { ...baseIntegration, status: 'conflict', conflicts: 5 },
      onResolveConflicts
    );
    
    expect(screen.queryByText('↻ Sync Now')).not.toBeInTheDocument();
    
    const resolveBtn = screen.getByText('Resolve 5 Conflicts');
    expect(resolveBtn).toBeInTheDocument();
    
    fireEvent.click(resolveBtn);
    expect(onResolveConflicts).toHaveBeenCalled();
  });
});
