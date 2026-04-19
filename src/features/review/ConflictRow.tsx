import React from 'react';

export function ConflictRow({ item, readonly, onResolve, source }: any) {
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
