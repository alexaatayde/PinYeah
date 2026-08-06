import { useEffect, useRef, useMemo } from "react";
import { Stage, Layer, Rect, Circle, Line, Group, Text } from "react-konva";
import Konva from "konva";
import { classConfig } from "@/lib/classes";
import type { ClassKey } from "@/types";

// ── Types ──

interface WatchState {
  max_conveyor_speed?: string;
  entry_counter?: string;
  a_current_weight?: string;
  b_current_weight?: string;
  c_current_weight?: string;
  a_bin_weight?: string;
  b_bin_weight?: string;
  c_bin_weight?: string;
  a_counter?: string;
  b_counter?: string;
  c_counter?: string;
}

interface Props {
  data: WatchState;
  width?: number;
}

// ── Layout constants ──

const H = 420;
const BELT_Y = 90;
const BELT_H = 16;
const BELT_HALF = BELT_H / 2;
const ROLLER_R = 9;
const ROLLER_SPACING = 40;
const TREAD_W = 20;
const TREAD_GAP = 4;
const DROP_Y = 170;
const BIN_TOP = 210;
const BIN_H = 170;
const BIN_W = 100;

const LANES: { key: ClassKey }[] = [{ key: "A" }, { key: "B" }, { key: "C" }];

// ── Item ──

interface Item {
  id: number;
  x: number;
  lane: number;
  r: number;
  y: number;
  phase: "belt" | "falling" | "binned";
}

// ── Component ──

export default function ConveyorModel({ data, width = 800 }: Props) {
  const offsetRef = useRef(0);
  const itemsRef = useRef<Item[]>([]);
  const nidRef = useRef(0);
  const prevEntryRef = useRef(0);
  const layerRef = useRef<any>(null);
  const animRef = useRef<Konva.Animation | null>(null);

  const speed = parseFloat(data.max_conveyor_speed ?? "0");
  const entry = parseInt(data.entry_counter ?? "0", 10);
  const lw = width / 3;

  // Keep mutable values in refs so the animation loop reads live values without restarting
  const speedRef = useRef(speed);
  speedRef.current = speed;
  const widthRef = useRef(width);
  widthRef.current = width;
  const lwRef = useRef(lw);
  lwRef.current = lw;

  // Spawn items when entry_counter ticks up
  if (entry > prevEntryRef.current && layerRef.current) {
    const n = Math.min(entry - prevEntryRef.current, 4);
    for (let i = 0; i < n; i++) {
      const lane = Math.floor(Math.random() * 3);
      itemsRef.current.push({
        id: nidRef.current++,
        x: lane * lw + lw * 0.25 + Math.random() * lw * 0.5,
        lane,
        r: 6 + Math.random() * 5,
        y: BELT_Y,
        phase: "belt",
      });
    }
    if (itemsRef.current.length > 30) itemsRef.current = itemsRef.current.slice(-20);
    prevEntryRef.current = entry;
  }

  // Animation loop — runs once, reads speed from ref for smooth 60fps
  useEffect(() => {
    const layer = layerRef.current;
    if (!layer || animRef.current) return;

    const anim = new Konva.Animation((frame) => {
      if (!frame) return;
      const dt = (frame.timeDiff ?? 16) / 1000;
      const v = speedRef.current * 70;
      offsetRef.current = (offsetRef.current + v * dt) % ROLLER_SPACING;

      const items = itemsRef.current;
      const w = widthRef.current;
      const laneW = lwRef.current;
      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        if (it.phase === "belt") {
          it.x += v * dt;
          const cx = it.lane * laneW + laneW / 2;
          if (it.x >= cx + 15 && it.x < cx + 70) it.phase = "falling";
          if (it.x > w + 60) items.splice(i, 1);
        } else if (it.phase === "falling") {
          it.y += (BIN_TOP + 24 - it.y) * 5 * dt;
          if (it.y >= BIN_TOP + 20) it.phase = "binned";
        }
      }
      layer.batchDraw();
    });
    animRef.current = anim;
    anim.start();
    return () => {
      anim.stop();
      animRef.current = null;
    };
  }, []); // runs once — speed, width, lw read from refs/closure at anim time

  // Roller positions
  const rollers = useMemo(() => {
    const r: number[] = [];
    for (let x = ROLLER_R + 12; x <= width - ROLLER_R - 12; x += ROLLER_SPACING) r.push(x);
    return r;
  }, [width]);

  // Bin weight helper
  const binGrams = (k: string) =>
    Math.min(parseFloat(((data as any)[`${k}_bin_weight`] ?? "0") as string) || 0, 3000);

  return (
    <div className="overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest">
      <Stage width={width} height={H}>
        <Layer ref={layerRef}>
{/* ── Return belt (faint lower line) ── */}
          <Line
            points={[0, BELT_Y + BELT_HALF + 20, width, BELT_Y + BELT_HALF + 20]}
            stroke="var(--color-outline-variant, #c4c4c4)"
            strokeWidth={2}
            opacity={0.12}
            dash={[4, 8]}
          />

          {/* ── Conveyor belt base ── */}
          <Rect x={0} y={BELT_Y - BELT_HALF} width={width} height={BELT_H} fill="var(--color-outline-variant, #c4c4c4)" opacity={0.12} />
          <Line points={[0, BELT_Y - BELT_HALF, width, BELT_Y - BELT_HALF]} stroke="var(--color-outline-variant, #c4c4c4)" strokeWidth={1} opacity={0.3} />
          <Line points={[0, BELT_Y + BELT_HALF, width, BELT_Y + BELT_HALF]} stroke="var(--color-outline-variant, #c4c4c4)" strokeWidth={1} opacity={0.3} />

          {/* ── Scrolling tread plates ── */}
          {rollers.map((rx) => {
            const sx = ((rx + offsetRef.current) % ((rollers.length + 1) * ROLLER_SPACING));
            const drawX = sx > width + ROLLER_SPACING ? sx - (rollers.length + 1) * ROLLER_SPACING : sx;
            return (
              <Group key={`tread-${rx}`}>
                {/* Tread plate */}
                <Rect
                  x={drawX - TREAD_W / 2}
                  y={BELT_Y - BELT_HALF + 2}
                  width={TREAD_W}
                  height={BELT_H - 4}
                  cornerRadius={3}
                  fill="var(--color-outline-variant, #c4c4c4)"
                  opacity={0.2}
                />
                {/* Chevron on tread */}
                <Line
                  points={[
                    drawX - 4, BELT_Y,
                    drawX, BELT_Y - 4,
                    drawX + 4, BELT_Y,
                  ]}
                  stroke="var(--color-outline-variant, #c4c4c4)"
                  strokeWidth={1.2}
                  opacity={0.35}
                  closed={false}
                />
              </Group>
            );
          })}

          {/* ── Conveyor rollers ── */}
          {rollers.map((rx) => (
            <Group key={`r-${rx}`}>
              <Circle
                x={rx}
                y={BELT_Y - BELT_HALF - 2}
                radius={ROLLER_R * 0.7}
                fill="none"
                stroke="var(--color-outline-variant, #c4c4c4)"
                strokeWidth={1.5}
                opacity={0.45}
              />
              <Circle
                x={rx}
                y={BELT_Y + BELT_HALF + 2}
                radius={ROLLER_R * 0.7}
                fill="none"
                stroke="var(--color-outline-variant, #c4c4c4)"
                strokeWidth={1.5}
                opacity={0.45}
              />
            </Group>
          ))}

          {/* ── Lane dividers ── */}
          {[1, 2].map((i) => (
            <Line
              key={`d-${i}`}
              points={[i * lw, BELT_Y + BELT_H / 2 + 4, i * lw, DROP_Y]}
              stroke="var(--color-outline-variant, #c4c4c4)"
              strokeWidth={1}
              dash={[8, 10]}
              opacity={0.35}
            />
          ))}

          {/* ── Lane headers ── */}
          {LANES.map(({ key }, i) => {
            const c = classConfig[key];
            const wtKey = `${key.toLowerCase()}_current_weight` as keyof WatchState;
            const cntKey = `${key.toLowerCase()}_counter` as keyof WatchState;
            return (
              <Group key={`hdr-${key}`}>
                {/* Lane label */}
                <Text
                  x={i * lw + 14}
                  y={16}
                  text={`LANE ${key}`}
                  fontSize={13}
                  fontFamily="JetBrains Mono, monospace"
                  fontStyle="bold"
                  fill={c.hex}
                />
                {/* Weight + count */}
                <Text
                  x={i * lw + 14}
                  y={34}
                  text={`${data[wtKey] ?? "—"} g  ·  ${data[cntKey] ?? "0"} pcs`}
                  fontSize={11}
                  fontFamily="JetBrains Mono, monospace"
                  fill="var(--color-on-surface-variant, #666)"
                  opacity={0.7}
                />
                {/* Colored lane strip */}
                <Rect
                  x={i * lw + 14}
                  y={52}
                  width={lw - 28}
                  height={3}
                  cornerRadius={1.5}
                  fill={c.hex}
                  opacity={0.35}
                />
              </Group>
            );
          })}

          {/* ── Drop arrows ── */}
          {LANES.map((_, i) => (
            <Line
              key={`arr-${i}`}
              points={[
                i * lw + lw / 2 - 14, DROP_Y - 4,
                i * lw + lw / 2, DROP_Y + 14,
                i * lw + lw / 2 + 14, DROP_Y - 4,
              ]}
              closed
              fill="var(--color-outline-variant, #c4c4c4)"
              opacity={0.2}
            />
          ))}

          {/* ── Bins ── */}
          {LANES.map(({ key }, i) => {
            const c = classConfig[key];
            const bw = binGrams(key);
            const pct = Math.min(bw / 3000, 1);
            const fh = pct * BIN_H;
            const bx = i * lw + lw / 2 - BIN_W / 2;

            return (
              <Group key={`bin-${key}`}>
                {/* Bin shadow / background */}
                <Rect
                  x={bx}
                  y={BIN_TOP}
                  width={BIN_W}
                  height={BIN_H}
                  cornerRadius={8}
                  fill="var(--color-surface-container-highest, #e0e0e0)"
                  opacity={0.5}
                />
                {/* Bin outline */}
                <Rect
                  x={bx}
                  y={BIN_TOP}
                  width={BIN_W}
                  height={BIN_H}
                  cornerRadius={8}
                  stroke={c.hex}
                  strokeWidth={2}
                  opacity={0.6}
                />
                {/* Fill */}
                <Rect
                  x={bx + 4}
                  y={BIN_TOP + BIN_H - fh}
                  width={BIN_W - 8}
                  height={Math.max(fh - 4, 0)}
                  cornerRadius={5}
                  fill={c.hex}
                  opacity={0.22}
                />
                {/* Class badge */}
                <Rect
                  x={bx + BIN_W / 2 - 18}
                  y={BIN_TOP - 12}
                  width={36}
                  height={22}
                  cornerRadius={6}
                  fill={c.hex}
                  opacity={0.15}
                />
                <Text
                  x={bx + BIN_W / 2 - 18}
                  y={BIN_TOP - 11}
                  width={36}
                  height={22}
                  text={key}
                  fontSize={12}
                  fontFamily="JetBrains Mono, monospace"
                  fontStyle="bold"
                  fill={c.hex}
                  align="center"
                  verticalAlign="middle"
                />
                {/* Bin weight */}
                <Text
                  x={bx}
                  y={BIN_TOP + BIN_H + 8}
                  width={BIN_W}
                  text={`${bw.toFixed(0)} g`}
                  fontSize={14}
                  fontFamily="JetBrains Mono, monospace"
                  fill="var(--color-on-surface, #333)"
                  align="center"
                />
              </Group>
            );
          })}

          {/* ── Pineapple items ── */}
          {itemsRef.current.map((it) => {
            const lk = LANES[it.lane]?.key ?? "A";
            const c = classConfig[lk];
            const bodyColor = it.phase !== "belt" ? c.hex : "#f5a623";
            const alpha = it.phase === "binned" ? 0.55 : it.phase === "falling" ? 0.75 : 1;

            return (
              <Group key={it.id} opacity={alpha}>
                {/* Body */}
                <Circle x={it.x} y={it.y} radius={it.r} fill={bodyColor} />
                {/* Cross-hatch lines for pineapple texture */}
                {it.phase === "belt" && (
                  <>
                    <Line
                      points={[it.x - it.r * 0.5, it.y - it.r * 0.6, it.x + it.r * 0.5, it.y + it.r * 0.6]}
                      stroke="#d4891a"
                      strokeWidth={0.6}
                      opacity={0.5}
                    />
                    <Line
                      points={[it.x + it.r * 0.5, it.y - it.r * 0.6, it.x - it.r * 0.5, it.y + it.r * 0.6]}
                      stroke="#d4891a"
                      strokeWidth={0.6}
                      opacity={0.5}
                    />
                    <Line
                      points={[it.x, it.y - it.r, it.x, it.y - it.r - 6]}
                      stroke="#4ade80"
                      strokeWidth={1.5}
                      strokeCap="round"
                    />
                    <Line
                      points={[it.x - 3, it.y - it.r - 4, it.x + 3, it.y - it.r - 4]}
                      stroke="#4ade80"
                      strokeWidth={1.5}
                      strokeCap="round"
                    />
                  </>
                )}
              </Group>
            );
          })}

          {/* ── Bottom status bar ── */}
          <Rect x={0} y={H - 36} width={width} height={36} fill="var(--color-surface-container-low, #f5f5f5)" opacity={0.6} />
          <Line points={[0, H - 36, width, H - 36]} stroke="var(--color-outline-variant, #c4c4c4)" strokeWidth={1} opacity={0.3} />
          <Text
            x={16}
            y={H - 26}
            text={`CONVEYOR  ${speed.toFixed(1)} m/s`}
            fontSize={11}
            fontFamily="JetBrains Mono, monospace"
            fill="var(--color-on-surface-variant, #666)"
          />
          <Text
            x={width / 2}
            y={H - 26}
            text={`ENTRIES  ${entry}`}
            fontSize={11}
            fontFamily="JetBrains Mono, monospace"
            fill="var(--color-on-surface-variant, #666)"
            align="center"
          />
          <Text
            x={width - 16}
            y={H - 26}
            text={`ITEMS ON BELT  ${itemsRef.current.filter((it) => it.phase === "belt").length}`}
            fontSize={11}
            fontFamily="JetBrains Mono, monospace"
            fill="var(--color-on-surface-variant, #666)"
            align="right"
          />
        </Layer>
      </Stage>
    </div>
  );
}
