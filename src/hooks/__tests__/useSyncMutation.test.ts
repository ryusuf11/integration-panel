import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useSyncMutation } from '../useSyncMutation';
import { describe, it, expect } from 'vitest';
import React from 'react';

const queryClient = new QueryClient({
  defaultOptions: {
    mutations: { retry: false },
  },
});

const wrapper = ({ children }: { children: React.ReactNode }) => 
  React.createElement(QueryClientProvider, { client: queryClient }, children);

describe('useSyncMutation', () => {
  it('handles success state correctly', async () => {
    const { result } = renderHook(() => useSyncMutation('hubspot'), { wrapper });
    
    result.current.mutate({ mode: 'success' });
    
    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });
    
    expect(result.current.data).toEqual({ status: 'success', message: 'Sync complete' });
  });

  it('handles error state correctly', async () => {
    const { result } = renderHook(() => useSyncMutation('hubspot'), { wrapper });
    
    result.current.mutate({ mode: 'error' });
    
    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });
    
    expect(result.current.error?.message).toBe('Sync failed');
  });
});
