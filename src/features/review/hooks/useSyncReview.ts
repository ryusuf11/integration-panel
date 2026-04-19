import { useCallback, useMemo, useState } from 'react';

import type { ReviewItem } from '@/api/types';

interface UseSyncReviewProps {
  initialItems: ReviewItem[];
  readonly?: boolean;
}

export function useSyncReview({ initialItems, readonly }: UseSyncReviewProps) {
  const [items, setItems] = useState<ReviewItem[]>(() => {
    const seen = new Set<string>();
    return initialItems.map(i => {
      const fieldKey = `${i.entity}-${i.recordName}-${i.label}`;
      const isFirst = !seen.has(fieldKey);
      if (isFirst) seen.add(fieldKey);
      
      const isSelected = i.selected ?? (i.type === 'update' ? isFirst : i.type !== 'delete');
      return { ...i, selected: isSelected };
    });
  });

  const toggleSelected = useCallback((id: string) => {
    setItems(prev => {
      const target = prev.find(item => item.id === id);
      if (!target) return prev;

      const turningOn = !target.selected;

      return prev.map(item => {
        if (item.id === id) {
          return { ...item, selected: turningOn };
        }
        
        // If selecting a version, deselect all other versions of the same field for this specific record
        if (
          turningOn &&
          item.entity === target.entity &&
          item.recordName === target.recordName &&
          item.label === target.label
        ) {
          return { ...item, selected: false };
        }
        
        return item;
      });
    });
  }, []);

  const resolveConflict = useCallback((id: string, resolution: 'keep' | 'accept') => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, resolution } : i));
  }, []);

  // Compute counts
  const conflicts = items.filter(i => i.type === 'conflict');
  const unresolvedCount = conflicts.filter(i => i.resolution === null).length;
  
  const applicableItems = items.filter(i => i.type !== 'conflict' && i.selected);
  const totalToApply = readonly ? 0 : (conflicts.filter(i => i.resolution !== null).length + applicableItems.length);

  const canApply = !readonly && unresolvedCount === 0;

  // Group items by entity, then by field label to identify repeated field updates
  const groupedItems = useMemo(() => {
    // Record<GroupKey, Record<FieldLabel, ReviewItem[]>>
    const groups: Record<string, Record<string, ReviewItem[]>> = {};
    items.forEach(item => {
      // Create a unique group key per entity and recordName combo for clarity
      const groupKey = `${item.entity} — ${item.recordName}`;
      if (!groups[groupKey]) groups[groupKey] = {};
      
      const fieldKey = item.label;
      if (!groups[groupKey][fieldKey]) groups[groupKey][fieldKey] = [];
      
      groups[groupKey][fieldKey].push(item);
    });
    return groups;
  }, [items]);

  return {
    items,
    groupedItems,
    unresolvedCount,
    totalToApply,
    canApply,
    toggleSelected,
    resolveConflict,
  };
}
