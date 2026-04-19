interface AuditLogPageProps {
  onBack: () => void;
  onOpenReview: (eventId: string) => void;
}

// Placeholder — will be replaced in Plan 09-03
export function AuditLogPage({ onBack }: AuditLogPageProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <p className="text-body">AuditLog placeholder — coming in Plan 09-03</p>
      <button onClick={onBack} className="px-4 py-2 text-body cursor-pointer border-none bg-transparent">← Back</button>
    </div>
  );
}
