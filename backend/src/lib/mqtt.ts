import mqtt, { type MqttClient } from "mqtt";
import { config } from "../config.js";
import { MQTT_ROOT, type Topic } from "./topics.js";

let client: MqttClient | null = null;

const watchState = new Map<string, string | unknown>();

export function getWatchState(): Record<string, string | unknown> {
  return Object.fromEntries(watchState);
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

      // Try parsing as JSON (for data/reading etc.), fall back to raw string
      try {
        watchState.set(key, JSON.parse(msg));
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
