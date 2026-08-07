import mqtt, { type MqttClient } from "mqtt";
import { config } from "../config.js";
import { MQTT_ROOT, type Topic } from "./topics.js";
import prisma from "./prisma.js";
import { broadcast } from "./wsServer.js";

let client: MqttClient | null = null;

const watchState = new Map<string, string | unknown>();

export function getWatchState(): Record<string, string | unknown> {
  return Object.fromEntries(watchState);
}

// Per-class running counters for classIndexId generation
const classCounters: Record<string, number> = { A: 164, B: 89, C: 46 };

interface ReadingPayload {
  classKey: string;
  measuredWeight: number;
  timestamp: string;
  deviceId: string | null;
  sensorStatus?: string;
}

interface WeightRange {
  name: string;
  min: number;
  max: number;
  label: string;
}

async function loadWeightRanges(): Promise<WeightRange[]> {
  const classes = await prisma.weightClass.findMany();
  return classes.map((c) => ({
    name: c.name,
    min: c.minWeight,
    max: c.maxWeight,
    label: `${c.minWeight}–${c.maxWeight} g`,
  }));
}

/** Find which class range the weight falls into, or null if none match */
function findWeightRange(weight: number, ranges: WeightRange[]): WeightRange | null {
  for (const r of ranges) {
    if (weight >= r.min && weight <= r.max) return r;
  }
  return null;
}

async function persistReading(r: ReadingPayload): Promise<void> {
  try {
    const isSuccess = r.measuredWeight > 0;
    const ranges = await loadWeightRanges();

    // Determine actual class from weight range — fall back to weight_class
    const matched = findWeightRange(r.measuredWeight, ranges);
    const effectiveClass = matched?.name ?? r.classKey;

    // Always use the class range label as fallback
    const matchedByKey = ranges.find((wr) => wr.name === effectiveClass);
    const rangeLabel = matched?.label ?? matchedByKey?.label ?? null;

    // Generate classIndexId: "{crate_class}-{auto-increment idx}"
    let classIndexId: string | null = null;
    if (effectiveClass !== "system") {
      classCounters[effectiveClass] = (classCounters[effectiveClass] || 0) + 1;
      classIndexId = `${effectiveClass}-${String(classCounters[effectiveClass]).padStart(6, "0")}`;
    }

    // Find matching crate: filter by class, sort by bound order's urgency
    let crateId: string | null = null;
    let assignedCrate: string | null = null;
    if (effectiveClass !== "system") {
      // Get all filling crates with matching class + their bound orders
      const crates = await prisma.crate.findMany({
        where: {
          classKey: effectiveClass,
          status: "filling",
        },
        select: {
          crateId: true,
          pineappleCount: true,
          maxCapacity: true,
          order: {
            select: {
              id: true,
              classKey: true,
              urgent: true,
              createdAt: true,
              qtyProcessed: true,
              qtyTarget: true,
              status: true,
            },
          },
        },
      });

      // Filter: only crates whose bound order matches the weight class
      const valid = crates.filter((c) => c.order.classKey === effectiveClass);

      // Sort by: urgent orders first, then earliest createdAt
      valid.sort((a, b) => {
        if (a.order.urgent !== b.order.urgent) return a.order.urgent ? -1 : 1;
        return a.order.createdAt.getTime() - b.order.createdAt.getTime();
      });

      const match = valid[0];
      if (match && isSuccess) {
        crateId = match.crateId;
        assignedCrate = match.crateId;

        await prisma.order.update({
          where: { id: match.order.id },
          data: {
            qtyProcessed: { increment: 1 },
            ...(match.order.status !== "processing" ? { status: "processing" } : {}),
          },
        });

        await prisma.crate.update({
          where: { crateId: match.crateId },
          data: {
            pineappleCount: { increment: 1 },
            totalWeightGrams: { increment: r.measuredWeight },
            ...(match.pineappleCount + 1 >= match.maxCapacity ? { status: "full" } : {}),
          },
        });
      } else if (isSuccess) {
        // No filling crate available — log overfeeding, stop conveyor
        const deviceName = r.deviceId ?? "unknown";
        await prisma.systemLog.create({
          data: {
            timestamp: new Date().toISOString(),
            source: "Overproducing",
            classKey: effectiveClass,
            payload: `Overfeeding on ${deviceName}`,
            status: "WARN",
          },
        });

        // Publish cmd/stop — simulator acknowledges via data/active
        publish("cmd/stop", "true");
        console.log(`[MQTT] Overfeeding detected — stopping conveyor (cmd/stop published)`);
      }
    }

    // Map device_id → station name
    const stationMap: Record<string, string> = {
      device_A: "Station 1",
      device_B: "Station 2",
      device_C: "Station 3",
    };
    const station = r.deviceId
      ? (stationMap[r.deviceId] ?? `Station ${r.deviceId?.replace("device_", "")}`)
      : "Station 1";

    const log = await prisma.processingLog.create({
      data: {
        classIndexId,
        classKey: effectiveClass,
        measuredWeight: r.measuredWeight,
        weightRange: rangeLabel,
        assignedCrate,
        crateId,
        timestamp: r.timestamp,
        conveyorStation: station,
        sensorStatus: r.sensorStatus ?? "Operational",
        processingStatus: isSuccess ? "Successful" : "Rejected",
      },
    });

    // Keep the devices table in sync with live readings
    if (r.deviceId) {
      await prisma.device.upsert({
        where: { id: r.deviceId },
        create: {
          id: r.deviceId,
          classKey: effectiveClass,
          grams: r.measuredWeight,
          timestamp: r.timestamp,
        },
        update: {
          classKey: effectiveClass,
          grams: r.measuredWeight,
          timestamp: r.timestamp,
        },
      });
    }

    // Notify all connected WebSocket clients of the new processing log
    broadcast("processing-log", {
      classIndexId: log.classIndexId,
      classKey: log.classKey,
      measuredWeight: log.measuredWeight,
      processingStatus: log.processingStatus,
      timestamp: log.timestamp,
    });
  } catch (e) {
    console.error("[MQTT] ProcessingLog create error:", (e as Error).message);
  }
}

export function getClient(): MqttClient {
  if (!client) {
    client = mqtt.connect(config.mqttBrokerUrl);

    client.on("connect", () => {
      console.log(`[MQTT] Connected to ${config.mqttBrokerUrl}`);
    });

    client.on("message", (topic, payload) => {
      const msg = payload.toString();
      const key = topic.startsWith(MQTT_ROOT + "/")
        ? topic.slice(MQTT_ROOT.length + 1)
        : topic;
      const ts = new Date().toISOString();

      // Parse JSON when possible, fall back to raw string
      try {
        const parsed = JSON.parse(msg);
        watchState.set(key, parsed);

        // Log non-reading telemetry topics at debug level
        // Persist "reading" topic to processing_logs
        if (key === "reading") {
          const r = parsed as {
            device_id?: string;
            weight?: number;
            weight_class?: string;
            timestamp?: string;
            sensor_status?: string;
          };
          // Weight comes ×100 from simulator, class is derived on the backend
          const rawWeight = r.weight ?? 0;
          const measuredWeight = rawWeight > 1000 ? Math.round(rawWeight / 100) : rawWeight;
          const classKey = r.weight_class ?? "system";
          const msgTs = r.timestamp ?? ts;

          console.log(
            `[MQTT] reading | device=${r.device_id ?? "?"} weight=${measuredWeight}g class=${classKey} sensor=${r.sensor_status ?? "OK"}`
          );

          persistReading({
            classKey,
            measuredWeight,
            timestamp: msgTs,
            deviceId: r.device_id ?? null,
            sensorStatus: r.sensor_status,
          });

          // Also write a system log entry for the frontend feed
          prisma.systemLog.create({
            data: {
              timestamp: msgTs,
              source: r.device_id ?? "mqtt",
              classKey,
              payload: `${measuredWeight}g → ${classKey}`,
              status: measuredWeight > 0 ? "OK" : "WARN",
            },
          }).catch((e) => {
            console.error("[MQTT] SystemLog write error:", (e as Error).message);
          });

          // Clear death state when device is sending readings
          if (r.device_id) {
            const wasDead = watchState.get(`${r.device_id}/death`);
            if (wasDead) {
              console.log(`[MQTT] Device recovered: ${r.device_id}`);
              prisma.systemLog.create({
                data: {
                  timestamp: new Date().toISOString(),
                  source: r.device_id,
                  classKey: "system",
                  payload: `Device ${r.device_id} reconnected`,
                  status: "OK",
                },
              }).catch((e) => console.error("[MQTT] Recovery log error:", e.message));
            }
            watchState.set(`${r.device_id}/death`, false);
          }
        }

        // Handle LWT death topics: data/device_A/death, etc.
        if (key.endsWith("/death")) {
          const deadDevice = key.replace("/death", "");
          watchState.set(key, true);
          console.log(`[MQTT] Device death: ${deadDevice} — marking as broken`);
          prisma.systemLog.create({
            data: {
              timestamp: new Date().toISOString(),
              source: deadDevice,
              classKey: "system",
              payload: `Device ${deadDevice} disconnected (LWT)`,
              status: "WARN",
            },
          }).catch((e) => console.error("[MQTT] Death log error:", e.message));
        }
      } catch {
        watchState.set(key, msg);
      }
    });

    client.on("error", (err) => {
      console.error(`[MQTT] Error:`, err.message);
    });

    client.on("close", () => {
      console.log("[MQTT] Disconnected");
    });
  }

  return client;
}

export function subscribeAll(topics: readonly Topic[]): void {
  const c = getClient();
  const fullTopics = topics.map((t) => `${MQTT_ROOT}/${t}`);
  c.subscribe(fullTopics, (err) => {
    if (err) {
      console.error("[MQTT] Subscribe error:", err.message);
    } else {
      console.log(`[MQTT] Subscribed to ${fullTopics.length} topics`);
    }
  });
}

export function publish(t: Topic | string, payload: unknown): void {
  const c = getClient();
  const fullTopic = t.startsWith(`${MQTT_ROOT}/`) || t.startsWith("cmd/") ? t : `${MQTT_ROOT}/${t}`;
  const msg = typeof payload === "string" ? payload : JSON.stringify(payload);
  console.log(`[MQTT] publish → ${fullTopic}: ${msg}`);
  c.publish(fullTopic, msg);
}

export function startConveyor(): void {
  watchState.set("conveyor_stopped", false);
  publish("cmd/start", "true");
  console.log("[MQTT] Conveyor restarted (cmd/start published)");
}

export function disconnect(): void {
  if (client) {
    client.end();
    client = null;
  }
}
