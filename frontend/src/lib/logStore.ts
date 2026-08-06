import { useEffect, useState, useCallback, useMemo, useRef } from "react";
import { supabase } from "@/lib/supabase";
import type { SystemLog } from "@/types";

const MAX_FULL = 50;
const MAX_DASHBOARD = 20;

const VALID_CLASS_KEYS = new Set(["A", "B", "C"]);

// ---- module-level reactive state ----

let _logs: SystemLog[] = [];
let _paused = false;
let _search = "";

const _listeners = new Set<() => void>();

function notify() {
  _listeners.forEach((cb) => cb());
}

// ---- public getters / setters ----

export function pushLog(log: SystemLog) {
  _logs = [log, ..._logs].slice(0, MAX_FULL_LOGS);
  notify();
}

export function clearLogs() {
  _logs = [];
  notify();
}

export function seedLogs(logs: SystemLog[]) {
  _logs = logs.slice(0, MAX_FULL_LOGS);
  notify();
}

export function getFullLogs(): SystemLog[] {
  return _logs;
}

export function getDashboardLogs(): SystemLog[] {
  return _logs.slice(0, MAX_DASHBOARD_LOGS);
}

export function isPaused(): boolean {
  return _paused;
}

export function setPaused(v: boolean) {
  _paused = v;
  notify();
}

// ---- shared singleton channel ----
type Listener = (logs: SystemLog[]) => void;
const _listeners = new Set<Listener>();
let _channel: ReturnType<typeof supabase.channel> | null = null;
let _refs = 0;

function subscribe(listener: Listener) {
  _listeners.add(listener);
  _refs += 1;
  if (_refs > 1) return;

  _channel = supabase
    .channel("logstore-realtime")
    .on(
      "postgres_changes",
      { event: "INSERT", schema: "public", table: "system_logs" },
      (payload) => {
        const entry = rowToLog(payload.new);
        _listeners.forEach((cb) => cb([entry]));
      }
    )
    .on(
      "postgres_changes",
      { event: "DELETE", schema: "public", table: "system_logs" },
      () => {
        supabase
          .from("system_logs")
          .select("*")
          .order("id", { ascending: false })
          .limit(MAX_FULL)
          .then(({ data, error }) => {
            if (!error && data) {
              const entries = data.map(rowToLog);
              _listeners.forEach((cb) => cb(entries));
            }
          });
      }
    )
    .subscribe();
}

function unsubscribe(listener: Listener) {
  _listeners.delete(listener);
  _refs -= 1;
  if (_refs <= 0) {
    _refs = 0;
    if (_channel) { supabase.removeChannel(_channel); _channel = null; }
  }
}

// Dedup key — source + timestamp uniquely identifies a log entry
function logKey(log: SystemLog) {
  return `${log.source}|${log.timestamp}`;
}

// ---- hook ----

export function useLogStream() {
  const [logs, setLogs] = useState<SystemLog[]>([]);
  const [paused, setPaused] = useState(false);
  const [search, setSearchState] = useState("");
  const [loading, setLoading] = useState(true);
  const seenRef = useRef<Set<string>>(new Set());

  // Initial fetch
  useEffect(() => {
    supabase
      .from("system_logs")
      .select("*")
      .order("id", { ascending: false })
      .limit(MAX_FULL)
      .then(({ data, error }) => {
        if (!error && data && data.length > 0) {
          const entries = data.map(rowToLog);
          setLogs(entries);
          seenRef.current = new Set(entries.map(logKey));
        }
        setLoading(false);
      });
  }, []);

  // Real-time subscription
  useEffect(() => {
    const listener: Listener = (incoming) => {
      setLogs((prev) => {
        // Full replacement (DELETE refetch)
        if (incoming.length > 1 && incoming.length <= MAX_FULL) {
          const keySet = new Set(incoming.map(logKey));
          seenRef.current = keySet;
          return incoming;
        }
        // Single INSERT — dedup against seenRef and existing state
        const filtered = incoming.filter((entry) => {
          const key = logKey(entry);
          if (seenRef.current.has(key)) return false;
          // Also check if it's already in current state
          if (prev.some((p) => logKey(p) === key)) return false;
          seenRef.current.add(key);
          return true;
        });
        if (filtered.length === 0) return prev;
        const merged = [...filtered, ...prev].slice(0, MAX_FULL);
        return merged;
      });
    };

    subscribe(listener);
    return () => unsubscribe(listener);
  }, []);

  const doResetLogs = useCallback(() => {
    seedLogs([]);
  }, []);

  const doSeedLogs = useCallback((logs: SystemLog[]) => {
    seedLogs(logs);
  }, []);

  const clearLogs = useCallback(async () => {
    seenRef.current.clear();
    setLogs([]);
    await supabase.from("system_logs").delete().neq("id", 0);
  }, []);

  const togglePaused = useCallback(() => setPaused((p) => !p), []);
  const setSearch = useCallback((v: string) => setSearchState(v), []);

  const fullLogs = logs;
  const dashboardLogs = useMemo(() => logs.slice(0, MAX_DASHBOARD), [logs]);

  /** Latest 20 (FIFO) — for Dashboard / right panel. Memoised so the reference
   *  only changes when the underlying log array changes, preventing infinite
   *  re-render loops in useEffect dependencies. */
  const dashboardLogs = useMemo(
    () => logs.slice(0, MAX_DASHBOARD_LOGS),
    [logs]
  );

  return {
    fullLogs,
    dashboardLogs,
    paused,
    search,
    addLog,
    clearLogs: doClearLogs,
    resetLogs: doResetLogs,
    seedLogs: doSeedLogs,
    togglePaused: doTogglePaused,
    setPaused: doSetPaused,
    setSearch: doSetSearch,
  };
}
