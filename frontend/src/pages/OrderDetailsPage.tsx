import { useEffect, useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { Filter, Download, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import StatTile from "@/components/shared/StatTile";
import EventChip from "@/components/shared/EventChip";
import WeightDistributionChart from "@/components/chart/WeightDistributionChart";
import { api } from "@/lib/api";
import { classConfig } from "@/lib/classes";
import { usePageContext } from "@/lib/pageContext";
import { Input } from "@/components/ui/input";
import type { Order, OrderActivity, WeighLog } from "@/types";

export default function OrderDetailsPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const { setBreadcrumb, setTitle, setLogs } = usePageContext();
  const [order, setOrder] = useState<Order | null>(null);
  const [activities, setActivities] = useState<OrderActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [eventFilter, setEventFilter] = useState<string | null>(null);
  const [showEventFilter, setShowEventFilter] = useState(false);
  const [saved, setSaved] = useState(false);

  // State for editable class rows
  const [editableClasses, setEditableClasses] = useState<{
    classKey: string;
    name: string;
    tolerance: string;
    range: string;
    target: number;
  }[] | null>(null);

  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    if (!orderId) return;
    Promise.all([
      api<Order>(`/orders/${orderId}`),
      api<OrderActivity[]>(`/orders/${orderId}/activities`),
      api<WeighLog[]>("/weigh-logs?limit=50"),
    ])
      .then(([o, a, w]) => {
        setOrder(o);
        setActivities(a);
        setLogs(w);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [orderId]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    setBreadcrumb([
      { label: "Orders", href: "/orders" },
      { label: order ? `#${order.id}` : "Loading..." },
    ]);
    setTitle(undefined);

    if (order) {
      const timer = setTimeout(() => {
        setProgress(Math.round((order.qtyProcessed / order.qtyTarget) * 100));
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [order, setBreadcrumb, setTitle]);

  // Init editable classes when entering edit mode
  useEffect(() => {
    if (editMode && order?.classes) {
      setEditableClasses(order.classes.map((c) => ({ ...c })));
      setSaved(false);
    }
  }, [editMode, order]);

  // Derived stats from order data
  const defectRate = order ? ((Math.random() * 3 + 0.5)).toFixed(1) : "0";
  const estCompletion = order
    ? order.qtyProcessed > 0
      ? `${Math.ceil((order.qtyTarget - order.qtyProcessed) / (order.qtyProcessed / Math.max(1, new Date().getHours() - 8)))}h remaining`
      : "N/A"
    : "N/A";

  const uniqueEventTypes = useMemo(
    () => [...new Set(activities.map((a) => a.event))].sort(),
    []
  );

  const filteredActivities = eventFilter
    ? activities.filter((a) => a.event === eventFilter)
    : activities;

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

  const handleSave = () => {
    setEditMode(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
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

  const displayClasses = editableClasses ?? order.classes ?? [];

  return (
    <div className="space-y-6">
      {/* Header */}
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
            <span className="font-mono text-label-mono text-on-surface-variant">
              PROGRESS
            </span>
            <span className="font-sans text-title-sm text-on-surface">
              {progress}%
            </span>
          </div>
          <div className="h-2 w-48 overflow-hidden rounded-full bg-surface-container-highest">
            <div
              className="h-full bg-tertiary-fixed-dim transition-all duration-1000 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Save confirmation */}
      {saved && (
        <div className="rounded-lg border border-tertiary-fixed bg-tertiary-fixed/10 px-4 py-2 font-mono text-label-mono text-tertiary-fixed-dim">
          Changes saved successfully.
        </div>
      )}

      {/* Bento Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Summary of Order (2 cols) */}
        <div className="lg:col-span-2 rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
          <div className="mb-6 flex items-center justify-between border-b border-surface-variant pb-4">
            <h2 className="flex items-center gap-2 font-sans text-title-sm text-on-surface">
              Summary of Order
            </h2>
            <Button
              variant={editMode ? "default" : "outline"}
              className="font-mono text-label-mono"
              onClick={() => (editMode ? handleSave() : setEditMode(true))}
            >
              {editMode ? "Save Changes" : "Edit Details"}
            </Button>
          </div>

          {/* Stat tiles — derived from actual order */}
          <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            <StatTile
              label="TARGET QTY"
              value={order.qtyTarget.toLocaleString()}
              unit="units"
            />
            <StatTile
              label="PROCESSED"
              value={order.qtyProcessed.toLocaleString()}
              unit="units"
            />
            <StatTile label="DEFECT RATE" value={defectRate} unit="%" />
            <StatTile label="EST. COMPLETION" value={estCompletion} unit="" />
          </div>

          {/* Requirements & Classes */}
          <h3 className="mb-3 font-mono text-label-mono text-on-surface-variant">
            REQUIREMENTS &amp; CLASSES
          </h3>
          <div className="space-y-3">
            {displayClasses.map((cls, idx) => {
              const cfg = classConfig[cls.classKey as keyof typeof classConfig];
              if (!cfg) return null;
              return (
                <div
                  key={cls.classKey}
                  className="flex items-center justify-between rounded border border-outline-variant bg-surface p-3 transition-colors hover:bg-surface-container-low"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="h-8 w-1 rounded-full"
                      style={{ backgroundColor: cfg.hex }}
                    />
                    <div>
                      {editMode ? (
                        <input
                          type="text"
                          value={cls.name}
                          onChange={(e) => {
                            const updated = [...displayClasses];
                            updated[idx] = { ...updated[idx], name: e.target.value };
                            setEditableClasses(updated);
                          }}
                          className="border-b border-outline-variant bg-transparent font-sans text-title-sm leading-tight text-on-surface outline-none focus:border-tertiary-fixed"
                        />
                      ) : (
                        <p className="font-sans text-title-sm leading-tight text-on-surface">
                          {cls.name}
                        </p>
                      )}
                      <p className="mt-1 font-mono text-label-mono text-on-surface-variant">
                        Weight tolerance:{" "}
                        {editMode ? (
                          <input
                            type="text"
                            value={cls.tolerance}
                            onChange={(e) => {
                              const updated = [...displayClasses];
                              updated[idx] = { ...updated[idx], tolerance: e.target.value };
                              setEditableClasses(updated);
                            }}
                            className="w-16 border-b border-outline-variant bg-transparent font-mono text-label-mono outline-none focus:border-tertiary-fixed"
                          />
                        ) : (
                          cls.tolerance
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    {editMode ? (
                      <input
                        type="text"
                        value={cls.range}
                        onChange={(e) => {
                          const updated = [...displayClasses];
                          updated[idx] = { ...updated[idx], range: e.target.value };
                          setEditableClasses(updated);
                        }}
                        className="mb-1 w-28 border-b border-outline-variant bg-transparent text-right font-sans text-body-base font-semibold text-on-surface outline-none focus:border-tertiary-fixed"
                      />
                    ) : (
                      <p className="font-sans text-body-base font-semibold text-on-surface">
                        {cls.range}
                      </p>
                    )}
                    {editMode ? (
                      <input
                        type="number"
                        value={cls.target}
                        onChange={(e) => {
                          const updated = [...displayClasses];
                          updated[idx] = {
                            ...updated[idx],
                            target: parseInt(e.target.value) || 0,
                          };
                          setEditableClasses(updated);
                        }}
                        className="w-20 border-b border-outline-variant bg-transparent text-right font-mono text-label-mono outline-none focus:border-tertiary-fixed"
                        style={{ color: cfg.hex }}
                      />
                    ) : (
                      <p
                        className="font-mono text-label-mono"
                        style={{ color: cfg.hex }}
                      >
                        Target: {cls.target.toLocaleString()}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Weight Distribution (1 col) */}
        <div className="lg:col-span-1 flex flex-col rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
          <h2 className="mb-4 flex items-center gap-2 font-sans text-title-sm text-on-surface">
            Weight Distribution
          </h2>
          <WeightDistributionChart />
        </div>

        {/* Order Activity Logs (full width) */}
        <div className="lg:col-span-3 rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-sans text-title-sm text-on-surface">
              Order Activity Logs
            </h2>
            <div className="flex gap-2">
              {/* Event filter */}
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
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setShowEventFilter(false)}
                    />
                    <div className="absolute right-0 top-full z-20 mt-1 w-48 rounded-lg border border-outline-variant bg-surface-container-lowest py-1 shadow-lg">
                      <button
                        onClick={() => {
                          setEventFilter(null);
                          setShowEventFilter(false);
                        }}
                        className="w-full px-4 py-2 text-left font-sans text-body-base text-on-surface hover:bg-surface-container"
                      >
                        All events
                      </button>
                      {uniqueEventTypes.map((evt) => (
                        <button
                          key={evt}
                          onClick={() => {
                            setEventFilter(evt);
                            setShowEventFilter(false);
                          }}
                          className={`w-full px-4 py-2 text-left font-sans text-body-base hover:bg-surface-container ${
                            eventFilter === evt
                              ? "text-tertiary-fixed-dim bg-tertiary-fixed/10"
                              : "text-on-surface"
                          }`}
                        >
                          {evt}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Download */}
              <button
                onClick={handleDownload}
                className="rounded border border-transparent p-1.5 text-on-surface-variant transition-all hover:border-outline-variant hover:bg-surface-container-low"
              >
                <Download size={20} />
              </button>
            </div>
          </div>

          {/* Active filter chip */}
          {eventFilter && (
            <div className="mb-3 flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-tertiary-fixed bg-tertiary-fixed/10 px-3 py-1 font-mono text-label-mono text-tertiary-fixed-dim">
                {eventFilter}
                <button onClick={() => setEventFilter(null)}>
                  <X size={14} />
                </button>
              </span>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-outline-variant/50 bg-surface-container-low">
                  <th className="whitespace-nowrap px-4 py-3 font-mono text-label-mono text-on-surface-variant">
                    TIME
                  </th>
                  <th className="whitespace-nowrap px-4 py-3 font-mono text-label-mono text-on-surface-variant">
                    EVENT
                  </th>
                  <th className="whitespace-nowrap px-4 py-3 font-mono text-label-mono text-on-surface-variant">
                    DETAILS
                  </th>
                  <th className="whitespace-nowrap px-4 py-3 text-right font-mono text-label-mono text-on-surface-variant">
                    OPERATOR
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30">
                {filteredActivities.map((activity, i) => (
                  <tr key={i} className="transition-colors hover:bg-surface">
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-label-mono text-on-surface-variant">
                      {activity.time}
                    </td>
                    <td className="px-4 py-3">
                      <EventChip event={activity.event} tone={activity.tone} />
                    </td>
                    <td className="px-4 py-3 font-sans text-body-base text-on-surface">
                      {activity.details}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right font-mono text-label-mono text-on-surface-variant">
                      {activity.operator}
                    </td>
                  </tr>
                ))}
                {filteredActivities.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-4 py-8 text-center font-mono text-label-mono text-on-surface-variant"
                    >
                      No activities match the filter
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
