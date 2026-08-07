import { WebSocketServer, WebSocket } from "ws";
import type { Server } from "http";

let wss: WebSocketServer | null = null;

/** Attach a WebSocket server to an existing HTTP server */
export function createWsServer(server: Server): WebSocketServer {
  wss = new WebSocketServer({ server, path: "/ws" });

  wss.on("connection", (ws: WebSocket) => {
    console.log("[WS] Client connected");

    ws.on("message", (raw) => {
      try {
        const data = JSON.parse(raw.toString());
        if (data.type === "ping") {
          ws.send(JSON.stringify({ type: "pong" }));
        }
      } catch { /* ignore */ }
    });

    ws.on("close", (code) => {
      console.log(`[WS] Client disconnected (code=${code})`);
    });

    ws.on("error", (err) => {
      console.error("[WS] Error:", err.message);
    });

    // Send an initial connected message
    ws.send(JSON.stringify({ type: "connected", timestamp: new Date().toISOString() }));
  });

  console.log("[WS] WebSocket server attached on /ws");
  return wss;
}

/** Broadcast a message to all connected WebSocket clients */
export function broadcast(type: string, payload: Record<string, unknown> = {}): void {
  if (!wss) return;

  const message = JSON.stringify({ type, ...payload });
  let sent = 0;
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
      sent++;
    }
  });
}
