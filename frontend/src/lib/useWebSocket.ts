import { useEffect, useRef, useState } from "react";

type MessageHandler = (data: Record<string, unknown>) => void;

const WS_URL = `ws://localhost:3001/ws`;

let _sharedWs: WebSocket | null = null;
let _sharedRefs = 0;
const _sharedHandlers = new Set<MessageHandler>();
let _reconnectTimer: ReturnType<typeof setTimeout> | null = null;
let _reconnectDelay = 1000; // starts at 1s, backs off to max 30s
let _pingTimer: ReturnType<typeof setInterval> | null = null;

function notifyAll(data: Record<string, unknown>) {
  _sharedHandlers.forEach((handler) => handler(data));
}

function scheduleReconnect() {
  if (_reconnectTimer) return;
  _reconnectTimer = setTimeout(() => {
    _reconnectTimer = null;
    if (_sharedRefs > 0) connect();
  }, _reconnectDelay);
  // Exponential backoff: 1s → 2s → 4s → 8s → … capped at 30s
  _reconnectDelay = Math.min(_reconnectDelay * 2, 30000);
}

function startPing() {
  stopPing();
  _pingTimer = setInterval(() => {
    if (_sharedWs?.readyState === WebSocket.OPEN) {
      _sharedWs.send(JSON.stringify({ type: "ping" }));
    } else {
      // Connection appears dead — force close to trigger reconnect
      if (_sharedWs) {
        _sharedWs.close();
        _sharedWs = null;
      }
    }
  }, 15000);
}

function stopPing() {
  if (_pingTimer) {
    clearInterval(_pingTimer);
    _pingTimer = null;
  }
}

function connect() {
  if (_sharedWs && _sharedWs.readyState === WebSocket.OPEN) return;
  // Clean up stale socket
  if (_sharedWs) {
    try { _sharedWs.close(); } catch {}
    _sharedWs = null;
  }

  console.log("[WS] Connecting to", WS_URL);
  const ws = new WebSocket(WS_URL);
  _sharedWs = ws;

  ws.onopen = () => {
    console.log("[WS] Connected");
    _reconnectDelay = 1000; // reset backoff
    startPing();
    notifyAll({ type: "connected" });
  };

  ws.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data as string);
      if (data.type === "pong") return;
      notifyAll(data);
    } catch {
      // ignore malformed messages
    }
  };

  ws.onclose = (event) => {
    console.log(`[WS] Disconnected (code=${event.code})`);
    _sharedWs = null;
    stopPing();
    notifyAll({ type: "disconnected" });
    scheduleReconnect();
  };

  ws.onerror = () => {
    // onclose fires after this
  };
}

/**
 * Hook that connects to the backend WebSocket and calls the provided
 * handler when a matching message type is received.
 *
 * Shares a single WebSocket connection across all components.
 * Auto-reconnects with exponential backoff (1s → 30s max).
 */
export function useWebSocket(type: string, handler: () => void) {
  const handlerRef = useRef(handler);
  handlerRef.current = handler;

  const [connected, setConnected] = useState(
    _sharedWs?.readyState === WebSocket.OPEN
  );

  useEffect(() => {
    const msgHandler: MessageHandler = (data) => {
      if (data.type === "connected") {
        setConnected(true);
        handlerRef.current();
      } else if (data.type === "disconnected") {
        setConnected(false);
      } else if (data.type === type) {
        handlerRef.current();
      }
    };

    _sharedHandlers.add(msgHandler);
    _sharedRefs += 1;
    connect();

    // Already connected?
    if (_sharedWs?.readyState === WebSocket.OPEN) {
      setConnected(true);
    }

    return () => {
      _sharedHandlers.delete(msgHandler);
      _sharedRefs -= 1;
      if (_sharedRefs <= 0) {
        _sharedRefs = 0;
        if (_reconnectTimer) {
          clearTimeout(_reconnectTimer);
          _reconnectTimer = null;
        }
        stopPing();
        if (_sharedWs) {
          _sharedWs.close();
          _sharedWs = null;
        }
      }
    };
  }, [type]);

  return connected;
}
