interface StatusPillProps {
  label: string;
}

export default function StatusPill({ label }: StatusPillProps) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface-container px-2 py-1 font-mono text-label-mono text-on-surface-variant">
      {label}
    </span>
  );
}
