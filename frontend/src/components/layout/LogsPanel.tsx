import { Pause } from "lucide-react";
import { useState } from "react";
import type { WeighLog } from "@/types";
import { classConfig } from "@/lib/classes";
import type { ClassKey } from "@/types";

interface LogsPanelProps {
  logs: (WeighLog & { index?: number })[];
  open: boolean;
  onClose: () => void;
}

export default function LogsPanel({ logs, open, onClose }: LogsPanelProps) {
  const [paused, setPaused] = useState(false);

  return (
    <>
      {/* Mobile backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/30 xl:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed right-0 top-0 z-50 flex h-full w-logs flex-col border-l border-outline-variant bg-surface-container pt-16 shadow-[-4px_0_15px_rgba(0,0,0,0.03)]
          transition-transform duration-300
          translate-x-full xl:translate-x-0
          ${open ? "translate-x-0" : ""}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-outline-variant bg-surface-container-highest px-4 py-4">
          <div>
            <h2 className="font-mono text-label-mono font-bold tracking-widest text-on-surface-variant uppercase">
              LOGS
            </h2>
            <p className="mt-0.5 font-mono text-label-mono text-on-surface-variant/70">
              Live system activity
            </p>
          </div>
          <button
            onClick={() => setPaused(!paused)}
            className="flex items-center gap-1 rounded border border-outline-variant px-2 py-1 font-mono text-label-mono text-on-surface-variant transition-colors hover:bg-surface-variant"
          >
            <Pause size={14} />
            {paused ? "Paused" : "Pause"}
          </button>
        </div>

        {/* Scrollable feed */}
        <div className="flex-1 space-y-2 overflow-y-auto p-3 hide-scrollbar">
          {logs.map((log, i) => {
            const isSystemLog = log.classKey === "system";
            const cfg = isSystemLog ? null : classConfig[log.classKey as ClassKey];
            const opacity = i < 3 ? "" : i === 3 ? "opacity-70" : i === 4 ? "opacity-50" : "opacity-30";

            return (
              <div
                key={log.id}
                className={`relative flex overflow-hidden rounded border border-outline-variant bg-surface-container-lowest transition-colors hover:bg-surface-container-highest cursor-default ${opacity}`}
              >
                <div
                  className="w-1 shrink-0"
                  style={{ backgroundColor: cfg?.hex ?? "#76777d" }}
                />
                <div className="flex flex-1 items-start justify-between p-3 pl-3">
                  <div>
                    <p className="font-mono text-label-mono font-semibold leading-tight text-on-surface">
                      {isSystemLog ? "System Check" : `${log.grams} grams`}
                    </p>
                    <p className="mt-1 font-mono text-label-mono text-on-surface-variant">
                      {cfg?.label ?? (log.company ?? "System")}
                    </p>
                  </div>
                  <span className="font-mono text-label-mono text-on-surface-variant/60">
                    {log.time}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </aside>
    </>
  );
}
