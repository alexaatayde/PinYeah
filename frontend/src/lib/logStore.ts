import { useEffect, useState, useCallback, useRef, useMemo } from "react";
import type { SystemLog } from "@/types";

/* ------------------------------------------------------------------ */
/*  Shared real-time log stream — single source of truth               */
/* ------------------------------------------------------------------ */

const MAX_FULL_LOGS = 50;
const MAX_DASHBOARD_LOGS = 20;

let _logs: SystemLog[] = [];
let _paused = false;
let _search = "";

const _listeners = new Set<() => void>();

function notify() {
  _listeners.forEach((cb) => cb());
}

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

export function togglePaused() {
  _paused = !_paused;
  notify();
}

export function getSearch(): string {
  return _search;
}

export function setSearch(v: string) {
  _search = v;
  notify();
}

export function useLogStream() {
  const [logs, setLocalLogs] = useState<SystemLog[]>(_logs);
  const [paused, setLocalPaused] = useState<boolean>(_paused);
  const [search, setLocalSearch] = useState<string>(_search);
  const logsRef = useRef(_logs);
  const pausedRef = useRef(_paused);
  const searchRef = useRef(_search);

  useEffect(() => {
    const handler = () => {
      if (logsRef.current !== _logs) {
        logsRef.current = _logs;
        setLocalLogs(_logs);
      }
      if (pausedRef.current !== _paused) {
        pausedRef.current = _paused;
        setLocalPaused(_paused);
      }
      if (searchRef.current !== _search) {
        searchRef.current = _search;
        setLocalSearch(_search);
      }
    };
    _listeners.add(handler);
    return () => { _listeners.delete(handler); };
  }, []);

  const addLog = useCallback((log: SystemLog) => { pushLog(log); }, []);
  const doClearLogs = useCallback(() => { clearLogs(); }, []);
  const doResetLogs = useCallback(() => { seedLogs([]); }, []);
  const doSeedLogs = useCallback((logs: SystemLog[]) => { seedLogs(logs); }, []);
  const doTogglePaused = useCallback(() => { togglePaused(); }, []);
  const doSetPaused = useCallback((v: boolean) => { setPaused(v); }, []);
  const doSetSearch = useCallback((v: string) => { setSearch(v); }, []);

  const fullLogs = logs;
  const dashboardLogs = useMemo(() => logs.slice(0, MAX_DASHBOARD_LOGS), [logs]);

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
