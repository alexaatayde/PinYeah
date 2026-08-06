import mqtt, { type MqttClient } from "mqtt";
import { config } from "../config.js";
import { MQTT_ROOT, type Topic } from "./topics.js";
import prisma from "./prisma.js";

let client: MqttClient | null = null;

const watchState = new Map<string, string | unknown>();

export function getWatchState(): Record<string, string | unknown> {
  return Object.fromEntries(watchState);
}

// Weight ranges matching frontend lib/classes.ts
const CLASS_WEIGHT_RANGES: Record<string, { min: number; max: number; label: string }> = {
  A: { min: 450, max: 500, label: "450–500 g" },
  B: { min: 650, max: 700, label: "650–700 g" },
  C: { min: 701, max: 750, label: "701–750 g" },
};

// Per-class running counters for classIndexId generation
const classCounters: Record<string, number> = { A: 164, B: 89, C: 46 };

interface ReadingPayload {
  classKey: string;
  measuredWeight: number;
  timestamp: string;
  deviceId: string | null;
  sensorStatus?: string;
}

/** Find which class range the weight falls into, or null if none match */
function findWeightRange(weight: number): string | null {
  for (const range of Object.values(CLASS_WEIGHT_RANGES)) {
    if (weight >= range.min && weight <= range.max) return range.label;
  }
  return null;
}

async function persistReading(r: ReadingPayload): Promise<void> {
  try {
    const isSuccess = r.measuredWeight > 0;
    let crateId: string | null = null;
    let assignedCrate: string | null = null;

    // Determine actual class from weight range
    const weightRange = findWeightRange(r.measuredWeight);
    const effectiveClass = weightRange
      ? (Object.entries(CLASS_WEIGHT_RANGES).find(([, v]) => v.label === weightRange)?.[0] ?? r.classKey)
      : r.classKey;

    // Generate classIndexId using the crate's class: "{crate_class}-{auto-increment idx}"
    let classIndexId: string | null = null;
    if (effectiveClass !== "system") {
      classCounters[effectiveClass] = (classCounters[effectiveClass] || 0) + 1;
      classIndexId = `${effectiveClass}-${String(classCounters[effectiveClass]).padStart(6, "0")}`;
    }

    // Find a crate for this weight class: first open order (by deadline), first filling crate
    if (effectiveClass !== "system") {
      const order = await prisma.order.findFirst({
        where: {
          classKey: effectiveClass,
          status: { in: ["due", "processing", "pending"] },
        },
        orderBy: { createdAt: "asc" },
      });

      if (order) {
        const crate = await prisma.crate.findFirst({
          where: {
            classKey: effectiveClass,
            orderId: order.id,
            status: "filling",
          },
          orderBy: { lastUpdated: "asc" },
        });

        if (crate && isSuccess) {
          crateId = crate.crateId;
          assignedCrate = crate.crateId;

          // Update order: increment processed count, mark as processing if needed
          await prisma.order.update({
            where: { id: order.id },
            data: {
              qtyProcessed: { increment: 1 },
              ...(order.status !== "processing" ? { status: "processing" } : {}),
            },
          });

          // Update crate fill count and weight
          await prisma.crate.update({
            where: { crateId: crate.crateId },
            data: {
              pineappleCount: { increment: 1 },
              totalWeightGrams: { increment: r.measuredWeight },
              ...(crate.pineappleCount + 1 >= crate.maxCapacity ? { status: "full" } : {}),
            },
          });
        }
      }
    }

    // Map device_id to a station name (Station 1 = device_A, 2 = device_B, 3 = device_C)
    const stationMap: Record<string, string> = {
      device_A: "Station 1",
      device_B: "Station 2",
      device_C: "Station 3",
    };
    const station = r.deviceId
      ? (stationMap[r.deviceId] ?? r.deviceId)
      : "Station 1";

    await prisma.processingLog.create({
      data: {
        classIndexId,
        classKey: r.classKey,
        measuredWeight: r.measuredWeight,
        weightRange,
        assignedCrate,
        crateId,
        timestamp: r.timestamp,
        conveyorStation: station,
        sensorStatus: r.sensorStatus ?? "Operational",
        processingStatus: isSuccess ? "Successful" : "Rejected",
      },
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

      // Parse JSON when possible, fall back to raw string
      try {
        const parsed = JSON.parse(msg);
        watchState.set(key, parsed);

        // Persist "reading" topic to processing_logs
        if (key === "reading") {
          const r = parsed as {
            device_id?: string;
            weight?: number;
            weight_class?: string;
            timestamp?: string;
            sensor_status?: string;
          };
          const classKey = r.weight_class ?? "system";
          const measuredWeight = r.weight ?? 0;
          const ts = r.timestamp ?? new Date().toISOString();

          persistReading({
            classKey,
            measuredWeight,
            timestamp: ts,
            deviceId: r.device_id ?? null,
            sensorStatus: r.sensor_status,
          });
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

export function publish(t: Topic, payload: unknown): void {
  const c = getClient();
  const fullTopic = `${MQTT_ROOT}/${t}`;
  const msg = typeof payload === "string" ? payload : JSON.stringify(payload);
  c.publish(fullTopic, msg);
}

export function disconnect(): void {
  if (client) {
    client.end();
    client = null;
  }
}
