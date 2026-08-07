import { Pause, Play, Search, X, Trash2 } from "lucide-react";
import type { WeighLog } from "@/types";
import { classConfig } from "@/lib/classes";
import { useLogStream } from "@/lib/logStore";
import type { ClassKey } from "@/types";

const formatTimestamp = (ts: string) => {
  if (!ts) return "";
  try {
    const d = new Date(ts);
    if (isNaN(d.getTime())) return ts;
    const pad = (n: number) => n.toString().padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  } catch {
    return ts;
  }
};
interface LogsPanelProps {
  logs: (WeighLog & { index?: number })[];
  open: boolean;
  onClose: () => void;
}

const statusBorder: Record<string, string> = {
  OK: "bg-class-a",
  REVIEW: "bg-class-b",
  WARN: "bg-error",
};

export default function LogsPanel({ logs, open, onClose }: LogsPanelProps) {
  const { paused, search, togglePaused, setSearch, clearLogs } = useLogStream();

  // Shared filter — both the panel and SystemLogsPage use the same search text
  const filteredLogs = search
    ? logs.filter(
        (l) =>
          (l.source ?? "").toLowerCase().includes(search.toLowerCase()) ||
          (l.payload ?? "").toLowerCase().includes(search.toLowerCase()) ||
          (l.status ?? "").toLowerCase().includes(search.toLowerCase()) ||
          (String(l.classKey)).toLowerCase().includes(search.toLowerCase())
      )
    : logs;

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
          fixed right-0 top-14 z-40 flex h-[calc(100vh-3.5rem)] w-logs flex-col border-l border-outline-variant bg-surface-container shadow-[-4px_0_15px_rgba(0,0,0,0.03)]
          transition-transform duration-300
          translate-x-full xl:translate-x-0
          ${open ? "translate-x-0" : ""}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-outline-variant bg-surface-container-highest px-5 py-4">
          <div>
            <h2 className="font-mono text-label-mono font-bold tracking-widest text-on-surface-variant uppercase">
              LOGS
            </h2>
            <p className="mt-0.5 font-mono text-[10px] text-on-surface-variant/70">
              {paused ? "Stream paused" : "Live system activity"}
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-2 border-b border-outline-variant bg-surface-container-lowest px-3 py-2">
          {/* Search */}
          <div className="relative">
            <Search
              size={13}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant"
            />
            <input
              type="text"
              placeholder="Filter logs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded border border-outline-variant bg-surface-container-lowest py-1.5 pl-8 pr-7 font-mono text-[11px] text-on-surface placeholder:text-on-surface-variant/50 focus:border-outline focus:outline-none"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface"
              >
                <X size={12} />
              </button>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={togglePaused}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded border px-2 py-1.5 font-mono text-[10px] font-semibold transition-colors ${
                paused
                  ? "border-class-a/30 bg-class-a/5 text-class-a hover:bg-class-a/10"
                  : "border-class-b/30 bg-class-b/5 text-class-b hover:bg-class-b/10"
              }`}
            >
              {paused ? <Play size={12} /> : <Pause size={12} />}
              {paused ? "Resume" : "Pause"}
            </button>
            <button
              onClick={clearLogs}
              className="flex items-center justify-center gap-1.5 rounded border border-outline-variant px-2 py-1.5 font-mono text-[10px] font-semibold text-on-surface-variant transition-colors hover:border-error/40 hover:bg-error/5 hover:text-error"
            >
              <Trash2 size={12} />
              Clear
            </button>
          </div>
        </div>

        {/* Scrollable feed */}
        <div className="flex-1 space-y-2 overflow-y-auto p-3 hide-scrollbar">
          {filteredLogs.map((log, i) => {
            const isSystemLog = log.classKey === "system";
            const cfg = isSystemLog ? null : classConfig[log.classKey as ClassKey];
            const hasTelemetry = !!log.source;
            // Fade older entries
            const opacity = i < 3 ? "" : i === 3 ? "opacity-70" : i === 4 ? "opacity-50" : "opacity-30";

            return (
              <div
                key={log.id}
                className={`relative flex overflow-hidden rounded border border-outline-variant bg-surface-container-lowest transition-colors hover:bg-surface-container-highest cursor-default ${opacity}`}
              >
                {/* Left color bar — green for OK, amber for REVIEW, red for WARN, class color otherwise */}
                <div
                  className={`w-1 shrink-0 ${log.status ? statusBorder[log.status] ?? "" : ""}`}
                  style={!log.status ? { backgroundColor: cfg?.hex ?? "#76777d" } : undefined}
                />
                <div className="flex flex-1 items-start justify-between p-2.5 pl-3">
                  <div>
                    <p className="font-mono text-[13px] font-semibold leading-tight text-on-surface">
                      {hasTelemetry
                        ? log.source
                        : isSystemLog
                          ? "System Check"
                          : `${log.grams} grams`}
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-on-surface-variant">
                      {hasTelemetry
                        ? cfg?.label ?? `Class ${log.classKey}`
                        : cfg?.label ?? (log.company ?? "System")}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-[10px] text-on-surface-variant/60 block">
                      {formatTimestamp(log.time).slice(-8)}
                    </span>
                    {log.status && (
                      <span
                        className={`mt-0.5 inline-block font-mono text-[9px] font-bold ${
                          log.status === "WARN"
                            ? "text-error"
                            : log.status === "REVIEW"
                              ? "text-class-b"
                              : "text-class-a"
                        }`}
                      >
                        {log.status}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          {filteredLogs.length === 0 && (
            <p className="py-8 text-center font-mono text-[10px] text-on-surface-variant/50">
              {logs.length === 0 ? "No logs yet." : "No matching entries."}
            </p>
          )}
        </div>
      </aside>
    </>
  );
}
