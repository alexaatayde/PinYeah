import { useEffect, useState, useCallback, useMemo } from "react";
import { supabase } from "@/lib/supabase";
import type { SystemLog } from "@/types";

const MAX_DASHBOARD = 20;
const MAX_FULL = 50;

/**
 * Supabase-backed replacement for the logStore.
 * Fetches initial logs from the database and subscribes to real-time inserts.
 * All consumers share state via this hook — no module-level state needed.
 */
export function useSupabaseSystemLogs() {
  const [logs, setLogs] = useState<SystemLog[]>([]);
  const [paused, setPaused] = useState(false);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Initial fetch — latest 50
  useEffect(() => {
    supabase
      .from("system_logs")
      .select("*")
      .order("id", { ascending: false })
      .limit(MAX_FULL)
      .then(({ data, error }) => {
        if (!error && data) {
          setLogs(
            data.map((row) => ({
              timestamp: row.timestamp,
              source: row.source,
              classKey: row.class_key as SystemLog["classKey"],
              payload: row.payload,
              status: row.status as SystemLog["status"],
            }))
          );
        }
        setLoading(false);
      });
  }, []);

  // Real-time subscription — new inserts only
  useEffect(() => {
    const channel = supabase
      .channel("system-logs-realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "system_logs" },
        (payload) => {
          const row = payload.new;
          setLogs((prev) => {
            const entry: SystemLog = {
              timestamp: row.timestamp,
              source: row.source,
              classKey: row.class_key as SystemLog["classKey"],
              payload: row.payload,
              status: row.status as SystemLog["status"],
            };
            return [entry, ...prev].slice(0, MAX_FULL);
          });
        }
      )
      .on(
        "postgres_changes",
        { event: "DELETE", schema: "public", table: "system_logs" },
        () => {
          // Refetch on bulk delete
          supabase
            .from("system_logs")
            .select("*")
            .order("id", { ascending: false })
            .limit(MAX_FULL)
            .then(({ data, error }) => {
              if (!error && data) {
                setLogs(
                  data.map((row) => ({
                    timestamp: row.timestamp,
                    source: row.source,
                    classKey: row.class_key as SystemLog["classKey"],
                    payload: row.payload,
                    status: row.status as SystemLog["status"],
                  }))
                );
              }
            });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const addLog = useCallback(async (log: SystemLog) => {
    await supabase.from("system_logs").insert({
      timestamp: log.timestamp,
      source: log.source,
      class_key: log.classKey,
      payload: log.payload,
      status: log.status,
    });
    // The subscription above will handle updating the local state
  }, []);

  const clearLogs = useCallback(async () => {
    await supabase.from("system_logs").delete().neq("id", 0); // delete all
    setLogs([]);
  }, []);

  const togglePaused = useCallback(() => setPaused((p) => !p), []);

  const dashboardLogs = useMemo(() => logs.slice(0, MAX_DASHBOARD), [logs]);

  return {
    fullLogs: logs,
    dashboardLogs,
    paused,
    search,
    loading,
    addLog,
    clearLogs,
    togglePaused,
    setPaused,
    setSearch,
  };
}
