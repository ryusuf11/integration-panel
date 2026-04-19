export function SkeletonLoader() {
  return (
    <div className="flex flex-col gap-5 animate-v2-pulse">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-[10px] bg-border" />
        <div className="flex flex-col gap-2">
          <div className="w-32 h-5 bg-border rounded-sm" />
          <div className="w-20 h-3 bg-border/60 rounded-sm" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-1.5">
            <div className="w-14 h-3 bg-border/60 rounded-sm" />
            <div className="w-24 h-4 bg-border rounded-sm" />
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-12 bg-border/40 rounded-sm" />
        ))}
      </div>
    </div>
  );
}
