interface StatusPillProps {
  label: string;
}

export default function StatusPill({ label }: StatusPillProps) {
  return (
    <span className="inline-flex rounded bg-surface-container px-2 py-1 font-mono text-label-mono text-on-surface-variant">
      {label}
    </span>
  );
}
