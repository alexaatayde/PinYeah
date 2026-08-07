import { useEffect, useRef, useState, useCallback } from "react";
import Two from "two.js";
import { useWatch, type WatchState } from "@/lib/useWatch";
import { usePageContext } from "@/lib/pageContext";

/* ── Color helpers ─────────────────────────────────────────────────────── */

function lerpColor(a: number[], b: number[], t: number): string {
  const c = Math.max(0, Math.min(1, t));
  const r = Math.round(a[0] + (b[0] - a[0]) * c);
  const g = Math.round(a[1] + (b[1] - a[1]) * c);
  const bl = Math.round(a[2] + (b[2] - a[2]) * c);
  return `rgb(${r},${g},${bl})`;
}

/** Neutral cool-gray → warning amber → danger red (3-stop) */
function metricColor(t: number): string {
  const c = Math.max(0, Math.min(1, t));
  if (c < 0.5) return lerpColor([100, 116, 139], [245, 158, 11], c * 2);
  return lerpColor([245, 158, 11], [239, 68, 68], (c - 0.5) * 2);
}

function ratio(val: number | undefined, max: number | undefined): number {
  if (val == null || max == null || max <= 0) return 0;
  return Math.max(0, Math.min(1, val / max));
}

/* ── Constants ─────────────────────────────────────────────────────────── */

const CONVEYOR_SPEED_MAX = 10;
const CLASS_COLORS: Record<string, string> = { A: "#10b981", B: "#f59e0b", C: "#3b82f6" };

/* ── Component ─────────────────────────────────────────────────────────── */

export default function WatchPage() {
  const { setTitle, setLogs } = usePageContext();
  const { state } = useWatch(2000);

  const containerRef = useRef<HTMLDivElement>(null);
  const twoRef = useRef<Two | null>(null);
  const sceneRef = useRef<SceneElements | null>(null);
  const frameRef = useRef(0);
  const [dimensions, setDimensions] = useState({ w: 900, h: 540 });
  useEffect(() => { setTitle("Watch"); }, [setTitle]);

  /* ── Resize ────────────────────────────────────────────────────────── */
  const handleResize = useCallback(() => {
    if (!containerRef.current) return;
    const w = containerRef.current.clientWidth;
    const h = Math.max(440, Math.min(620, w * 0.58));
    setDimensions({ w, h });
  }, []);

  useEffect(() => {
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [handleResize]);

  /* ── Two.js init + animation loop ───────────────────────────────────── */
  useEffect(() => {
    if (!containerRef.current) return;
    const { w, h } = dimensions;

    const two = new Two({ width: w, height: h, type: Two.Types.svg }).appendTo(
      containerRef.current
    );
    twoRef.current = two;
    sceneRef.current = buildScene(two, w, h);

    two.bind("update", (fc: number) => {
      frameRef.current = fc;
      if (sceneRef.current) animateScene(sceneRef.current, fc);
    });
    two.play();

    return () => {
      two.unbind("update");
      two.pause();
      const el = containerRef.current;
      if (el) while (el.firstChild) el.removeChild(el.firstChild);
      twoRef.current = null;
      sceneRef.current = null;
    };
  }, [dimensions]);

  /* ── Data updates ───────────────────────────────────────────────────── */
  useEffect(() => {
    const s = sceneRef.current;
    const t = twoRef.current;
    if (!s || !t) return;
    applyDataUpdates(s, state);
    t.update();
  }, [state]);

  /* ── Right panel ────────────────────────────────────────────────────── */
  useEffect(() => {
    setLogs(buildWeighLogs(state));
  }, [state, setLogs]);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-sans text-display-lg font-bold text-on-surface">
            Live Conveyor Watch
          </h1>
          <p className="mt-1 text-on-surface-variant">
            Real-time visualization of the sorting line — C → B → A
          </p>
        </div>
        <div className="flex flex-wrap gap-3 font-mono text-label-mono">
          <StatPill label="Entry" value={state.entry_counter} />
          <StatPill label="A" value={state.a_counter} color="#10b981" />
          <StatPill label="B" value={state.b_counter} color="#f59e0b" />
          <StatPill label="C" value={state.c_counter} color="#3b82f6" />
          <StatPill label={state.active ? "Running" : "Stopped"} value={undefined} color={state.active ? "#10b981" : "#ef4444"} />
          <StatPill label="Max Bin Qty" value={state.max_bin_quantity as number} />
          <StatPill label="Speed" value={`${((state.conveyor_speed_fraction as number ?? 0) * 100).toFixed(0)}%`} />
        </div>
      </div>

      <div
        ref={containerRef}
        className="w-full overflow-hidden rounded-xl border border-outline-variant shadow-sm"
        style={{ background: "#0f172a" }}
      />

      {/* Diagnostic panel */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-label-mono">
        <Panel title="Scale States">
          <Row label="A" value={String(state.scale_a_state ?? "—")} />
          <Row label="B" value={String(state.scale_b_state ?? "—")} />
          <Row label="C" value={String(state.scale_c_state ?? "—")} />
        </Panel>
        <Panel title="Thresholds">
          <Row label="Min Weight" value={`${state.min_weight ?? 0} g`} />
          <Row label="Stability Δ" value={String(state.stability_delta ?? "—")} />
          <Row label="Max Bin Wt" value={`${Number(state.max_avg_bin_weight ?? 0) / 1000} kg`} />
          <Row label="Trig Wt" value={String(state.weight_threshold ?? "—")} />
        </Panel>
        <Panel title="Debounce">
          <Row label="A below" value={String(state.a_below_count ?? "—")} />
          <Row label="B below" value={String(state.b_below_count ?? "—")} />
          <Row label="C below" value={String(state.c_below_count ?? "—")} />
        </Panel>
        <Panel title="Prev Weights">
          <Row label="A prev" value={`${state.scale_a_prev ?? 0} g`} />
          <Row label="B prev" value={`${state.scale_b_prev ?? 0} g`} />
          <Row label="C prev" value={`${state.scale_c_prev ?? 0} g`} />
        </Panel>
      </div>
    </div>
  );
}

/* ── Stat pill ─────────────────────────────────────────────────────────── */

function StatPill({ label, value, color }: { label: string; value?: number; color?: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface px-3 py-1"
      style={color ? { borderColor: color } : undefined}
    >
      <span className="text-on-surface-variant">{label}</span>
      <span className="font-bold text-on-surface">{value ?? "—"}</span>
    </span>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-3">
      <h4 className="mb-2 font-mono text-[10px] text-on-surface-variant uppercase tracking-wider">{title}</h4>
      <div className="space-y-1">{children}</div>
    </div>
  );
}

function Row({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-on-surface-variant">{label}</span>
      <span className="text-on-surface font-bold">{value ?? "—"}</span>
    </div>
  );
}

/* ── Scene types ───────────────────────────────────────────────────────── */

interface StationElems {
  glow: Two.Circle;
  scale: Two.Circle;
  scaleInner: Two.Circle;
  scaleLabel: Two.Text;
  weightLabel: Two.Text;
  dropLine: Two.Line;
  bin: Two.RoundedRectangle;
  binFill: Two.RoundedRectangle;
  binLabel: Two.Text;
  binWeightLabel: Two.Text;
  classBadge: Two.RoundedRectangle;
  classBadgeText: Two.Text;
  rollers: Two.Circle[];
}

interface SceneElements {
  stations: { C: StationElems; B: StationElems; A: StationElems };
  belt: Two.RoundedRectangle;
  beltTop: Two.RoundedRectangle;
  beltRollers: Two.Circle[];
  entryArrow: Two.Path;
  exitArrow: Two.Path;
  speedLabel: Two.Text;
  entryLabel: Two.Text;
  exitLabel: Two.Text;
  gridLines: Two.Line[];
  diffuserDot: Two.Circle;
  diffuserLabel: Two.Text;
}

/* ── Build scene ───────────────────────────────────────────────────────── */

function buildScene(two: Two, w: number, h: number): SceneElements {
  const cx = w / 2;
  const beltY = h * 0.42;
  const beltH = 18;
  const beltW = w * 0.68;
  const beltRadius = beltH / 2;

  const spacing = w * 0.235;
  const xA = cx - spacing;
  const xB = cx;
  const xC = cx + spacing;

  const scaleY = beltY - 74;
  const scaleR = 28;
  const binY = beltY + beltH / 2 + 20;
  const binW = 100;
  const binH = 58;
  const binRadius = 6;

  /* ── Subtle grid background ───────────────────────────────────────── */
  const gridLines: Two.Line[] = [];
  for (let gx = 0; gx < w; gx += 40) {
    const gl = two.makeLine(gx, 0, gx, h);
    gl.stroke = "rgba(148,163,184,0.04)";
    gl.linewidth = 1;
    gridLines.push(gl);
  }
  for (let gy = 0; gy < h; gy += 40) {
    const gl = two.makeLine(0, gy, w, gy);
    gl.stroke = "rgba(148,163,184,0.04)";
    gl.linewidth = 1;
    gridLines.push(gl);
  }

  /* ── Main conveyor belt ────────────────────────────────────────────── */
  const belt = two.makeRoundedRectangle(cx, beltY, beltW, beltH, beltRadius);
  belt.fill = "#1e293b";
  belt.stroke = "#334155";
  belt.linewidth = 2;

  // Top highlight strip
  const beltTop = two.makeRoundedRectangle(cx, beltY - beltH * 0.2, beltW * 0.96, beltH * 0.35, 3);
  beltTop.fill = "rgba(148,163,184,0.08)";
  beltTop.stroke = "transparent";
  beltTop.linewidth = 0;

  // Belt rollers (small circles along the belt)
  const beltRollers: Two.Circle[] = [];
  const rollerCount = Math.floor(beltW / 28);
  for (let i = 0; i < rollerCount; i++) {
    const rx = cx - beltW / 2 + 10 + i * (beltW / rollerCount);
    const roller = two.makeCircle(rx, beltY, beltH * 0.25);
    roller.fill = "rgba(148,163,184,0.12)";
    roller.stroke = "transparent";
    roller.linewidth = 0;
    beltRollers.push(roller);
  }

  /* ── Entry / Exit arrows ───────────────────────────────────────────── */
  const arrowRight = beltW / 2 + 12;
  const entryArrow = makeArrow(two, cx + arrowRight, beltY, "right", "#475569");
  entryArrow.fill = "transparent";
  entryArrow.stroke = "#475569";
  entryArrow.linewidth = 2;

  const exitArrow = makeArrow(two, cx - arrowRight, beltY, "left", "#475569");
  exitArrow.fill = "transparent";
  exitArrow.stroke = "#475569";
  exitArrow.linewidth = 2;

  const entryLabel = two.makeText("ENTRY", cx + arrowRight + 32, beltY - 22, {
    size: 10, family: "monospace", fill: "#64748b", alignment: "center", weight: 700,
  });
  const exitLabel = two.makeText("EXIT", cx - arrowRight - 32, beltY - 22, {
    size: 10, family: "monospace", fill: "#64748b", alignment: "center", weight: 700,
  });

  /* ── Build each station ────────────────────────────────────────────── */
  const stationPositions: { key: "C" | "B" | "A"; x: number; classKey: string }[] = [
    { key: "C", x: xC, classKey: "C" },
    { key: "B", x: xB, classKey: "B" },
    { key: "A", x: xA, classKey: "A" },
  ];

  const stations = {} as Record<string, StationElems>;

  for (const { key, x, classKey } of stationPositions) {
    const color = CLASS_COLORS[classKey];

    // Glow behind scale
    const glow = two.makeCircle(x, scaleY, scaleR + 14);
    glow.fill = "rgba(100,116,139,0.04)";
    glow.stroke = "transparent";
    glow.linewidth = 0;

    // Main scale circle
    const scale = two.makeCircle(x, scaleY, scaleR);
    scale.fill = "#1e293b";
    scale.stroke = "#475569";
    scale.linewidth = 2.5;

    // Inner scale
    const scaleInner = two.makeCircle(x, scaleY, scaleR * 0.6);
    scaleInner.fill = "#64748b";
    scaleInner.stroke = "transparent";
    scaleInner.linewidth = 0;

    // Class badge
    const badge = two.makeRoundedRectangle(x, scaleY - scaleR - 18, 44, 20, 4);
    badge.fill = color + "26";
    badge.stroke = color + "66";
    badge.linewidth = 1;

    const badgeText = two.makeText(`CLASS ${classKey}`, x, scaleY - scaleR - 18, {
      size: 9, family: "monospace", fill: color, alignment: "center", weight: 700,
    });

    // Scale weight label (below scale)
    const scaleLabel = two.makeText("— g", x, scaleY + scaleR + 20, {
      size: 12, family: "monospace", fill: "#94a3b8", alignment: "center", weight: 600,
    });

    // Drop line (dashed connection to belt)
    const dropLine = two.makeLine(x, scaleY + scaleR + 6, x, beltY - beltH / 2);
    dropLine.stroke = "#334155";
    dropLine.linewidth = 1.5;
    dropLine.dashes = [4, 5];

    // Bin (container outline)
    const bin = two.makeRoundedRectangle(x, binY + binH / 2, binW, binH, binRadius);
    bin.fill = "#0f172a";
    bin.stroke = "#334155";
    bin.linewidth = 1.5;

    // Bin fill indicator (inner rect that changes color)
    const binFill = two.makeRoundedRectangle(x, binY + binH / 2, binW - 4, binH - 4, binRadius - 1);
    binFill.fill = "rgba(100,116,139,0.10)";
    binFill.stroke = "transparent";
    binFill.linewidth = 0;

    // Bin label
    const binLabel = two.makeText(`BIN ${classKey}`, x, binY + binH - 10, {
      size: 10, family: "monospace", fill: "#94a3b8", alignment: "center", weight: 600,
    });

    // Bin weight label
    const binWeightLabel = two.makeText("— kg", x, binY - 8, {
      size: 11, family: "monospace", fill: "#cbd5e1", alignment: "center", weight: 700,
    });

    // Rollers under this station
    const rollers: Two.Circle[] = [];
    for (let r = -2; r <= 2; r++) {
      const roll = two.makeCircle(x + r * 8, beltY, 3);
      roll.fill = "rgba(148,163,184,0.18)";
      roll.stroke = "transparent";
      roll.linewidth = 0;
      rollers.push(roll);
    }

    stations[key] = {
      glow, scale, scaleInner, scaleLabel: scaleLabel as Two.Text,
      weightLabel: scaleLabel as Two.Text,
      dropLine, bin, binFill, binLabel, binWeightLabel,
      classBadge: badge, classBadgeText: badgeText,
      rollers,
    };
  }

  // Speed indicator
  const speedLabel = two.makeText("CONVEYOR  0.0 m/s", cx, beltY + beltH / 2 + 22, {
    size: 11, family: "monospace", fill: "#64748b", alignment: "center", weight: 600,
  });
  const speedBg = two.makeRoundedRectangle(cx, beltY + beltH / 2 + 22, 180, 22, 4);
  speedBg.fill = "rgba(30,41,59,0.6)";
  speedBg.stroke = "#334155";
  speedBg.linewidth = 1;

  // Entry diffuser indicator
  const diffuserDot = two.makeCircle(cx + arrowRight + 34, beltY + 12, 5);
  diffuserDot.fill = "#64748b";
  diffuserDot.stroke = "transparent";
  diffuserDot.linewidth = 0;

  const diffuserLabel = two.makeText("DIFFUSER", cx + arrowRight + 34, beltY + 30, {
    size: 8, family: "monospace", fill: "#64748b", alignment: "center", weight: 600,
  });

  return {
    stations: stations as { C: StationElems; B: StationElems; A: StationElems },
    belt, beltTop, beltRollers,
    entryArrow, exitArrow,
    speedLabel,
    entryLabel, exitLabel,
    gridLines,
    diffuserDot, diffuserLabel,
  };
}

/* ── Arrow helper ──────────────────────────────────────────────────────── */

function makeArrow(two: Two, x: number, y: number, dir: "left" | "right", color: string): Two.Path {
  const sign = dir === "right" ? 1 : -1;
  const size = 14;
  const vertices = [
    new Two.Anchor(x - sign * size, y - size * 0.35),
    new Two.Anchor(x + sign * size * 0.3, y - size * 0.35),
    new Two.Anchor(x + sign * size * 0.3, y - size * 0.55),
    new Two.Anchor(x + sign * size * 0.6, y),
    new Two.Anchor(x + sign * size * 0.3, y + size * 0.55),
    new Two.Anchor(x + sign * size * 0.3, y + size * 0.35),
    new Two.Anchor(x - sign * size, y + size * 0.35),
  ];
  const path = two.makePath(vertices, true);
  return path;
}

/* ── Animation loop ────────────────────────────────────────────────────── */

function animateScene(s: SceneElements, fc: number) {
  // Subtle pulse on scale glows (each station offset by phase)
  const keys: Array<"C" | "B" | "A"> = ["C", "B", "A"];
  keys.forEach((k, i) => {
    const phase = (fc * 0.03 + i * 2) % (Math.PI * 2);
    const pulse = 0.5 + 0.5 * Math.sin(phase);
    const a = 0.02 + pulse * 0.08;
    s.stations[k].glow.fill = `rgba(100,116,139,${a.toFixed(3)})`;

    // Subtle roller motion
    s.stations[k].rollers.forEach((r, ri) => {
      r.position.x += Math.sin(fc * 0.05 + ri) * 0.08;
    });
  });

  // Belt roller micro-motion
  s.beltRollers.forEach((r, i) => {
    r.position.x += Math.sin(fc * 0.04 + i * 0.7) * 0.06;
  });
}

/* ── Data updater ──────────────────────────────────────────────────────── */

function applyDataUpdates(
  s: SceneElements,
  state: WatchState,
  _binMaxRef?: React.MutableRefObject<number>
) {
  // Bin quantity max from simulator
  const binCap = (state.max_bin_quantity as number) ?? 10;

  const fmtG = (v?: number) => (v != null ? `${v.toFixed(0)} g` : "— g");
  const fmtQty = (v?: number) => (v != null ? `${v}` : "—");

  // Class C
  const tC = ratio(state.c_current_weight, state.class_c);
  const binTC = ratio(state.c_bin_quantity as number, binCap);
  s.stations.C.scaleInner.fill = metricColor(tC);
  s.stations.C.glow.fill = `rgba(${glowRgb(tC)},${(0.03 + tC * 0.10).toFixed(3)})`;
  (s.stations.C.scaleLabel as Two.Text).value = fmtG(state.c_current_weight);
  s.stations.C.binFill.fill = metricColor(binTC * 0.7);
  (s.stations.C.binWeightLabel as Two.Text).value = fmtQty(state.c_bin_quantity as number);

  // Class B
  const tB = ratio(state.b_current_weight, state.class_b);
  const binTB = ratio(state.b_bin_quantity as number, binCap);
  s.stations.B.scaleInner.fill = metricColor(tB);
  s.stations.B.glow.fill = `rgba(${glowRgb(tB)},${(0.03 + tB * 0.10).toFixed(3)})`;
  (s.stations.B.scaleLabel as Two.Text).value = fmtG(state.b_current_weight);
  s.stations.B.binFill.fill = metricColor(binTB * 0.7);
  (s.stations.B.binWeightLabel as Two.Text).value = fmtQty(state.b_bin_quantity as number);

  // Class A
  const tA = ratio(state.a_current_weight, state.class_a);
  const binTA = ratio(state.a_bin_quantity as number, binCap);
  s.stations.A.scaleInner.fill = metricColor(tA);
  s.stations.A.glow.fill = `rgba(${glowRgb(tA)},${(0.03 + tA * 0.10).toFixed(3)})`;
  (s.stations.A.scaleLabel as Two.Text).value = fmtG(state.a_current_weight);
  s.stations.A.binFill.fill = metricColor(binTA * 0.7);
  (s.stations.A.binWeightLabel as Two.Text).value = fmtQty(state.a_bin_quantity as number);

  // Conveyor speed — 0 = red (stopped), max = neutral.
  // Actual operating speed = max_speed × speed_fraction
  const maxSpeed = state.max_conveyor_speed as number ?? 0;
  const frac = state.conveyor_speed_fraction as number ?? 0;
  const speedRaw = maxSpeed * frac * 5; // scale ×5 so normal speed isn't red
  const speedT = ratio(speedRaw, CONVEYOR_SPEED_MAX);
  const dangerT = 1 - speedT; // reversed: 0=safe, 1=danger
  const speedColor = metricColor(dangerT);
  s.belt.stroke = speedColor;
  s.belt.linewidth = dangerT > 0.4 ? 3 : 2;
  (s.speedLabel as Two.Text).value = `CONVEYOR  ${(maxSpeed * frac).toFixed(1)} m/s`;
  (s.speedLabel as Two.Text).fill = speedColor;

  // Entry diffuser
  s.diffuserDot.fill = state.entry_diffuser ? "#10b981" : "#475569";

  // Belt top strip tint
  s.beltTop.fill = `rgba(${dangerT > 0.5 ? "239,68,68" : "148,163,184"},${(0.04 + dangerT * 0.08).toFixed(3)})`;

  // Belt color tint
  const beltBase = lerpColor([30, 41, 59], [69, 26, 26], dangerT * 0.5);
  s.belt.fill = beltBase;
}

function glowRgb(t: number): string {
  const c = Math.max(0, Math.min(1, t));
  if (c < 0.5) return "100,116,139";
  if (c < 0.85) return "245,158,11";
  return "239,68,68";
}

/* ── Weigh logs ────────────────────────────────────────────────────────── */

function buildWeighLogs(state: WatchState) {
  const logs: Array<{
    id: number; grams: number; classKey: string; time: string;
    company?: string; source?: string;
  }> = [];
  if (state.a_current_weight != null)
    logs.push({ id: 1, grams: state.a_current_weight, classKey: "A", time: now(), company: "Scale A", source: "watch" });
  if (state.b_current_weight != null)
    logs.push({ id: 2, grams: state.b_current_weight, classKey: "B", time: now(), company: "Scale B", source: "watch" });
  if (state.c_current_weight != null)
    logs.push({ id: 3, grams: state.c_current_weight, classKey: "C", time: now(), company: "Scale C", source: "watch" });
  if (state.reading)
    logs.push({ id: 4, grams: state.reading.weight ?? 0, classKey: state.reading.weight_class ?? "system", time: state.reading.timestamp?.slice(-8) ?? now(), company: state.reading.device_id ?? "sensor", source: "reading" });
  return logs;
}

function now() { return new Date().toISOString().slice(11, 19); }
