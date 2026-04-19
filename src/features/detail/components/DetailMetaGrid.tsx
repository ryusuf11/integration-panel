interface DetailMetaGridProps {
  meta: [string, string][];
}

export function DetailMetaGrid({ meta }: DetailMetaGridProps) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
      {meta.map(([label, value]) => (
        <div key={label} className="flex flex-col gap-1">
          <dt className="text-[11px] font-semibold text-muted uppercase tracking-[0.05em]">
            {label}
          </dt>
          <dd className="text-[13px] text-navy font-medium m-0">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
