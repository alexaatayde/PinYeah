interface StatTileProps {
  label: string;
  value: string;
  unit?: string;
}

export default function StatTile({ label, value, unit }: StatTileProps) {
  return (
    <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-4">
      <p className="mb-1 font-mono text-label-mono text-on-surface-variant">
        {label}
      </p>
      <p className="font-sans text-headline-md font-semibold text-on-surface">
        {value}
        {unit && (
          <span className="ml-1 font-sans text-body-base text-on-surface-variant">
            {unit}
          </span>
        )}
      </p>
    </div>
  );
}
