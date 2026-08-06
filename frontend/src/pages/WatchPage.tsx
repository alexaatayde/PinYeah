import { useEffect, useState, useCallback, useRef } from "react";

function shallowEq(a: Record<string, unknown>, b: Record<string, unknown>) {
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const k of keys) {
    if (a[k] !== b[k]) return false;
  }
  return true;
}
import { Radio } from "lucide-react";
import StatTile from "@/components/shared/StatTile";
import ConveyorModel from "@/components/watch/ConveyorModel";
import { api } from "@/lib/api";
import { classConfig } from "@/lib/classes";
import { usePageContext } from "@/lib/pageContext";
import type { ClassKey } from "@/types";

interface WatchState {
  weight_threshold?: string;
  class_a?: string;
  class_b?: string;
  class_c?: string;
  max_conveyor_speed?: string;
  a_current_weight?: string;
  b_current_weight?: string;
  c_current_weight?: string;
  a_counter?: string;
  b_counter?: string;
  c_counter?: string;
  a_bin_weight?: string;
  b_bin_weight?: string;
  c_bin_weight?: string;
  entry_counter?: string;
  reading?: Record<string, unknown>;
}

const LANES = [
  { key: "A" as ClassKey, weightKey: "a_current_weight", counterKey: "a_counter", binKey: "a_bin_weight" },
  { key: "B" as ClassKey, weightKey: "b_current_weight", counterKey: "b_counter", binKey: "b_bin_weight" },
  { key: "C" as ClassKey, weightKey: "c_current_weight", counterKey: "c_counter", binKey: "c_bin_weight" },
] as const;

export default function WatchPage() {
  const { setTitle } = usePageContext();
  const [data, setData] = useState<WatchState>({});
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [stageWidth, setStageWidth] = useState(800);

  useEffect(() => {
    setTitle("Watch");
  }, [setTitle]);

  // Track container width for Konva stage
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      if (entry) setStageWidth(entry.contentRect.width);
    });
    ro.observe(el);
    setStageWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const prevRef = useRef<WatchState>({});

  const fetchData = useCallback(async () => {
    try {
      const state = await api<WatchState>("/watch");
      if (!shallowEq(state as Record<string, unknown>, prevRef.current as Record<string, unknown>)) {
        prevRef.current = state;
        setData(state);
      }
      setLastUpdated(new Date());
    } catch {
      // keep stale data visible
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 2000);
    return () => clearInterval(interval);
  }, [fetchData]);

  const speed = parseFloat(data.max_conveyor_speed ?? "0");

  return (
    <div ref={containerRef} className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-sans text-display-lg font-bold text-on-surface">
            Watch
          </h1>
          <p className="mt-1 font-mono text-label-mono text-on-surface-variant">
            Live MQTT telemetry
            {lastUpdated && ` • Updated ${lastUpdated.toLocaleTimeString()}`}
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest px-4 py-2">
          <Radio size={16} className="animate-pulse text-class-a" />
          <span className="font-mono text-label-mono text-on-surface-variant">
            LIVE
          </span>
        </div>
      </div>

      {/* Conveyor Model */}
      <ConveyorModel data={data} width={stageWidth} />

      {/* Weight Thresholds */}
      <section>
        <h2 className="mb-4 font-mono text-label-mono uppercase tracking-wider text-on-surface-variant">
          Parameters
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <StatTile label="WEIGHT THRESHOLD" value={data.weight_threshold ?? "—"} unit="g" />
          <StatTile label="CLASS A ≤" value={data.class_a ?? "—"} unit="g" />
          <StatTile label="CLASS B ≤" value={data.class_b ?? "—"} unit="g" />
          <StatTile label="CLASS C ≤" value={data.class_c ?? "—"} unit="g" />
        </div>
      </section>

      {/* Live Weights per Lane */}
      <section>
        <h2 className="mb-4 font-mono text-label-mono uppercase tracking-wider text-on-surface-variant">
          Current Weights
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {LANES.map(({ key, weightKey }) => {
            const cfg = classConfig[key];
            const val = data[weightKey as keyof WatchState] ?? "—";
            return (
              <div
                key={key}
                className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-sm"
                style={{ borderLeftWidth: 4, borderLeftColor: cfg.hex }}
              >
                <p className="mb-2 font-mono text-label-mono text-on-surface-variant">
                  LANE {key}
                </p>
                <p className="font-sans text-display-md font-bold text-on-surface">
                  {typeof val === "string" ? val : String(val)}
                  <span className="ml-1 font-sans text-body-base font-normal text-on-surface-variant">
                    g
                  </span>
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bin Weights */}
      <section>
        <h2 className="mb-4 font-mono text-label-mono uppercase tracking-wider text-on-surface-variant">
          Bin Weights
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {LANES.map(({ key, binKey }) => {
            const cfg = classConfig[key];
            const val = data[binKey as keyof WatchState] ?? "—";
            return (
              <div
                key={key}
                className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-sm"
                style={{ borderLeftWidth: 4, borderLeftColor: cfg.hex }}
              >
                <p className="mb-2 font-mono text-label-mono text-on-surface-variant">
                  BIN {key}
                </p>
                <p className="font-sans text-display-md font-bold text-on-surface">
                  {typeof val === "string" ? val : String(val)}
                  <span className="ml-1 font-sans text-body-base font-normal text-on-surface-variant">
                    g
                  </span>
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Counters */}
      <section>
        <h2 className="mb-4 font-mono text-label-mono uppercase tracking-wider text-on-surface-variant">
          Counters
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <StatTile label="ENTRY" value={data.entry_counter ?? "—"} unit="pcs" />
          {LANES.map(({ key, counterKey }) => (
            <StatTile
              key={key}
              label={`CLASS ${key}`}
              value={data[counterKey as keyof WatchState]?.toString() ?? "—"}
              unit="pcs"
            />
          ))}
        </div>
      </section>

      {/* Conveyor */}
      <section>
        <h2 className="mb-4 font-mono text-label-mono uppercase tracking-wider text-on-surface-variant">
          Conveyor
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <StatTile label="SPEED" value={speed.toFixed(1)} unit="m/s" />
        </div>
      </section>

      {/* Latest Reading */}
      <section>
        <h2 className="mb-4 font-mono text-label-mono uppercase tracking-wider text-on-surface-variant">
          Latest Reading
        </h2>
        <div className="overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-sm">
          {data.reading ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {Object.entries(data.reading).map(([k, v]) => (
                <div key={k}>
                  <p className="font-mono text-label-mono text-on-surface-variant">
                    {k}
                  </p>
                  <p className="font-sans text-body-base font-medium text-on-surface">
                    {typeof v === "object" ? JSON.stringify(v) : String(v)}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="font-mono text-label-mono text-on-surface-variant">
              Waiting for data/reading…
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
