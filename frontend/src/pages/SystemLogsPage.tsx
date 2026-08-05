import { Pause } from "lucide-react";
import { Button } from "@/components/ui/button";
import { systemLogs } from "@/data/mockData";
import { classConfig } from "@/lib/classes";
import { usePageContext } from "@/lib/pageContext";
import { useState } from "react";

export default function SystemLogsPage() {
  const { setTitle } = usePageContext();

  useState(() => {
    setTitle("System Logs");
  });

  return (
    <div className="flex h-[calc(100vh-64px-3rem)] flex-col">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="font-sans text-headline-md font-semibold text-on-surface">
            Full System Activity
          </h3>
          <p className="mt-1 text-on-surface-variant">
            Real-time telemetry and classification events.
          </p>
        </div>
        <Button
          variant="outline"
          className="flex items-center gap-2 font-mono text-label-mono"
        >
          <Pause size={14} />
          Pause Logs
        </Button>
      </div>

      {/* Dense feed */}
      <div className="flex-1 overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest">
        <div className="h-full overflow-y-auto">
          {/* Sticky header */}
          <div className="sticky top-0 z-10 flex items-center border-b border-outline-variant bg-surface-container px-4 py-2 font-mono text-label-mono text-on-surface-variant">
            <div className="w-32">TIMESTAMP</div>
            <div className="w-24">SOURCE</div>
            <div className="w-24">CLASS</div>
            <div className="flex-1">PAYLOAD</div>
            <div className="w-24 text-right">STATUS</div>
          </div>

          {/* Log rows */}
          <div className="flex flex-col">
            {systemLogs.map((log, i) => {
              const cfg = classConfig[log.classKey];
              const isAlternate = i % 2 === 1;

              return (
                <div
                  key={i}
                  className={`flex items-center border-b border-outline-variant/50 px-4 py-3 transition-colors hover:bg-surface-container-low ${
                    isAlternate ? "bg-surface-container-low/30" : ""
                  } border-l-4`}
                  style={{ borderLeftColor: cfg.hex }}
                >
                  <div className="w-32 font-mono text-label-mono text-on-surface-variant">
                    {log.timestamp}
                  </div>
                  <div className="w-24 font-mono text-label-mono text-on-surface">
                    {log.source}
                  </div>
                  <div className={`w-24 font-mono text-label-mono font-bold ${cfg.textClass}`}>
                    CLASS {log.classKey}
                  </div>
                  <div className="flex-1 font-mono text-label-mono text-on-surface">
                    {log.payload}
                  </div>
                  <div
                    className={`w-24 text-right font-mono text-label-mono ${
                      log.status === "WARN"
                        ? "font-bold text-error"
                        : "text-on-surface-variant"
                    }`}
                  >
                    {log.status}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
