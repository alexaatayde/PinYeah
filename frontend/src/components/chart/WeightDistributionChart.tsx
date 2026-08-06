export default function WeightDistributionChart() {
  const bars = [
    { height: 20, color: "bg-[#f59e0b]/20" },
    { height: 45, color: "bg-[#10b981]/40" },
    { height: 85, color: "bg-[#10b981]/80" },
    { height: 95, color: "bg-[#10b981]" },
    { height: 70, color: "bg-[#10b981]/80" },
    { height: 30, color: "bg-[#10b981]/40" },
    { height: 15, color: "bg-[#f59e0b]/20" },
  ];

  return (
    <div
      className="relative flex min-h-[250px] flex-1 items-center justify-center overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-sm"
      role="img"
      aria-label="Weight distribution of 6,820 processed units, median 224.5g"
    >
      {/* Bar chart — decorative, aria-hidden */}
      <div
        className="absolute bottom-0 left-0 flex h-full w-full items-end gap-1 px-4 opacity-80"
        aria-hidden="true"
      >
        {bars.map((bar, i) => (
          <div
            key={i}
            className={`w-full rounded-t ${bar.color}`}
            style={{ height: `${bar.height}%` }}
          />
        ))}
      </div>

      {/* Median stat overlay */}
      <div className="z-10 rounded border border-outline-variant bg-surface/90 p-3 text-center shadow-sm backdrop-blur">
        <p className="font-mono text-label-mono text-on-surface-variant">
          MEDIAN WEIGHT
        </p>
        <p className="font-sans text-headline-md font-semibold text-on-surface">
          224.5g
        </p>
      </div>
    </div>
  );
}
