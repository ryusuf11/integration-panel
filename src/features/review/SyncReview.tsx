import type { ReviewItem, ReadonlyEventMeta } from '@/api/types';

interface SyncReviewProps {
  items: ReviewItem[];
  source: string;
  readonly?: boolean;
  readonlyMeta?: ReadonlyEventMeta;
  onApply: (total: number) => void;
  onCancel: () => void;
}

// Placeholder — will be replaced in Plan 09-02
export function SyncReview({ onApply, onCancel }: SyncReviewProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <p className="text-body">SyncReview placeholder — coming in Plan 09-02</p>
      <button onClick={() => onApply(0)} className="px-4 py-2 bg-primary text-white rounded-sm cursor-pointer border-none">Apply</button>
      <button onClick={onCancel} className="px-4 py-2 text-body cursor-pointer border-none bg-transparent">Cancel</button>
    </div>
  );
}
