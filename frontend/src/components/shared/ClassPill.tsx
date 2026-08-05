import type { ClassKey } from "@/types";
import { classConfig } from "@/lib/classes";

interface ClassPillProps {
  classKey: ClassKey;
}

export default function ClassPill({ classKey }: ClassPillProps) {
  const cfg = classConfig[classKey];
  return (
    <span className="inline-flex items-center rounded-full border border-outline-variant bg-surface-container px-2 py-0.5 font-mono text-label-mono text-on-surface-variant">
      {cfg.label}
    </span>
  );
}
