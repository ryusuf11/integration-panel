import React from 'react';

import type { ReviewItem } from '@/api/types';

interface UpdateRowProps {
  item: ReviewItem;
  onToggle?: (id: string, selected: boolean) => void;
}

export function UpdateRow({ item, onToggle }: UpdateRowProps) {
  return (
    <div>
      <input type="checkbox" onChange={() => onToggle?.(item.id, !item.selected)} />
      <span>{item.label}</span>
      <span>{item.currentValue}</span>
      <span>{item.newValue}</span>
    </div>
  );
}
