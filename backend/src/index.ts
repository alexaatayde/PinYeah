// Make BigInt JSON-serializable (PostgreSQL bigint columns)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
(BigInt.prototype as any).toJSON = function () {
  return Number(this);
};

import { createServer } from "http";
import { config } from "./config.js";
import { createApp } from "./app.js";
import { getClient, subscribeAll } from "./lib/mqtt.js";
import { TOPICS } from "./lib/topics.js";
import { createWsServer } from "./lib/wsServer.js";

const app = createApp();

// Create HTTP server from Express app so we can attach WebSocket
const server = createServer(app);

// Attach WebSocket server for real-time client notifications
createWsServer(server);

server.listen(config.port, () => {
  console.log(`PinYeah API running on http://localhost:${config.port}`);
  console.log(`Health check: http://localhost:${config.port}/api/health`);
  console.log(`WebSocket:       ws://localhost:${config.port}/ws`);

  // MQTT — connect and subscribe to all data topics
  getClient();
  subscribeAll(TOPICS);
});
