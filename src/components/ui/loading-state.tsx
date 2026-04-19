import { MiniSpinner } from './mini-spinner';

interface LoadingStateProps {
  message?: string;
  fullPage?: boolean;
}

export function LoadingState({ message = 'Loading...', fullPage = true }: LoadingStateProps) {
  const content = (
    <div className="flex flex-col gap-4 items-center justify-center">
      <MiniSpinner size={32} />
      {message && (
        <p className="text-sm font-medium text-muted animate-pulse">
          {message}
        </p>
      )}
    </div>
  );

  if (fullPage) {
    return <div className="h-screen w-full flex items-center justify-center bg-background">{content}</div>;
  }

  return content;
}
