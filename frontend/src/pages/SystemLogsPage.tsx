import { useEffect, useMemo } from "react";
import { Pause, Play, Search, X, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { classConfig } from "@/lib/classes";
import { usePageContext } from "@/lib/pageContext";
import { useLogStream } from "@/lib/logStore";
import { Input } from "@/components/ui/input";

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

export default function SystemLogsPage() {
  const { setTitle, setLogs, setShowLogsPanel } = usePageContext();
  const {
    fullLogs,
    dashboardLogs,
    paused,
    search,
    clearLogs,
    togglePaused,
    setSearch,
  } = useLogStream();

  useEffect(() => {
    setTitle("System Logs");
    setShowLogsPanel(false);
    return () => setShowLogsPanel(true);
  }, [setTitle, setShowLogsPanel]);

  // Push dashboard logs (latest 20) to the right panel — same stream as Dashboard
  useEffect(() => {
    setLogs(
      dashboardLogs.map((l, i) => ({
        id: i + 1,
        grams: 0,
        classKey: l.classKey,
        time: l.timestamp,
        source: l.source,
        status: l.status,
        payload: l.payload,
      }))
    );
  }, [dashboardLogs, setLogs]);

  const filteredLogs = useMemo(
    () =>
      search
        ? fullLogs.filter(
            (l) =>
              l.source.toLowerCase().includes(search.toLowerCase()) ||
              l.payload.toLowerCase().includes(search.toLowerCase()) ||
              l.status.toLowerCase().includes(search.toLowerCase()) ||
              l.classKey.toLowerCase().includes(search.toLowerCase())
          )
        : fullLogs,
    [fullLogs, search]
  );

  // Status breakdown
  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = { OK: 0, REVIEW: 0, WARN: 0 };
    fullLogs.forEach((l) => {
      counts[l.status] = (counts[l.status] || 0) + 1;
    });
    return counts;
  }, [fullLogs]);

  return (
    <div className="flex h-[calc(100vh-64px-3rem)] flex-col">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="font-sans text-headline-md font-semibold text-on-surface">
            System Logs
          </h3>
          <p className="mt-1 text-on-surface-variant">
            Device health · sensor telemetry · infrastructure events — not per-item processing.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
            />
            <Input
              type="text"
              placeholder="Search logs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-48 border-outline-variant pl-9"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Pause/Resume */}
          <Button
            variant="outline"
            className="flex items-center gap-2 font-mono text-label-mono"
            onClick={togglePaused}
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
            {paused ? "Resume" : "Pause Logs"}
          </Button>

          {/* Clear */}
          <Button
            variant="outline"
            className="flex items-center gap-2 font-mono text-label-mono text-error hover:bg-error/10 hover:border-error"
            onClick={clearLogs}
          >
            <Trash2 size={14} />
            Clear
          </Button>
        </div>
      </div>

      {/* Status bar */}
      <div className="mb-4 flex gap-4 rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-2 font-mono text-label-mono">
        <span className="text-on-surface-variant">
          Total: <span className="text-on-surface font-bold">{fullLogs.length}</span>
        </span>
        <span className="text-on-surface-variant">
          OK: <span className="text-class-a font-bold">{statusCounts.OK}</span>
        </span>
        <span className="text-on-surface-variant">
          REVIEW: <span className="text-class-b font-bold">{statusCounts.REVIEW}</span>
        </span>
        <span className="text-on-surface-variant">
          WARN: <span className="text-error font-bold">{statusCounts.WARN}</span>
        </span>
        {paused && (
          <span className="ml-auto inline-flex items-center rounded bg-class-b/10 px-2 py-0.5 text-class-b">
            PAUSED
          </span>
        )}
        {search && (
          <span className="ml-auto inline-flex items-center gap-1 rounded bg-surface-container-high px-2 py-0.5 text-on-surface-variant">
            Filter: {search}
            <button onClick={() => setSearch("")}>
              <X size={12} />
            </button>
          </span>
        )}
      </div>

      {/* Dense feed */}
      <div className="flex-1 overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest">
        <div className="h-full overflow-y-auto">
          {/* Sticky header */}
          <div className="sticky top-0 z-10 flex items-center border-b border-outline-variant bg-surface-container px-4 py-2 font-mono text-label-mono text-on-surface-variant">
            <div className="w-36">TIMESTAMP</div>
            <div className="w-24">SOURCE</div>
            <div className="w-20">CLASS</div>
            <div className="flex-1">PAYLOAD</div>
            <div className="w-20 text-right">STATUS</div>
          </div>

          {/* Log rows */}
          <div className="flex flex-col">
            {filteredLogs.map((log, i) => {
              const cfg = classConfig[log.classKey] ?? { hex: "#6b7280", textClass: "text-on-surface-variant", label: log.classKey || "N/A" };
              const isAlternate = i % 2 === 1;

              return (
                <div
                  key={`${log.timestamp}-${i}`}
                  className={`flex items-center border-b border-outline-variant/50 px-4 py-3 transition-colors hover:bg-surface-container-low ${
                    isAlternate ? "bg-surface-container-low/30" : ""
                  } border-l-4`}
                  style={{ borderLeftColor: cfg.hex }}
                >
                  <div className="w-36 font-mono text-label-mono text-on-surface-variant">
                    {formatTimestamp(log.timestamp)}
                  </div>
                  <div className="w-24 font-mono text-label-mono text-on-surface">
                    {log.source}
                  </div>
                  <div
                    className={`w-20 font-mono text-label-mono font-bold ${cfg.textClass}`}
                  >
                    CLASS {log.classKey}
                  </div>
                  <div className="flex-1 font-mono text-label-mono text-on-surface">
                    {log.payload}
                  </div>
                  <div
                    className={`w-20 text-right font-mono text-label-mono ${
                      log.status === "WARN"
                        ? "font-bold text-error"
                        : log.status === "REVIEW"
                          ? "text-class-b"
                          : "text-on-surface-variant"
                    }`}
                  >
                    {log.status}
                  </div>
                </div>
              );
            })}
            {filteredLogs.length === 0 && (
              <div className="py-12 text-center font-mono text-label-mono text-on-surface-variant">
                {fullLogs.length === 0
                  ? "No logs recorded. Clear the search filter or wait for incoming data."
                  : "No logs match your search."}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
