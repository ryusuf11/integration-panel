import { AlertTriangle } from 'lucide-react';

import { Button } from './button';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  onBack?: () => void;
  fullPage?: boolean;
}

export function ErrorState({
  title = 'Something went wrong',
  message = 'We encountered an error while fetching the data. Please try again later.',
  onRetry,
  onBack,
  fullPage = true,
}: ErrorStateProps) {
  const content = (
    <div className="flex flex-col items-center justify-center text-center max-w-md mx-auto px-6">
      <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
        <AlertTriangle className="w-6 h-6 text-destructive" />
      </div>
      <h2 className="text-xl font-bold text-navy mb-2">{title}</h2>
      <p className="text-sm text-body mb-8 leading-relaxed">
        {message}
      </p>
      <div className="flex items-center gap-3">
        {onBack && (
          <Button variant="outline" onClick={onBack}>
            Go Back
          </Button>
        )}
        {onRetry && (
          <Button onClick={onRetry}>
            Try Again
          </Button>
        )}
      </div>
    </div>
  );

  if (fullPage) {
    return <div className="h-screen w-full flex items-center justify-center bg-background">{content}</div>;
  }

  return content;
}
