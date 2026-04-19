import React from 'react';

import type { ReviewItem } from '@/api/types';

interface ConflictRowProps {
  item: ReviewItem;
  onResolve?: (id: string, resolution: 'keep' | 'accept') => void;
  source: string;
}

export function ConflictRow({ item, onResolve, source }: ConflictRowProps) {
  return (
    <div>
      <span>{item.label}</span>
      <div onClick={() => onResolve?.(item.id, 'keep')}>
        <span>Your current value</span>
        <span>{item.currentValue}</span>
      </div>
      <div onClick={() => onResolve?.(item.id, 'accept')}>
        <span>From {source}</span>
        <span>{item.newValue}</span>
      </div>
    </div>
  );
}
