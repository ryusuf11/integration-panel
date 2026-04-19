import { useEffect } from 'react';

import { cn } from '@/lib/utils';

interface ToastProps {
  msg: string;
  type: 'success' | 'error';
  onClose: () => void;
}

export function Toast({ msg, type, onClose }: ToastProps) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div
      className={cn(
        'fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999]',
        'text-white rounded-md px-5 py-3',
        'text-[13px] font-sans font-medium shadow-lg',
        'flex gap-[10px] items-center whitespace-nowrap',
        'animate-v2-slideup',
        type === 'error' ? 'bg-error' : 'bg-navy'
      )}
    >
      {type === 'error' ? '⚠' : '✓'} {msg}
      <button
        onClick={onClose}
        className="bg-transparent border-none text-white/60 cursor-pointer ml-1 text-base leading-none"
      >
        ×
      </button>
    </div>
  );
}
