import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Info, X, Package, Activity, AlertTriangle, Gauge, ArrowRight } from "lucide-react";
import DashboardOrderCard from "@/components/dashboard/DashboardOrderCard";
import DeviceCard from "@/components/dashboard/DeviceCard";
import { api } from "@/lib/api";
import { usePageContext } from "@/lib/pageContext";
import { useLogStream } from "@/lib/logStore";
import { useWatch } from "@/lib/useWatch";
import { classConfig, classWeightRanges } from "@/lib/classes";
import type { Order, DeviceReading, ConveyorStation } from "@/types";

export default function DashboardPage() {
  const [alertVisible, setAlertVisible] = useState(true);
  const [orders, setOrders] = useState<Order[]>([]);
  const [stations, setStations] = useState<ConveyorStation[]>([]);
  const { setTitle, setLogs } = usePageContext();
  const { dashboardLogs } = useLogStream();
  const { state: watch } = useWatch(2000);

  useEffect(() => {
    setTitle(undefined);
  }, [setTitle]);

  useEffect(() => {
    api<Order[]>("/orders").then(setOrders).catch(() => {});
    api<ConveyorStation[]>("/conveyor-stations").then(setStations).catch(() => {});
  }, []);

  // Build live device readings from watch state
  const devices: DeviceReading[] = useMemo(() => {
    const ts = new Date().toLocaleTimeString();
    return [
      { id: "DEV-A-01", classKey: "A", grams: watch.a_current_weight ?? 0, timestamp: ts },
      { id: "DEV-B-44", classKey: "B", grams: watch.b_current_weight ?? 0, timestamp: ts },
      { id: "DEV-C-99", classKey: "C", grams: watch.c_current_weight ?? 0, timestamp: ts },
    ];
  }, [watch.a_current_weight, watch.b_current_weight, watch.c_current_weight]);

  // Push dashboard logs (latest 20 FIFO) to the right panel — same stream as SystemLogs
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

  // Quick stats — derived from live orders
  const stats = useMemo(() => {
    const totalOrders = orders.length;
    const activeOrders = orders.filter((o) => o.status !== "pending").length;
    const totalProcessed = orders.reduce((sum, o) => sum + o.qtyProcessed, 0);
    const urgentCount = orders.filter((o) => o.urgent).length;
    return { totalOrders, activeOrders, totalProcessed, urgentCount };
  }, [orders]);

  return (
    <div>
      {/* Pending Order Alert */}
      {alertVisible && (
        <div className="mb-8 flex items-center justify-between rounded-lg border border-outline-variant bg-surface-container-lowest p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <Info size={20} className="text-class-b" />
            <div>
              <span className="font-sans text-body-base font-medium text-on-surface">
                Pending order confirmation
              </span>
              <p className="mt-0.5 font-mono text-label-mono text-on-surface-variant">
                ORD-9021 requires approval before processing can begin.
              </p>
            </div>
          </div>
          <button
            onClick={() => setAlertVisible(false)}
            className="text-on-surface-variant transition-colors hover:text-on-surface"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* Quick Stats Row */}
      <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-4">
          <Package size={20} className="mb-2 text-on-surface-variant" />
          <p className="font-sans text-headline-md font-bold text-on-surface">
            {stats.totalOrders}
          </p>
          <p className="font-mono text-label-mono text-on-surface-variant">
            Total Orders
          </p>
        </div>
        <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-4">
          <Activity size={20} className="mb-2 text-class-a" />
          <p className="font-sans text-headline-md font-bold text-on-surface">
            {stats.activeOrders}
          </p>
          <p className="font-mono text-label-mono text-on-surface-variant">
            Active
          </p>
        </div>
        <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-4">
          <AlertTriangle size={20} className="mb-2 text-class-b" />
          <p className="font-sans text-headline-md font-bold text-on-surface">
            {stats.urgentCount}
          </p>
          <p className="font-mono text-label-mono text-on-surface-variant">
            Urgent
          </p>
        </div>
        <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-4">
          <p className="font-sans text-headline-md font-bold text-on-surface">
            {stats.totalProcessed.toLocaleString()}
          </p>
          <p className="font-mono text-label-mono text-on-surface-variant">
            Units Processed
          </p>
        </div>
      </div>

      {/* Orders Section */}
      <section className="mb-12">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="font-sans text-display-lg font-bold text-on-surface">
            Orders
          </h2>
          <Link
            to="/orders"
            className="font-mono text-label-mono text-on-surface-variant transition-colors hover:text-on-surface"
          >
            view all &rarr;
          </Link>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar snap-x">
          {orders.map((order) => (
            <DashboardOrderCard key={order.id} order={order} />
          ))}
        </div>

        <hr className="mt-8 border-t border-dashed border-outline-variant" />
      </section>

      {/* Devices Section */}
      <section className="mb-12">
        <h2 className="mb-8 font-sans text-display-lg font-bold text-on-surface">
          Devices (live)
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {devices.map((device) => (
            <DeviceCard key={device.id} device={device} />
          ))}
        </div>
      </section>

      {/* Conveyor Stations — Golden Harvest */}
      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="font-sans text-display-lg font-bold text-on-surface">
            Conveyor Stations
          </h2>
          <Link
            to="/processing-logs"
            className="font-mono text-label-mono text-on-surface-variant transition-colors hover:text-on-surface"
          >
            view processing logs &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {stations.map((station) => {
            const cfg = station.currentClass
              ? classConfig[station.currentClass]
              : null;
            const range = station.currentClass
              ? classWeightRanges[station.currentClass]
              : null;

            return (
              <div
                key={station.stationId}
                className="relative overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-sm transition-colors hover:border-outline"
              >
                {/* Top color strip */}
                {cfg && (
                  <div
                    className="absolute top-0 left-0 h-1 w-full"
                    style={{ backgroundColor: cfg.hex }}
                  />
                )}

                {/* Header */}
                <div className="mb-4 flex items-start justify-between">
                  <div>
                    <h3 className="font-sans text-title-sm font-semibold text-on-surface">
                      {station.name}
                    </h3>
                    <p className="mt-0.5 font-mono text-label-mono text-on-surface-variant">
                      {station.stationId}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-label-mono ${
                      station.status === "operational"
                        ? "border-class-a/30 bg-class-a/5 text-class-a"
                        : station.status === "maintenance"
                          ? "border-class-b/30 bg-class-b/5 text-class-b"
                          : "border-outline-variant bg-surface-container text-on-surface-variant"
                    }`}
                  >
                    <Gauge size={14} />
                    {station.status.charAt(0).toUpperCase() + station.status.slice(1)}
                  </span>
                </div>

                {/* Current reading */}
                {station.currentWeight && cfg && (
                  <div className="mb-4 rounded-lg bg-surface p-4 text-center">
                    <p className="font-mono text-label-mono text-on-surface-variant">
                      Current Weight
                    </p>
                    <p className="mt-1 font-sans text-headline-md font-bold text-on-surface">
                      {station.currentWeight} g
                    </p>
                    {range && (
                      <p className="mt-0.5 font-mono text-label-mono" style={{ color: cfg.hex }}>
                        {cfg.label} &middot; {range.label}
                      </p>
                    )}
                  </div>
                )}

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="font-mono text-label-mono text-on-surface-variant">
                      Processed
                    </p>
                    <p className="font-sans text-title-sm font-semibold text-on-surface">
                      {station.pineapplesProcessed}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-label-mono text-on-surface-variant">
                      Sensor
                    </p>
                    <p
                      className={`font-sans text-title-sm font-semibold ${
                        station.sensorHealth === "OK"
                          ? "text-class-a"
                          : station.sensorHealth === "WARN"
                            ? "text-class-b"
                            : "text-on-surface-variant"
                      }`}
                    >
                      {station.sensorHealth}
                    </p>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-4 flex items-center justify-between border-t border-surface-variant pt-3">
                  <span className="font-mono text-label-mono text-on-surface-variant">
                    Last event
                  </span>
                  <span className="font-mono text-label-mono text-on-surface-variant">
                    {station.lastEventTime}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
