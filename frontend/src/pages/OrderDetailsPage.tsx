import { useEffect, useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { Filter, Download, Plus, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import StatTile from "@/components/shared/StatTile";
import EventChip from "@/components/shared/EventChip";
import WeightDistributionChart from "@/components/chart/WeightDistributionChart";
import { api, ApiError } from "@/lib/api";
import { classConfig } from "@/lib/classes";
import { usePageContext } from "@/lib/pageContext";
import type { ClassKey, CrateInfo, Order, OrderActivity, WeighLog } from "@/types";

export default function OrderDetailsPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const { setBreadcrumb, setTitle, setLogs } = usePageContext();
  const [order, setOrder] = useState<Order | null>(null);
  const [activities, setActivities] = useState<OrderActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [crates, setCrates] = useState<CrateInfo[]>([]);
  const [showCrateModal, setShowCrateModal] = useState(false);
  const [crateForm, setCrateForm] = useState({ crateId: "", stationId: "", maxCapacity: 60 });
  const [orderWeighLogs, setOrderWeighLogs] = useState<WeighLog[]>([]);
  const [crateSubmitting, setCrateSubmitting] = useState(false);
  const [crateError, setCrateError] = useState("");

  const [eventFilter, setEventFilter] = useState<string | null>(null);
  const [showEventFilter, setShowEventFilter] = useState(false);

  useEffect(() => {
    if (!orderId) return;
    Promise.all([
      api<Order>(`/orders/${orderId}`),
      api<OrderActivity[]>(`/orders/${orderId}/activities`),
      api<WeighLog[]>("/weigh-logs?limit=50"),
      api<CrateInfo[]>(`/crates?orderId=${orderId}`),
      api<WeighLog[]>(`/weigh-logs?orderId=${orderId}&limit=50`),
    ])
      .then(([o, a, w, cr, owl]) => {
        setOrder(o);
        setActivities(a);
        setLogs(w);
        setCrates(cr);
        setOrderWeighLogs(owl);
        setLoading(false);
      })
      .catch((e) => { console.error("OrderDetailsPage load error:", e); setLoading(false); });
  }, [orderId]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    setBreadcrumb([
      { label: "Orders", href: "/orders" },
      { label: order ? (order.title ?? order.company) : "Loading..." },
    ]);
    setTitle(undefined);

    if (order) {
      const timer = setTimeout(() => {
        setProgress(Math.round((order.qtyProcessed / order.qtyTarget) * 100));
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [order, setBreadcrumb, setTitle]);

  const productionRate = useMemo(() => {
    if (orderWeighLogs.length < 2) return null;
    // Logs are sorted desc by timestamp — parse the range
    const timestamps = orderWeighLogs
      .map((l) => l.fullTimestamp ? new Date(l.fullTimestamp).getTime() : null)
      .filter((t): t is number => t != null)
      .sort((a, b) => a - b); // oldest first
    if (timestamps.length < 2) return null;
    const spanMs = timestamps[timestamps.length - 1] - timestamps[0];
    if (spanMs <= 0) return null;
    const perHour = ((timestamps.length - 1) / (spanMs / 3600000));
    return perHour;
  }, [orderWeighLogs]);

  const estCompletion = order && productionRate
    ? `${Math.ceil((order.qtyTarget - order.qtyProcessed) / productionRate)}h remaining`
    : orderWeighLogs.length === 0
      ? "No readings yet"
      : "Calculating…";

  const uniqueEventTypes = useMemo(
    () => [...new Set(activities.map((a) => a.event))].sort(),
    [activities]
  );

  const filteredActivities = eventFilter
    ? activities.filter((a) => a.event === eventFilter)
    : activities;

  const handleCreateCrate = async () => {
    if (!crateForm.crateId.trim()) {
      setCrateError("Crate ID is required.");
      return;
    }
    setCrateError("");
    setCrateSubmitting(true);
    try {
      const created = await api<CrateInfo>("/crates", {
        method: "POST",
        body: JSON.stringify({
          crateId: crateForm.crateId.trim(),
          classKey: order!.classKey,
          orderId: order!.id,
          stationId: crateForm.stationId.trim(),
          maxCapacity: crateForm.maxCapacity,
        }),
      });
      setCrates((prev) => [created, ...prev]);
      setCrateForm({ crateId: "", stationId: "", maxCapacity: 60 });
      setShowCrateModal(false);
    } catch (e) {
      setCrateError(e instanceof ApiError ? e.message : "Failed to create crate");
    } finally {
      setCrateSubmitting(false);
    }
  };

  const handleDownload = () => {
    const csv = [
      ["TIME", "EVENT", "DETAILS", "OPERATOR"].join(","),
      ...filteredActivities.map((a) =>
        [a.time, a.event, `"${a.details}"`, a.operator].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `order-${orderId}-activity.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <p className="font-mono text-label-mono text-on-surface-variant">Loading order...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <h1 className="font-sans text-display-lg font-bold text-on-surface">
          Order Not Found
        </h1>
        <p className="mt-2 text-on-surface-variant">
          The order #{orderId} could not be found.
        </p>
        <Link
          to="/orders"
          className="mt-4 font-mono text-label-mono text-tertiary-fixed-dim hover:underline"
        >
          &larr; Back to Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-sans text-display-lg font-bold text-on-surface">
            {order.title ?? order.company}
          </h1>
          <p className="mt-1 font-sans text-body-base text-on-surface-variant">
            Order #{order.id}
            {order.startedLabel && ` • ${order.startedLabel}`}
          </p>
        </div>
        <div className="flex flex-col items-end">
          <div className="mb-1 flex items-center gap-2">
            <span className="font-mono text-label-mono text-on-surface-variant">PROGRESS</span>
            <span className="font-sans text-title-sm text-on-surface">{progress}%</span>
          </div>
          <div className="h-2 w-48 overflow-hidden rounded-full bg-surface-container-highest">
            <div
              className="h-full bg-tertiary-fixed-dim transition-all duration-1000 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
          <div className="mb-6 flex items-center justify-between border-b border-surface-variant pb-4">
            <h2 className="flex items-center gap-2 font-sans text-title-sm text-on-surface">
              Summary of Order
            </h2>
          </div>

          <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            <StatTile label="TARGET QTY" value={order.qtyTarget.toLocaleString()} unit="units" />
            <StatTile label="PROCESSED" value={order.qtyProcessed.toLocaleString()} unit="units" />
            <StatTile label="THROUGHPUT" value={productionRate ? `${productionRate.toFixed(1)}` : "—"} unit="units/h" />
            <StatTile label="EST. COMPLETION" value={estCompletion} unit="" />
          </div>

          <h3 className="mb-3 font-mono text-label-mono text-on-surface-variant">
            REQUIREMENTS &amp; CLASSES
          </h3>
          <div className="space-y-3">
            {order.classes?.map((cls) => {
              const cfg = classConfig[cls.classKey as keyof typeof classConfig];
              if (!cfg) return null;
              return (
                <div
                  key={cls.classKey}
                  className="flex items-center justify-between rounded border border-outline-variant bg-surface p-3 transition-colors hover:bg-surface-container-low"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-1 rounded-full" style={{ backgroundColor: cfg.hex }} />
                    <div>
                      <p className="font-sans text-title-sm leading-tight text-on-surface">{cls.name}</p>
                      <p className="mt-1 font-mono text-label-mono text-on-surface-variant">
                        Weight tolerance: {cls.tolerance}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-sans text-body-base font-semibold text-on-surface">{cls.range}</p>
                    <p className="font-mono text-label-mono" style={{ color: cfg.hex }}>
                      Target: {cls.target.toLocaleString()}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-1 flex flex-col rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
          <h2 className="mb-4 flex items-center gap-2 font-sans text-title-sm text-on-surface">
            Weight Distribution
          </h2>
          <WeightDistributionChart />
        </div>

        <div className="lg:col-span-3 rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
          <div className="mb-6 flex items-center justify-between border-b border-surface-variant pb-4">
            <h2 className="flex items-center gap-2 font-sans text-title-sm text-on-surface">
              Associated Crates
            </h2>
            <Button
              onClick={() => { setShowCrateModal(true); setCrateError(""); }}
              className="bg-primary text-on-primary font-mono text-label-mono hover:bg-on-primary-fixed-variant shadow-sm"
            >
              <Plus size={16} className="mr-2" />
              Create Crate
            </Button>
          </div>

          {crates.length === 0 ? (
            <p className="py-4 text-center font-mono text-label-mono text-on-surface-variant">
              No crates assigned to this order yet.
            </p>
          ) : (
            <div className="space-y-3">
              {crates.map((crate) => (
                <div
                  key={crate.crateId}
                  className="flex items-center justify-between rounded border border-outline-variant bg-surface p-4 transition-colors hover:bg-surface-container-low"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="h-8 w-1 rounded-full"
                      style={{ backgroundColor: classConfig[crate.classKey as ClassKey]?.hex ?? "#888" }}
                    />
                    <div>
                      <p className="font-sans text-title-sm leading-tight text-on-surface">
                        {crate.crateId}
                      </p>
                      <p className="mt-1 font-mono text-label-mono text-on-surface-variant">
                        Station: {crate.stationId || "—"} · Status: {crate.status}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-sans text-body-base font-semibold text-on-surface">
                      {crate.pineappleCount} / {crate.maxCapacity}
                    </p>
                    <p className="font-mono text-label-mono text-on-surface-variant">
                      {(crate.totalWeightGrams / 1000).toFixed(1)} kg
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-3 rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-sans text-title-sm text-on-surface">
              Order Activity Logs
            </h2>
            <div className="flex gap-2">
              <div className="relative">
                <button
                  onClick={() => setShowEventFilter(!showEventFilter)}
                  className={`rounded border p-1.5 transition-all ${
                    eventFilter
                      ? "border-tertiary-fixed text-tertiary-fixed-dim"
                      : "border-transparent text-on-surface-variant hover:border-outline-variant hover:bg-surface-container-low"
                  }`}
                >
                  <Filter size={20} />
                </button>
                {showEventFilter && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowEventFilter(false)} />
                    <div className="absolute right-0 top-full z-20 mt-1 w-48 rounded-lg border border-outline-variant bg-surface-container-lowest py-1 shadow-lg">
                      <button
                        onClick={() => { setEventFilter(null); setShowEventFilter(false); }}
                        className="w-full px-4 py-2 text-left font-sans text-body-base text-on-surface hover:bg-surface-container"
                      >
                        All events
                      </button>
                      {uniqueEventTypes.map((evt) => (
                        <button
                          key={evt}
                          onClick={() => { setEventFilter(evt); setShowEventFilter(false); }}
                          className={`w-full px-4 py-2 text-left font-sans text-body-base hover:bg-surface-container ${
                            eventFilter === evt ? "text-tertiary-fixed-dim bg-tertiary-fixed/10" : "text-on-surface"
                          }`}
                        >
                          {evt}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
              <button
                onClick={handleDownload}
                className="rounded border border-transparent p-1.5 text-on-surface-variant transition-all hover:border-outline-variant hover:bg-surface-container-low"
              >
                <Download size={20} />
              </button>
            </div>
          </div>

          {eventFilter && (
            <div className="mb-3 flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-tertiary-fixed bg-tertiary-fixed/10 px-3 py-1 font-mono text-label-mono text-tertiary-fixed-dim">
                {eventFilter}
                <button onClick={() => setEventFilter(null)}><X size={14} /></button>
              </span>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-outline-variant/50 bg-surface-container-low">
                  <th className="whitespace-nowrap px-4 py-3 font-mono text-label-mono text-on-surface-variant">TIME</th>
                  <th className="whitespace-nowrap px-4 py-3 font-mono text-label-mono text-on-surface-variant">EVENT</th>
                  <th className="whitespace-nowrap px-4 py-3 font-mono text-label-mono text-on-surface-variant">DETAILS</th>
                  <th className="whitespace-nowrap px-4 py-3 text-right font-mono text-label-mono text-on-surface-variant">OPERATOR</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30">
                {filteredActivities.map((activity, i) => (
                  <tr key={i} className="transition-colors hover:bg-surface">
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-label-mono text-on-surface-variant">{activity.time}</td>
                    <td className="px-4 py-3"><EventChip event={activity.event} tone={activity.tone} /></td>
                    <td className="px-4 py-3 font-sans text-body-base text-on-surface">{activity.details}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-right font-mono text-label-mono text-on-surface-variant">{activity.operator}</td>
                  </tr>
                ))}
                {filteredActivities.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center font-mono text-label-mono text-on-surface-variant">
                      No activities match the filter
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Create Crate Modal */}
      {showCrateModal && (
        <>
          <div className="fixed inset-0 z-50 bg-black/30" onClick={() => setShowCrateModal(false)} />
          <div className="fixed top-1/2 left-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-sans text-title-sm font-semibold text-on-surface">
                Create Crate
              </h3>
              <button
                onClick={() => setShowCrateModal(false)}
                className="text-on-surface-variant hover:text-on-surface"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1 block font-mono text-label-mono text-on-surface-variant">
                  Crate ID <span className="text-error">*</span>
                </label>
                <input
                  type="text"
                  value={crateForm.crateId}
                  onChange={(e) => setCrateForm((f) => ({ ...f, crateId: e.target.value }))}
                  placeholder="e.g. Crate A-5"
                  className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 font-mono text-label-mono text-on-surface outline-none focus:border-tertiary-fixed"
                />
              </div>

              <div>
                <label className="mb-1 block font-mono text-label-mono text-on-surface-variant">
                  Order
                </label>
                <input
                  type="text"
                  value={order.id}
                  disabled
                  className="w-full rounded-lg border border-outline-variant bg-surface-container-low px-3 py-2 font-mono text-label-mono text-on-surface-variant/60 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="mb-1 block font-mono text-label-mono text-on-surface-variant">
                  Class
                </label>
                <input
                  type="text"
                  value={order.classKey}
                  disabled
                  className="w-full rounded-lg border border-outline-variant bg-surface-container-low px-3 py-2 font-mono text-label-mono text-on-surface-variant/60 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="mb-1 block font-mono text-label-mono text-on-surface-variant">
                  Station ID
                </label>
                <input
                  type="text"
                  value={crateForm.stationId}
                  onChange={(e) => setCrateForm((f) => ({ ...f, stationId: e.target.value }))}
                  placeholder="e.g. Station 1"
                  className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 font-mono text-label-mono text-on-surface outline-none focus:border-tertiary-fixed"
                />
              </div>

              <div>
                <label className="mb-1 block font-mono text-label-mono text-on-surface-variant">
                  Max Capacity
                </label>
                <input
                  type="number"
                  value={crateForm.maxCapacity}
                  onChange={(e) => setCrateForm((f) => ({ ...f, maxCapacity: Number(e.target.value) }))}
                  min={1}
                  className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 font-mono text-label-mono text-on-surface outline-none focus:border-tertiary-fixed"
                />
              </div>

              {crateError && (
                <p className="font-mono text-label-mono text-error">{crateError}</p>
              )}

              <div className="flex gap-3 pt-2">
                <Button
                  onClick={handleCreateCrate}
                  disabled={crateSubmitting}
                  className="flex-1 bg-primary text-on-primary font-mono text-label-mono disabled:opacity-50"
                >
                  {crateSubmitting ? "Creating..." : "Create Crate"}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowCrateModal(false)}
                  className="flex-1 font-mono text-label-mono"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
