import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { Integration } from '@/api/types';

import App from './App';
import { INTEGRATIONS_V2 } from './lib/mockData';

const queryClient = new QueryClient();

// We need to mock useIntegrations since IntegrationsList uses it
const MOCK_FOR_APP: Integration[] = [
  { id: 'test-conflict', name: 'Test Sync', category: 'CRM', status: 'conflict', conflicts: 3, lastSync: '10m ago', version: 'v1', records: 100 },
  ...INTEGRATIONS_V2.filter(i => i.id !== 'hubspot')
];

vi.mock('@/hooks/useIntegrations', () => ({
  useIntegrations: () => ({
    data: MOCK_FOR_APP,
    isLoading: false,
    refetch: vi.fn(),
  }),
}));

vi.mock('@/hooks/useSyncMutation', () => ({
  useSyncMutation: () => ({
    mutate: vi.fn(),
    isPending: false,
  }),
}));

describe('App Resolution Lifecycle', () => {
  it('navigates through the conflict resolution flow', async () => {
    // Set a known conflict item
    render(
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    );

    // Initial view should have Test Sync (which has conflicts)
    const testSyncCard = await screen.findByText('Test Sync');
    expect(testSyncCard).toBeInTheDocument();
    
    // Click Test Sync to open DetailDrawer
    fireEvent.click(testSyncCard);
    
    // In DetailDrawer, we should see "Resolve 3 Conflicts" button for Test Sync
    // wait for drawer
    const resolveBtn = await screen.findByText('Resolve 3 Conflicts');
    expect(resolveBtn).toBeInTheDocument();
    
    // Click Resolve
    fireEvent.click(resolveBtn);
    
    // Drawer should close, switch to ReviewView
    const reviewHeader = await screen.findByText('Review Conflicts: Test Sync');
    expect(reviewHeader).toBeInTheDocument();
    
    // The view should be populated with CONFLICTS_V2 (e.g. Email Address)
    expect(screen.getByText('Email Address')).toBeInTheDocument();
    
    const applyBtn = screen.getByText(/Apply .* changes/);
    expect(applyBtn).toBeInTheDocument();
    
    // Apply changes
    fireEvent.click(applyBtn);
    
    // Should go back to dashboard and show toast
    await waitFor(() => {
      expect(screen.getByText('Conflicts resolved successfully')).toBeInTheDocument();
    });
    
    // Wait to see the Integrations List again (Test Sync card)
    expect(screen.getAllByText('Test Sync').length).toBeGreaterThan(0);
  });
});
