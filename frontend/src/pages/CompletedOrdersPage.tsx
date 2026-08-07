import { useEffect, useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Download, ExternalLink, CheckCircle2, Package, BarChart3 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import StatTile from "@/components/shared/StatTile";
import ClassPill from "@/components/shared/ClassPill";
import { usePageContext } from "@/lib/pageContext";
import { api } from "@/lib/api";
import { classConfig } from "@/lib/classes";
import type { Order } from "@/types";

export default function CompletedOrdersPage() {
  const { setTitle, setLogs } = usePageContext();
  const navigate = useNavigate();
  const [allOrders, setAllOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<Order[]>("/orders").then(setAllOrders).finally(() => setLoading(false));
  }, []);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setTitle("Completed Orders");
  }, [setTitle]);

  // Completed = status is 'completed' OR qtyProcessed >= qtyTarget
  const completedOrders = useMemo(
    () =>
      allOrders.filter(
        (o) => o.status === "completed" || o.qtyProcessed >= o.qtyTarget
      ),
    [allOrders]
  );

  // Push logs to right panel
  useEffect(() => {
    setLogs(
      completedOrders.slice(0, 10).map((o, i) => ({
        id: i + 1,
        grams: o.qtyTarget,
        classKey: o.classKey,
        time: o.dueLabel,
        company: o.company,
      }))
    );
  }, [completedOrders, setLogs]);

  // Filtered
  const filtered = useMemo(() => {
    if (!search) return completedOrders;
    const s = search.toLowerCase();
    return completedOrders.filter(
      (o) =>
        o.id.toLowerCase().includes(s) ||
        o.company.toLowerCase().includes(s)
    );
  }, [completedOrders, search]);

  // Stats
  const stats = useMemo(() => {
    const total = completedOrders.length;
    const totalUnits = completedOrders.reduce((sum, o) => sum + o.qtyProcessed, 0);
    const byClass = { A: 0, B: 0, C: 0 };
    completedOrders.forEach((o) => {
      if (o.classKey in byClass) byClass[o.classKey as keyof typeof byClass] += 1;
    });
    return { total, totalUnits, byClass };
  }, [completedOrders]);

  // Export CSV
  const handleExport = () => {
    const csv = [
      ["Order ID", "Company", "Class", "Processed", "Target", "Due", "Status"].join(","),
      ...filtered.map((o) =>
        [o.id, `"${o.company}"`, o.classKey, o.qtyProcessed, o.qtyTarget, o.dueLabel, o.status].join(",")
      ),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `completed-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <p className="font-mono text-label-mono text-on-surface-variant">Loading…</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="font-sans text-display-lg font-bold text-on-surface">
            Completed Orders
          </h1>
          <p className="mt-1 text-on-surface-variant">
            Orders that have reached their target quantities or been marked as complete.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="font-mono text-label-mono gap-1.5" onClick={handleExport}>
            <Download size={14} /> Export CSV
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatTile label="COMPLETED" value={stats.total.toString()} unit="orders" />
        <StatTile label="TOTAL UNITS" value={stats.totalUnits.toLocaleString()} unit="processed" />
        <StatTile label="COMPLETION RATE" value={allOrders.length > 0 ? Math.round((stats.total / allOrders.length) * 100).toString() : "0"} unit="%" />
        <StatTile label="CLASS A / B / C" value={`${stats.byClass.A} / ${stats.byClass.B} / ${stats.byClass.C}`} unit="" />
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 rounded-lg border border-outline-variant bg-surface-container-lowest p-3">
        <Search size={16} className="text-on-surface-variant shrink-0" />
        <Input
          type="text"
          placeholder="Search by order ID or company…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border-none bg-transparent focus-visible:ring-0 flex-1"
        />
        <span className="font-mono text-label-mono text-on-surface-variant shrink-0">
          {filtered.length} of {completedOrders.length}
        </span>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-outline-variant bg-surface-container-lowest py-24">
          <CheckCircle2 size={48} className="mb-4 text-surface-container-highest" />
          <p className="font-mono text-label-mono text-on-surface-variant">
            {completedOrders.length === 0
              ? "No completed orders yet. Orders appear here once they reach their target quantity."
              : "No orders match your search."}
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container">
                  <th className="px-4 py-3 font-mono text-label-mono text-on-surface-variant">ORDER ID</th>
                  <th className="px-4 py-3 font-mono text-label-mono text-on-surface-variant">COMPANY</th>
                  <th className="px-4 py-3 font-mono text-label-mono text-on-surface-variant">CLASS</th>
                  <th className="px-4 py-3 font-mono text-label-mono text-on-surface-variant">PROCESSED</th>
                  <th className="px-4 py-3 font-mono text-label-mono text-on-surface-variant">TARGET</th>
                  <th className="px-4 py-3 font-mono text-label-mono text-on-surface-variant">PROGRESS</th>
                  <th className="px-4 py-3 font-mono text-label-mono text-on-surface-variant">DUE</th>
                  <th className="px-4 py-3 text-right font-mono text-label-mono text-on-surface-variant">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30">
                {filtered.map((order) => {
                  const cfg = classConfig[order.classKey];
                  const progress = Math.round((order.qtyProcessed / Math.max(1, order.qtyTarget)) * 100);
                  return (
                    <tr key={order.id} className="transition-colors hover:bg-surface">
                      <td className="px-4 py-3 font-mono text-label-mono font-bold text-on-surface">
                        #{order.id}
                      </td>
                      <td className="px-4 py-3 font-sans text-body-base text-on-surface">
                        {order.company}
                      </td>
                      <td className="px-4 py-3">
                        <ClassPill classKey={order.classKey} />
                      </td>
                      <td className="px-4 py-3 font-mono text-label-mono text-on-surface">
                        {order.qtyProcessed.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 font-mono text-label-mono text-on-surface-variant">
                        {order.qtyTarget.toLocaleString()}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-16 overflow-hidden rounded-full bg-surface-container-highest">
                            <div
                              className="h-full rounded-full transition-all"
                              style={{ width: `${Math.min(100, progress)}%`, backgroundColor: cfg.hex }}
                            />
                          </div>
                          <span className="font-mono text-label-mono text-on-surface-variant">{progress}%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-mono text-label-mono text-on-surface-variant">
                        {order.dueLabel}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => navigate(`/orders/${order.id}`)}
                          className="inline-flex items-center gap-1 rounded border border-outline-variant px-2 py-1 font-mono text-label-mono text-on-surface-variant transition-colors hover:border-outline hover:text-on-surface"
                        >
                          <ExternalLink size={12} /> View
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
