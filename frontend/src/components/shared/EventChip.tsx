type EventTone = "parameter" | "alert" | "status";

interface EventChipProps {
  event: string;
  tone: EventTone;
}

const toneStyles: Record<EventTone, { bg: string; dot: string; text: string }> = {
  parameter: {
    bg: "bg-secondary-container/50",
    dot: "bg-[#3b82f6]",
    text: "text-on-secondary-container",
  },
  alert: {
    bg: "bg-error-container/50",
    dot: "bg-error",
    text: "text-on-error-container",
  },
  status: {
    bg: "bg-tertiary-fixed/30",
    dot: "bg-tertiary-fixed-dim",
    text: "text-on-tertiary-container",
  },
};

export default function EventChip({ event, tone }: EventChipProps) {
  const s = toneStyles[tone];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 font-mono text-label-mono ${s.bg} ${s.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {event}
    </span>
  );
}
