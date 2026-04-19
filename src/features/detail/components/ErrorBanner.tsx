import type { DrawerErrorState, Integration } from '@/api/types';

interface ErrorBannerProps {
  integration: Integration;
  drawerError?: DrawerErrorState;
}

export function ErrorBanner({ integration, drawerError }: ErrorBannerProps) {
  if (drawerError) {
    return (
      <div className="bg-error-bg border border-error-border rounded-sm px-4 py-3 text-sm text-error">
        <span className="font-semibold">
          Error{drawerError.code !== 'NET' ? ` ${drawerError.code}` : ''}
        </span>{' '}
        — {drawerError.msg}
      </div>
    );
  }

  if (integration.status === 'error' && integration.errorMsg) {
    return (
      <div className="bg-error-bg border border-error-border rounded-sm px-4 py-3 text-sm text-error">
        {integration.errorMsg}
      </div>
    );
  }

  return null;
}
