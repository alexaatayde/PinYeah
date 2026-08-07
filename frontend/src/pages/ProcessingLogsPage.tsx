import { useEffect, useState, useMemo } from "react";
import { Search, Filter, Download, X, RotateCcw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import StatTile from "@/components/shared/StatTile";
import { api } from "@/lib/api";
import { classConfig } from "@/lib/classes";
import { usePageContext } from "@/lib/pageContext";
import { useWebSocket } from "@/lib/useWebSocket";
import type { AuditLogEntry, ClassKey, ConveyorStation } from "@/types";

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

export default function ProcessingLogsPage() {
  const { setTitle, setLogs } = usePageContext();
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState<ClassKey | null>(null);
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [showClassFilter, setShowClassFilter] = useState(false);
  const [showStatusFilter, setShowStatusFilter] = useState(false);
  const [logs, setLogsLocal] = useState<AuditLogEntry[]>([]);
  const [stations, setStations] = useState<ConveyorStation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTitle("Processing Logs");
  }, [setTitle]);

  useEffect(() => {
    Promise.all([
      api<AuditLogEntry[]>("/processing-logs?limit=100"),
      api<ConveyorStation[]>("/conveyor-stations"),
    ])
      .then(([l, s]) => {
        setLogsLocal(l);
        setStations(s);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Push logs to right panel
  useEffect(() => {
    setLogs(
      logs.slice(0, 10).map((l, i) => ({
        id: i + 1,
        grams: l.measuredWeight,
        classKey: l.classKey,
        time: formatTimestamp(l.timestamp || "").slice(-8),
        company: l.classIndexId || "",
      }))
    );
  }, [logs, setLogs]);

  const silentRefresh = () => {
    api<AuditLogEntry[]>("/processing-logs?limit=100")
      .then((l) => setLogsLocal(l))
      .catch(() => {});
  };

  const refresh = () => {
    setLoading(true);
    api<AuditLogEntry[]>("/processing-logs?limit=100")
      .then((l) => { setLogsLocal(l); setLoading(false); })
      .catch(() => setLoading(false));
  };

  // Auto-refresh when backend broadcasts a new processing log via WebSocket
  const wsConnected = useWebSocket("processing-log", silentRefresh);
  // Filtering
  const filteredLogs = useMemo(() => {
    let result = logs;
    if (search) {
      const s = search.toLowerCase();
      result = result.filter(
        (l) =>
          l.classIndexId.toLowerCase().includes(s) ||
          l.assignedCrate.toLowerCase().includes(s) ||
          l.conveyorStation.toLowerCase().includes(s)
      );
    }
    if (classFilter) result = result.filter((l) => l.classKey === classFilter);
    if (statusFilter) result = result.filter((l) => l.processingStatus === statusFilter);
    return result;
  }, [logs, search, classFilter, statusFilter]);

  // Stats
  const stats = useMemo(() => {
    const total = logs.length;
    const successful = logs.filter((l) => l.processingStatus === "Successful").length;
    const rejected = logs.filter((l) => l.processingStatus === "Rejected").length;
    const errors = logs.filter((l) => l.processingStatus === "Error").length;
    const byClass = {
      A: logs.filter((l) => l.classKey === "A").length,
      B: logs.filter((l) => l.classKey === "B").length,
      C: logs.filter((l) => l.classKey === "C").length,
    };
    return { total, successful, rejected, errors, byClass };
  }, [logs]);

  const handleDownload = () => {
    const csv = [
      [
        "Class Index ID", "Class", "Measured Weight", "Weight Range",
        "Assigned Crate", "Timestamp", "Conveyor Station",
        "Sensor Status", "Processing Status",
      ].join(","),
      ...filteredLogs.map((l) =>
        [
          l.classIndexId, l.classKey, `${l.measuredWeight} g`, l.weightRange,
          l.assignedCrate, formatTimestamp(l.timestamp), l.conveyorStation,
          l.sensorStatus, l.processingStatus,
        ].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `processing-log-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setSearch("");
    setClassFilter(null);
    setStatusFilter(null);
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="font-sans text-display-lg font-bold text-on-surface">
            Processing Logs
          </h1>
          <p className="mt-1 font-sans text-body-base text-on-surface-variant">
            Per-item audit trail — every pineapple weighed, classified &amp; routed to a crate
          </p>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatTile label="TOTAL PROCESSED" value={stats.total.toString()} unit="pineapples" />
        <StatTile label="SUCCESSFUL" value={stats.successful.toString()} unit="events" />
        <StatTile label="REJECTED" value={stats.rejected.toString()} unit="events" />
        <StatTile label="CLASS A / B / C" value={`${stats.byClass.A} / ${stats.byClass.B} / ${stats.byClass.C}`} unit="" />
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-outline-variant bg-surface-container-lowest p-3 shadow-sm">
        {/* Search */}
        <div className="relative min-w-[200px] flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
          />
          <Input
            type="text"
            placeholder="Search by ID, crate, or station..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border-outline-variant pl-9"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-on-surface-variant"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Class filter */}
        <div className="relative">
          <button
            onClick={() => setShowClassFilter(!showClassFilter)}
            className={`flex items-center gap-2 rounded border px-3 py-1.5 font-sans text-body-base transition-colors ${
              classFilter
                ? "border-tertiary-fixed bg-tertiary-fixed/10 text-tertiary-fixed-dim"
                : "border-outline-variant text-on-surface-variant hover:bg-surface-container"
            }`}
          >
            <Filter size={14} />
            {classFilter ? `Class ${classFilter}` : "Class"}
          </button>
          {showClassFilter && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowClassFilter(false)} />
              <div className="absolute left-0 top-full z-20 mt-1 w-36 rounded-lg border border-outline-variant bg-surface-container-lowest py-1 shadow-lg">
                {(["A", "B", "C"] as ClassKey[]).map((c) => (
                  <button
                    key={c}
                    onClick={() => { setClassFilter(c); setShowClassFilter(false); }}
                    className={`w-full px-4 py-2 text-left font-sans text-body-base hover:bg-surface-container ${
                      classFilter === c ? "text-tertiary-fixed-dim bg-tertiary-fixed/10" : "text-on-surface"
                    }`}
                  >
                    {classConfig[c].label}
                  </button>
                ))}
                <button
                  onClick={() => { setClassFilter(null); setShowClassFilter(false); }}
                  className="w-full border-t border-outline-variant/50 px-4 py-2 text-left font-sans text-body-base text-on-surface-variant hover:bg-surface-container"
                >
                  All Classes
                </button>
              </div>
            </>
          )}
        </div>

        {/* Status filter */}
        <div className="relative">
          <button
            onClick={() => setShowStatusFilter(!showStatusFilter)}
            className={`flex items-center gap-2 rounded border px-3 py-1.5 font-sans text-body-base transition-colors ${
              statusFilter
                ? "border-tertiary-fixed bg-tertiary-fixed/10 text-tertiary-fixed-dim"
                : "border-outline-variant text-on-surface-variant hover:bg-surface-container"
            }`}
          >
            <Filter size={14} />
            {statusFilter ?? "Status"}
          </button>
          {showStatusFilter && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowStatusFilter(false)} />
              <div className="absolute left-0 top-full z-20 mt-1 w-36 rounded-lg border border-outline-variant bg-surface-container-lowest py-1 shadow-lg">
                {["Successful", "Rejected", "Error"].map((s) => (
                  <button
                    key={s}
                    onClick={() => { setStatusFilter(s); setShowStatusFilter(false); }}
                    className={`w-full px-4 py-2 text-left font-sans text-body-base hover:bg-surface-container ${
                      statusFilter === s ? "text-tertiary-fixed-dim bg-tertiary-fixed/10" : "text-on-surface"
                    }`}
                  >
                    {s}
                  </button>
                ))}
                <button
                  onClick={() => { setStatusFilter(null); setShowStatusFilter(false); }}
                  className="w-full border-t border-outline-variant/50 px-4 py-2 text-left font-sans text-body-base text-on-surface-variant hover:bg-surface-container"
                >
                  All Statuses
                </button>
              </div>
            </>
          )}
        </div>

        <div className="mx-1 h-6 w-px bg-outline-variant" />

        {/* Pause/Resume */}
        <Button
          variant="outline"
          className="flex items-center gap-2 font-mono text-label-mono"
          onClick={refresh}
          disabled={loading}
        >
          <RotateCcw size={14} />
          Refresh
        </Button>

        {/* Reset filters */}
        {(search || classFilter || statusFilter) && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1 rounded px-2 py-1.5 font-mono text-label-mono text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
          >
            <RotateCcw size={14} />
            Reset
          </button>
        )}

        {/* Download */}
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 rounded border border-transparent px-3 py-1.5 font-mono text-label-mono text-on-surface-variant hover:border-outline-variant hover:bg-surface-container"
        >
          <Download size={14} />
          Export CSV
        </button>
      </div>

      {/* Status bar */}
      <div className="flex items-center gap-2">
        <span className="font-mono text-label-mono text-on-surface-variant">
          {stations.filter((s) => s.status === "operational").length} stations operational
        </span>
        <span className="ml-auto flex items-center gap-2 font-mono text-label-mono text-on-surface-variant">
          <span
            className={`inline-block h-2 w-2 rounded-full ${wsConnected ? "bg-class-a animate-pulse" : "bg-outline-variant"}`}
            title={wsConnected ? "Live updates active" : "Live updates disconnected"}
          />
          {wsConnected ? "Live" : "Offline"}
        </span>
        <span className="font-mono text-label-mono text-on-surface-variant">
          Showing {filteredLogs.length} of {logs.length} records
        </span>
      </div>

      {/* Audit log table */}
      <div className="overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container">
                <th className="whitespace-nowrap px-4 py-3 font-mono text-label-mono text-on-surface-variant">
                  INDEX ID
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-mono text-label-mono text-on-surface-variant">
                  CLASS
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-mono text-label-mono text-on-surface-variant">
                  WEIGHT
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-mono text-label-mono text-on-surface-variant">
                  RANGE
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-mono text-label-mono text-on-surface-variant">
                  CRATE
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-mono text-label-mono text-on-surface-variant">
                  TIMESTAMP
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-mono text-label-mono text-on-surface-variant">
                  STATION
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-mono text-label-mono text-on-surface-variant">
                  SENSOR
                </th>
                <th className="whitespace-nowrap px-4 py-3 text-right font-mono text-label-mono text-on-surface-variant">
                  STATUS
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30">
              {filteredLogs.map((log, i) => {
                const cfg = classConfig[log.classKey] ?? { hex: "#6b7280", textClass: "text-on-surface-variant", label: log.classKey ?? "N/A" };
                return (
                  <tr
                    key={`${log.classIndexId}-${log.timestamp}-${i}`}
                    className={`transition-colors hover:bg-surface ${
                      log.processingStatus === "Rejected"
                        ? "bg-error-container/10"
                        : log.processingStatus === "Error"
                          ? "bg-class-b/5"
                          : ""
                    }`}
                  >
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-label-mono font-bold text-on-surface">
                      {log.classIndexId}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span
                        className="inline-flex items-center gap-1.5 font-mono text-label-mono font-bold"
                        style={{ color: cfg.hex }}
                      >
                        <span
                          className="inline-block h-2 w-2 rounded-full"
                          style={{ backgroundColor: cfg.hex }}
                        />
                        CLASS {log.classKey}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-label-mono text-on-surface">
                      {log.measuredWeight} g
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-label-mono text-on-surface-variant">
                      {log.weightRange}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-label-mono text-on-surface">
                      {log.assignedCrate}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-label-mono text-on-surface-variant">
                      {formatTimestamp(log.timestamp)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-label-mono text-on-surface-variant">
                      {log.conveyorStation}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span
                        className={`font-mono text-label-mono ${
                          log.sensorStatus === "WARN"
                            ? "text-class-b"
                            : "text-class-a"
                        }`}
                      >
                        {log.sensorStatus}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 font-mono text-label-mono ${
                          log.processingStatus === "Successful"
                            ? "bg-class-a/10 text-class-a"
                            : log.processingStatus === "Rejected"
                              ? "bg-error-container/30 text-error"
                              : "bg-class-b/10 text-class-b"
                        }`}
                      >
                        {log.processingStatus}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {filteredLogs.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-4 py-12 text-center font-mono text-label-mono text-on-surface-variant">
                    No processing logs match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
