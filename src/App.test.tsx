import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from './App';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { INTEGRATIONS_V2 } from './lib/mockData';

const queryClient = new QueryClient();

// We need to mock useIntegrations since IntegrationsList uses it
vi.mock('@/hooks/useIntegrations', () => ({
  useIntegrations: () => ({
    data: INTEGRATIONS_V2,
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

    // Initial view should have HubSpot (which has conflicts)
    const hubSpotCard = await screen.findByText('HubSpot');
    expect(hubSpotCard).toBeInTheDocument();
    
    // Click HubSpot to open DetailDrawer
    fireEvent.click(hubSpotCard);
    
    // In DetailDrawer, we should see "Resolve 3 Conflicts" button for HubSpot
    // wait for drawer
    const resolveBtn = await screen.findByText('Resolve 3 Conflicts');
    expect(resolveBtn).toBeInTheDocument();
    
    // Click Resolve
    fireEvent.click(resolveBtn);
    
    // Drawer should close, switch to ReviewView
    const reviewHeader = await screen.findByText('Review Conflicts: HubSpot');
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
    
    // Wait to see the Integrations List again (HubSpot card)
    expect(screen.getAllByText('HubSpot').length).toBeGreaterThan(0);
  });
});
