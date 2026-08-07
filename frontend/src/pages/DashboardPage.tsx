import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Info, X, Package, Activity, AlertTriangle, Gauge, Radio } from "lucide-react";
import DashboardOrderCard from "@/components/dashboard/DashboardOrderCard";
import { api } from "@/lib/api";
import { usePageContext } from "@/lib/pageContext";
import { useLogStream } from "@/lib/logStore";
import { useWatch } from "@/lib/useWatch";
import { classConfig, classWeightRanges } from "@/lib/classes";
import type { Order, ClassKey } from "@/types";

interface LiveStation {
  id: string;
  deviceId: string;
  name: string;
  classKey: ClassKey;
  currentWeight: number;
  processed: number;
  status: "operational" | "idle" | "broken";
  sensorHealth: string;
  lastEventTime: string;
}

function buildStations(watch: ReturnType<typeof useWatch>["state"]): LiveStation[] {
  const ts = new Date().toLocaleTimeString();
  const aw = Number(watch.a_current_weight ?? 0);
  const bw = Number(watch.b_current_weight ?? 0);
  const cw = Number(watch.c_current_weight ?? 0);
  const aDead = watch["device_A/death"] === true || watch["device_A/death"] === "true";
  const bDead = watch["device_B/death"] === true || watch["device_B/death"] === "true";
  const cDead = watch["device_C/death"] === true || watch["device_C/death"] === "true";
  return [
    {
      id: "Station 1", deviceId: "device_A", name: "Conveyor Line A", classKey: "A",
      currentWeight: aw,
      processed: watch.a_counter ?? 0,
      status: aDead ? "broken" : (aw > 0 ? "operational" : "idle"),
      sensorHealth: aDead ? "WARN" : "OK",
      lastEventTime: ts,
    },
    {
      id: "Station 2", deviceId: "device_B", name: "Conveyor Line B", classKey: "B",
      currentWeight: bw,
      processed: watch.b_counter ?? 0,
      status: bDead ? "broken" : (bw > 0 ? "operational" : "idle"),
      sensorHealth: bDead ? "WARN" : "OK",
      lastEventTime: ts,
    },
    {
      id: "Station 3", deviceId: "device_C", name: "Conveyor Line C", classKey: "C",
      currentWeight: cw,
      processed: watch.c_counter ?? 0,
      status: cDead ? "broken" : (cw > 0 ? "operational" : "idle"),
      sensorHealth: cDead ? "WARN" : "OK",
      lastEventTime: ts,
    },
  ];
}

export default function DashboardPage() {
  const [alertVisible, setAlertVisible] = useState(true);
  const [orders, setOrders] = useState<Order[]>([]);
  const { setTitle, setLogs } = usePageContext();
  const { dashboardLogs } = useLogStream();
  const { state: watch } = useWatch(2000);

  useEffect(() => {
    setTitle(undefined);
  }, [setTitle]);

  useEffect(() => {
    api<Order[]>("/orders").then(setOrders).catch(() => {});
  }, []);

  const stations = useMemo(() => buildStations(watch), [watch]);
  const conveyorStopped = watch.conveyor_stopped === true || watch.conveyor_stopped === "true";

  const handleStartConveyor = async () => {
    await api("/conveyor/start", { method: "POST" }).catch(() => {});
  };
  const handleStopConveyor = async () => {
    await api("/conveyor/stop", { method: "POST" }).catch(() => {});
  };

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

      {/* Latest Reading — live from MQTT */}
      {watch.reading && (
        <div className="mb-8 overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest shadow-sm">
          <div className="flex items-center gap-3 border-b border-outline-variant/50 px-5 py-3">
            <Radio size={16} className="text-class-a animate-pulse" />
            <span className="font-mono text-label-mono font-semibold text-on-surface-variant">
              LATEST READING
            </span>
            <span className="ml-auto font-mono text-label-mono text-on-surface-variant/60">
              {watch.reading.timestamp?.slice(-8) ?? "—"}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-6 px-5 py-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-label-mono text-on-surface-variant">Device</span>
              <span className="font-mono text-label-mono font-bold text-on-surface">
                {watch.reading.device_id ?? "—"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-label-mono text-on-surface-variant">Weight</span>
              <span className="font-sans text-title-sm font-bold text-on-surface">
                {Math.round((watch.reading.weight ?? 0) / 100)} g
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-label-mono text-on-surface-variant">Class</span>
              {watch.reading.weight_class && classConfig[watch.reading.weight_class as keyof typeof classConfig] ? (
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-label-mono font-bold"
                  style={{
                    backgroundColor: classConfig[watch.reading.weight_class as keyof typeof classConfig].hex + "20",
                    color: classConfig[watch.reading.weight_class as keyof typeof classConfig].hex,
                  }}
                >
                  <span
                    className="inline-block h-2 w-2 rounded-full"
                    style={{ backgroundColor: classConfig[watch.reading.weight_class as keyof typeof classConfig].hex }}
                  />
                  CLASS {watch.reading.weight_class}
                </span>
              ) : (
                <span className="font-mono text-label-mono text-on-surface-variant">—</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-label-mono text-on-surface-variant">Sensor</span>
              <span className={`font-mono text-label-mono font-bold ${
                watch.reading.sensor_status === "WARN" ? "text-class-b" : "text-class-a"
              }`}>
                {watch.reading.sensor_status ?? "—"}
              </span>
            </div>
          </div>
        </div>
      )}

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

      {/* Conveyor controls */}
      <section>
        <div className="mb-4 flex items-center gap-3">
          <button
            onClick={handleStartConveyor}
            className="rounded-lg bg-primary px-5 py-2 font-mono text-label-mono font-bold text-on-primary hover:bg-primary/90 transition-colors"
          >
            ▶ Start Conveyor
          </button>
          <button
            onClick={handleStopConveyor}
            className="rounded-lg border border-error bg-error/10 px-5 py-2 font-mono text-label-mono font-bold text-error hover:bg-error/20 transition-colors"
          >
            ◼ Stop Conveyor
          </button>
        </div>
      </section>

      {/* Conveyor stopped alert */}
      {conveyorStopped && (
        <div className="rounded-lg border border-error/30 bg-error/5 p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <AlertTriangle size={28} className="text-error" />
            <div>
              <h3 className="font-sans text-title-sm font-bold text-error">Conveyor Stopped</h3>
              <p className="font-mono text-label-mono text-on-surface-variant mt-1">
                Overfeeding detected — conveyor has been halted. Resolve crate capacity then restart.
              </p>
            </div>
          </div>
          <button
            onClick={handleStartConveyor}
            className="shrink-0 rounded-lg bg-primary px-6 py-3 font-mono text-label-mono font-bold text-on-primary hover:bg-primary/90 transition-colors"
          >
            Restart Conveyor
          </button>
        </div>
      )}

      {/* Conveyor Stations — live from MQTT */}
      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="font-sans text-display-lg font-bold text-on-surface">
            Conveyor Stations
          </h2>
          <span className="font-mono text-label-mono text-on-surface-variant">
            live &middot; updating every 2s
          </span>
          <Link
            to="/processing-logs"
            className="font-mono text-label-mono text-on-surface-variant transition-colors hover:text-on-surface"
          >
            view processing logs &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {stations.map((station) => {
            const cfg = classConfig[station.classKey];
            const range = classWeightRanges[station.classKey];

            return (
              <div
                key={station.id}
                className="relative overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-sm transition-colors hover:border-outline"
              >
                {/* Top color strip */}
                <div
                  className="absolute top-0 left-0 h-1 w-full"
                  style={{ backgroundColor: cfg.hex }}
                />

                {/* Header */}
                <div className="mb-4 flex items-start justify-between">
                  <div>
                    <h3 className="font-sans text-title-sm font-semibold text-on-surface">
                      {station.name}
                    </h3>
                    <p className="mt-0.5 font-mono text-label-mono text-on-surface-variant">
                      {station.id} &middot; {station.deviceId}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-label-mono ${
                      station.status === "broken"
                        ? "border-error/30 bg-error/5 text-error"
                        : station.status === "operational"
                          ? "border-class-a/30 bg-class-a/5 text-class-a"
                          : "border-outline-variant bg-surface-container text-on-surface-variant"
                    }`}
                  >
                    <Gauge size={14} />
                    {station.status === "broken" ? "Broken" : station.status === "operational" ? "Live" : "Idle"}
                  </span>
                </div>

                {/* Current reading */}
                <div className="mb-4 rounded-lg bg-surface p-4 text-center">
                  <p className="font-mono text-label-mono text-on-surface-variant">
                    Current Weight
                  </p>
                  <p className="mt-1 font-sans text-headline-md font-bold text-on-surface">
                    {station.currentWeight} g
                  </p>
                  <p className="mt-0.5 font-mono text-label-mono" style={{ color: cfg.hex }}>
                    {cfg.label} &middot; {range.label}
                  </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="font-mono text-label-mono text-on-surface-variant">
                      Processed
                    </p>
                    <p className="font-sans text-title-sm font-semibold text-on-surface">
                      {station.processed}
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
