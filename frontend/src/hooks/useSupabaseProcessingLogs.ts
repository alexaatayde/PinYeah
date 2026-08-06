import { useEffect, useState, useCallback, useRef } from "react";
import { supabase } from "@/lib/supabase";
import type { AuditLogEntry, ClassKey } from "@/types";

function logKey(log: AuditLogEntry) {
  return log.classIndexId;
}

export function useSupabaseProcessingLogs() {
  const [logs, setLogs] = useState<AuditLogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const seenRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    supabase
      .from("processing_logs")
      .select("*")
      .order("id", { ascending: false })
      .limit(100)
      .then(({ data, error }) => {
        if (!error && data && data.length > 0) {
          const entries: AuditLogEntry[] = data.map((row) => ({
            classIndexId: row.class_index_id ?? "",
            classKey: (["A","B","C"].includes(row.class_key as string) ? row.class_key : "A") as ClassKey,
            measuredWeight: row.measured_weight ?? 0,
            weightRange: row.weight_range ?? "",
            assignedCrate: row.assigned_crate ?? "",
            timestamp: row.timestamp ?? "",
            conveyorStation: row.conveyor_station ?? "",
            sensorStatus: row.sensor_status ?? "Operational",
            processingStatus: (row.processing_status as AuditLogEntry["processingStatus"]) ?? "Successful",
          }));
          setLogs(entries);
          seenRef.current = new Set(entries.map(logKey));
        }
        setLoading(false);
      });

    const channel = supabase
      .channel("processing-logs-realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "processing_logs" },
        (payload) => {
          const row = payload.new;
          const entry: AuditLogEntry = {
            classIndexId: (row.class_index_id as string) ?? "",
            classKey: (["A","B","C"].includes(row.class_key as string) ? row.class_key : "A") as ClassKey,
            measuredWeight: (row.measured_weight as number) ?? 0,
            weightRange: (row.weight_range as string) ?? "",
            assignedCrate: (row.assigned_crate as string) ?? "",
            timestamp: (row.timestamp as string) ?? "",
            conveyorStation: (row.conveyor_station as string) ?? "",
            sensorStatus: (row.sensor_status as string) ?? "Operational",
            processingStatus: ((row.processing_status as string) ?? "Successful") as AuditLogEntry["processingStatus"],
          };
          const key = logKey(entry);
          if (seenRef.current.has(key)) return;
          seenRef.current.add(key);
          setLogs((prev) => [entry, ...prev].slice(0, 100));
        }
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  const addLog = useCallback(async (log: AuditLogEntry) => {
    const key = logKey(log);
    if (seenRef.current.has(key)) return;
    seenRef.current.add(key);
    // Optimistic update
    setLogs((prev) => [log, ...prev].slice(0, 100));
    // Persist
    await supabase.from("processing_logs").insert({
      class_index_id: log.classIndexId,
      class_key: log.classKey,
      measured_weight: log.measuredWeight,
      weight_range: log.weightRange,
      assigned_crate: log.assignedCrate,
      timestamp: log.timestamp,
      conveyor_station: log.conveyorStation,
      sensor_status: log.sensorStatus,
      processing_status: log.processingStatus,
    });
  }, []);

  return { logs, loading, addLog };
}
