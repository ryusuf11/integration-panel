import { useState, useCallback } from 'react';
import type { AppView, Integration, DrawerErrorState } from '@/api/types';

export function useAppNavigation() {
  const [view, setView] = useState<AppView>('dashboard');
  const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null);
  const [drawerError, setDrawerError] = useState<DrawerErrorState>(null);

  const navigateToDashboard = useCallback(() => {
    setView('dashboard');
  }, []);

  const navigateToAudit = useCallback(() => {
    setView('audit');
  }, []);

  const navigateToReview = useCallback(() => {
    setView('review');
  }, []);

  const navigateToReadonlyReview = useCallback(() => {
    setView('review-readonly');
  }, []);

  const openDrawer = useCallback((integration: Integration) => {
    setSelectedIntegration(integration);
    setDrawerError(null);
  }, []);

  const closeDrawer = useCallback(() => {
    setSelectedIntegration(null);
    setDrawerError(null);
  }, []);

  return {
    view,
    setView,
    selectedIntegration,
    drawerError,
    setDrawerError,
    openDrawer,
    closeDrawer,
    navigateToDashboard,
    navigateToAudit,
    navigateToReview,
    navigateToReadonlyReview,
  };
}
