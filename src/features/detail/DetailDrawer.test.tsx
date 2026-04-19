import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { Integration } from '@/api/types';

import { DetailDrawer } from './DetailDrawer';

const queryClient = new QueryClient();

const baseIntegration: Integration = {
  id: 'hubspot',
  name: 'HubSpot',
  category: 'CRM',
  status: 'synced',
  version: '2.1.0',
  records: 12000,
  conflicts: 0,
  lastSync: '10m ago',
};

const renderComponent = (integration: Integration) => {
  return render(
    <QueryClientProvider client={queryClient}>
      <DetailDrawer 
        integration={integration} 
        onClose={vi.fn()} 
        onSetDrawerError={vi.fn()}
      />
    </QueryClientProvider>
  );
};

describe('DetailDrawer', () => {
  it('always shows Sync Now button', () => {
    renderComponent({ ...baseIntegration, status: 'synced' });
    expect(screen.getByRole('button', { name: /Sync Now/i })).toBeInTheDocument();
  });

  it('shows Sync Now even when status is conflict', () => {
    renderComponent({ ...baseIntegration, status: 'conflict', conflicts: 5 });
    expect(screen.getByRole('button', { name: /Sync Now/i })).toBeInTheDocument();
  });

  it('shows attention banner for HubSpot', () => {
    // Note: The logic in DetailDrawer uses integration.id === 'ind-hubspot' or just 'hubspot'?
    // I implemented it as integration.id === 'ind-hubspot' in my previous edit.
    // Wait, let me check DetailDrawer.tsx again.
    renderComponent({ ...baseIntegration, id: 'ind-hubspot' });
    expect(screen.getByText(/Attention Required/i)).toBeInTheDocument();
  });

  it('does not show attention banner for others', () => {
    renderComponent({ ...baseIntegration, id: 'salesforce', name: 'Salesforce' });
    expect(screen.queryByText(/Attention Required/i)).not.toBeInTheDocument();
  });

  it('renders history items with View link if reviewable', () => {
    // hubspot (id: 'hubspot') has reviewable history in READONLY_EVENTS in mockData
    renderComponent({ ...baseIntegration, id: 'hubspot' });
    const viewButtons = screen.getAllByText(/View →/i);
    expect(viewButtons.length).toBeGreaterThan(0);
  });
});
