import { useEffect, useState, useMemo } from "react";
import { Search, Filter, X, Package, CheckCircle2, Truck } from "lucide-react";
import { Input } from "@/components/ui/input";
import StatTile from "@/components/shared/StatTile";
import { api } from "@/lib/api";
import { classConfig } from "@/lib/classes";
import { usePageContext } from "@/lib/pageContext";
import { useSupabaseCrates } from "@/hooks/useSupabaseCrates";
import type { ClassKey, CrateInfo } from "@/types";

export default function CratesPage() {
  const { setTitle, setLogs } = usePageContext();
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState<ClassKey | null>(null);
  const [statusFilter, setStatusFilter] = useState<CrateInfo["status"] | null>(null);
  const [showClassFilter, setShowClassFilter] = useState(false);
  const [showStatusFilter, setShowStatusFilter] = useState(false);
  const [crates, setCrates] = useState<CrateInfo[]>([]);

  useEffect(() => {
    setTitle("Crates");
  }, [setTitle]);

  useEffect(() => {
    api<CrateInfo[]>("/crates").then(setCrates).catch(() => {});
  }, []);

  // Logs to right panel
  useEffect(() => {
    setLogs(
      crates.map((c, i) => ({
        id: i + 1,
        grams: c.totalWeightGrams,
        classKey: c.classKey,
        time: c.lastUpdated.slice(-8),
        company: c.crateId,
      }))
    );
  }, [crates, setLogs]);

  const filteredCrates = useMemo(() => {
    let result = crates;
    if (search) {
      const s = search.toLowerCase();
      result = result.filter((c) => c.crateId.toLowerCase().includes(s));
    }
    if (classFilter) result = result.filter((c) => c.classKey === classFilter);
    if (statusFilter) result = result.filter((c) => c.status === statusFilter);
    return result;
  }, [crates, search, classFilter, statusFilter]);

  const stats = useMemo(() => {
    const total = crates.length;
    const filling = crates.filter((c) => c.status === "filling").length;
    const full = crates.filter((c) => c.status === "full").length;
    const shipped = crates.filter((c) => c.status === "shipped").length;
    const totalPineapples = crates.reduce((s, c) => s + c.pineappleCount, 0);
    const totalWeight = crates.reduce((s, c) => s + c.totalWeightGrams, 0);
    return { total, filling, full, shipped, totalPineapples, totalWeight };
  }, [crates]);

  const statusIcon = (status: CrateInfo["status"]) => {
    switch (status) {
      case "filling": return <Package size={16} />;
      case "full": return <CheckCircle2 size={16} />;
      case "shipped": return <Truck size={16} />;
    }
  };

  const statusStyles: Record<CrateInfo["status"], string> = {
    filling: "border-class-a/30 bg-class-a/5 text-class-a",
    full: "border-class-b/30 bg-class-b/5 text-class-b",
    shipped: "border-tertiary-fixed/30 bg-tertiary-fixed/5 text-tertiary-fixed-dim",
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="font-sans text-display-lg font-bold text-on-surface">
            Crates
          </h1>
          <p className="mt-1 font-sans text-body-base text-on-surface-variant">
            Monitor collection crate contents and status
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatTile label="TOTAL CRATES" value={stats.total.toString()} unit="" />
        <StatTile label="FILLING / FULL / SHIPPED" value={`${stats.filling} / ${stats.full} / ${stats.shipped}`} unit="" />
        <StatTile label="TOTAL PINEAPPLES" value={stats.totalPineapples.toLocaleString()} unit="" />
        <StatTile label="TOTAL WEIGHT" value={`${(stats.totalWeight / 1000).toFixed(1)}`} unit="kg" />
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-outline-variant bg-surface-container-lowest p-3 shadow-sm">
        <div className="relative min-w-[200px] flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
          />
          <Input
            type="text"
            placeholder="Search crates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border-outline-variant pl-9"
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-2 top-1/2 -translate-y-1/2 text-on-surface-variant">
              <X size={14} />
            </button>
          )}
        </div>

        {/* Class filter */}
        <div className="relative">
          <button
            onClick={() => setShowClassFilter(!showClassFilter)}
            className={`flex items-center gap-2 rounded border px-3 py-1.5 font-sans text-body-base transition-colors ${
              classFilter ? "border-tertiary-fixed bg-tertiary-fixed/10 text-tertiary-fixed-dim" : "border-outline-variant text-on-surface-variant hover:bg-surface-container"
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
                  <button key={c} onClick={() => { setClassFilter(c); setShowClassFilter(false); }}
                    className={`w-full px-4 py-2 text-left font-sans text-body-base hover:bg-surface-container ${classFilter === c ? "text-tertiary-fixed-dim bg-tertiary-fixed/10" : "text-on-surface"}`}>
                    {classConfig[c].label}
                  </button>
                ))}
                <button onClick={() => { setClassFilter(null); setShowClassFilter(false); }}
                  className="w-full border-t border-outline-variant/50 px-4 py-2 text-left font-sans text-body-base text-on-surface-variant hover:bg-surface-container">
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
              statusFilter ? "border-tertiary-fixed bg-tertiary-fixed/10 text-tertiary-fixed-dim" : "border-outline-variant text-on-surface-variant hover:bg-surface-container"
            }`}
          >
            <Filter size={14} />
            {statusFilter ? statusFilter.charAt(0).toUpperCase() + statusFilter.slice(1) : "Status"}
          </button>
          {showStatusFilter && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowStatusFilter(false)} />
              <div className="absolute left-0 top-full z-20 mt-1 w-36 rounded-lg border border-outline-variant bg-surface-container-lowest py-1 shadow-lg">
                {(["filling", "full", "shipped"] as CrateInfo["status"][]).map((s) => (
                  <button key={s} onClick={() => { setStatusFilter(s); setShowStatusFilter(false); }}
                    className={`w-full px-4 py-2 text-left font-sans text-body-base hover:bg-surface-container ${statusFilter === s ? "text-tertiary-fixed-dim bg-tertiary-fixed/10" : "text-on-surface"}`}>
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </button>
                ))}
                <button onClick={() => { setStatusFilter(null); setShowStatusFilter(false); }}
                  className="w-full border-t border-outline-variant/50 px-4 py-2 text-left font-sans text-body-base text-on-surface-variant hover:bg-surface-container">
                  All
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Crate Cards Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredCrates.map((crate) => {
          const cfg = classConfig[crate.classKey];
          const fillPct = Math.round((crate.pineappleCount / crate.maxCapacity) * 100);

          return (
            <div
              key={crate.crateId}
              className="relative flex flex-col gap-4 overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-sm transition-colors hover:border-outline"
            >
              {/* Top color strip */}
              <div
                className="absolute top-0 left-0 h-1 w-full"
                style={{ backgroundColor: cfg.hex }}
              />

              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-sans text-title-sm font-semibold text-on-surface">
                    {crate.crateId}
                  </h3>
                  <p className="mt-0.5 font-mono text-label-mono text-on-surface-variant">
                    {cfg.label}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-label-mono ${statusStyles[crate.status]}`}
                >
                  {statusIcon(crate.status)}
                  {crate.status.charAt(0).toUpperCase() + crate.status.slice(1)}
                </span>
              </div>

              {/* Fill bar */}
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="font-mono text-label-mono text-on-surface-variant">
                    Fill Level
                  </span>
                  <span className="font-mono text-label-mono font-bold text-on-surface">
                    {fillPct}%
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-container-highest">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${fillPct}%`,
                      backgroundColor: fillPct >= 80 ? "#f59e0b" : fillPct >= 100 ? "#ef4444" : cfg.hex,
                    }}
                  />
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="font-mono text-label-mono text-on-surface-variant">
                    Pineapples
                  </p>
                  <p className="font-sans text-title-sm font-semibold text-on-surface">
                    {crate.pineappleCount}{" "}
                    <span className="text-body-base text-on-surface-variant">
                      / {crate.maxCapacity}
                    </span>
                  </p>
                </div>
                <div>
                  <p className="font-mono text-label-mono text-on-surface-variant">
                    Total Weight
                  </p>
                  <p className="font-sans text-title-sm font-semibold text-on-surface">
                    {(crate.totalWeightGrams / 1000).toFixed(1)}{" "}
                    <span className="text-body-base text-on-surface-variant">kg</span>
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-surface-variant pt-3">
                <span className="font-mono text-label-mono text-on-surface-variant">
                  {crate.stationId}
                </span>
                <span className="font-mono text-label-mono text-on-surface-variant">
                  {crate.lastUpdated}
                </span>
              </div>
            </div>
          );
        })}
        {filteredCrates.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center py-16">
            <Package size={48} className="mb-4 text-surface-container-highest" />
            <p className="font-mono text-label-mono text-on-surface-variant">
              No crates match your filters
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
