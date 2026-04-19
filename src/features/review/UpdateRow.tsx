import React from 'react';

export function UpdateRow({ item, readonly, onToggle, source }: any) {
  return (
    <div>
      <input type="checkbox" onChange={() => onToggle?.(item.id, !item.selected)} />
      <span>{item.label}</span>
      <span>{item.currentValue}</span>
      <span>{item.newValue}</span>
    </div>
  );
}
