import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { DetailDrawer } from '../DetailDrawer';
import { INTEGRATIONS_V2 } from '@/lib/mockData';
import { describe, it, expect } from 'vitest';
import React from 'react';

const queryClient = new QueryClient({
  defaultOptions: {
    mutations: { retry: false },
  },
});

const wrapper = ({ children }: { children: React.ReactNode }) => 
  React.createElement(QueryClientProvider, { client: queryClient }, children);

describe('SyncTrigger', () => {
  it('disables button and shows syncing text during mutation', async () => {
    render(
      <DetailDrawer integration={INTEGRATIONS_V2[0]} onClose={() => {}} />,
      { wrapper }
    );

    const button = screen.getByRole('button', { name: /Sync Now/i });
    expect(button).toBeInTheDocument();
    
    fireEvent.click(button);
    
    const syncingButton = await screen.findByRole('button', { name: /Syncing.../i });
    expect(syncingButton).toBeDisabled();
    
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Sync Now/i })).not.toBeDisabled();
    });
  });
});
