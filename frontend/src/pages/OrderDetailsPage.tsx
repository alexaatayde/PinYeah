import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Filter, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import StatTile from "@/components/shared/StatTile";
import EventChip from "@/components/shared/EventChip";
import WeightDistributionChart from "@/components/chart/WeightDistributionChart";
import { ordersGrid, orderActivities } from "@/data/mockData";
import { classConfig } from "@/lib/classes";
import { usePageContext } from "@/lib/pageContext";

export default function OrderDetailsPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const { setBreadcrumb, setTitle } = usePageContext();
  const [progress, setProgress] = useState(0);

  const order = ordersGrid.find((o) => o.id === orderId);

  useEffect(() => {
    setBreadcrumb([
      { label: "Orders", href: "/orders" },
      { label: order ? `#${order.id}` : "Unknown" },
    ]);
    setTitle(undefined);

    // Animate progress bar
    if (order) {
      const timer = setTimeout(() => {
        setProgress(Math.round((order.qtyProcessed / order.qtyTarget) * 100));
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [order, setBreadcrumb, setTitle]);

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <h1 className="font-sans text-display-lg font-bold text-on-surface">
          Order Not Found
        </h1>
        <p className="mt-2 text-on-surface-variant">
          The order #{orderId} could not be found.
        </p>
      </div>
    );
  }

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

      {/* Bento Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Summary of Order (2 cols) */}
        <div className="lg:col-span-2 rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
          <div className="mb-6 flex items-center justify-between border-b border-surface-variant pb-4">
            <h2 className="flex items-center gap-2 font-sans text-title-sm text-on-surface">
              Summary of Order
            </h2>
            <Button
              variant="outline"
              className="font-mono text-label-mono"
            >
              Edit Details
            </Button>
          </div>

          {/* Stat tiles */}
          <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            <StatTile label="TARGET QTY" value="10,000" unit="units" />
            <StatTile label="PROCESSED" value="6,820" unit="units" />
            <StatTile label="DEFECT RATE" value="1.2" unit="%" />
            <StatTile label="EST. COMPLETION" value="14:30" unit="Today" />
          </div>

          {/* Requirements & Classes */}
          <h3 className="mb-3 font-mono text-label-mono text-on-surface-variant">
            REQUIREMENTS &amp; CLASSES
          </h3>
          <div className="space-y-3">
            {order.classes?.map((cls) => {
              const cfg = classConfig[cls.classKey];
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
                      <p className="font-sans text-title-sm leading-tight text-on-surface">
                        {cls.name}
                      </p>
                      <p className="mt-1 font-mono text-label-mono text-on-surface-variant">
                        Weight tolerance: {cls.tolerance}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-sans text-body-base font-semibold text-on-surface">
                      {cls.range}
                    </p>
                    <p
                      className="font-mono text-label-mono"
                      style={{ color: cfg.hex }}
                    >
                      Target: {cls.target.toLocaleString()}
                    </p>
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
              <button className="rounded border border-transparent p-1.5 text-on-surface-variant transition-all hover:border-outline-variant hover:bg-surface-container-low">
                <Filter size={20} />
              </button>
              <button className="rounded border border-transparent p-1.5 text-on-surface-variant transition-all hover:border-outline-variant hover:bg-surface-container-low">
                <Download size={20} />
              </button>
            </div>
          </div>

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
                {orderActivities.map((activity, i) => (
                  <tr
                    key={i}
                    className="transition-colors hover:bg-surface"
                  >
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-label-mono text-on-surface-variant">
                      {activity.time}
                    </td>
                    <td className="px-4 py-3">
                      <EventChip
                        event={activity.event}
                        tone={activity.tone}
                      />
                    </td>
                    <td className="px-4 py-3 font-sans text-body-base text-on-surface">
                      {activity.details}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right font-mono text-label-mono text-on-surface-variant">
                      {activity.operator}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
