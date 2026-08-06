import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { ConveyorStation, ClassKey } from "@/types";

// ---- singleton subscription ----
type Listener = (stations: ConveyorStation[]) => void;
const _listeners = new Set<Listener>();
let _channel: ReturnType<typeof supabase.channel> | null = null;
let _refs = 0;

function rowToStation(row: Record<string, unknown>): ConveyorStation {
  return {
    stationId: row.station_id as string,
    name: row.name as string,
    status: row.status as ConveyorStation["status"],
    pineapplesProcessed: row.pineapples_processed as number,
    currentWeight: row.current_weight as number | null,
    currentClass: row.current_class as ClassKey | null,
    lastEventTime: row.last_event_time as string,
    sensorHealth: row.sensor_health as ConveyorStation["sensorHealth"],
  };
}

function refetch() {
  supabase
    .from("conveyor_stations")
    .select("*")
    .then(({ data, error }) => {
      if (!error && data && data.length > 0) {
        const stations = data.map(rowToStation);
        _listeners.forEach((cb) => cb(stations));
      }
    });
}

function subscribe(listener: Listener) {
  _listeners.add(listener);
  _refs += 1;
  if (_refs > 1) return;
  _channel = supabase
    .channel("stations-realtime")
    .on("postgres_changes", { event: "*", schema: "public", table: "conveyor_stations" }, () => refetch())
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

// ---- hook ----

export function useSupabaseStations() {
  const [stations, setStations] = useState<ConveyorStation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const listener: Listener = (updated) => { setStations(updated); setLoading(false); };
    subscribe(listener);
    refetch(); // after subscribe so listener receives the data
    const t = setTimeout(() => setLoading(false), 5000);
    return () => { unsubscribe(listener); clearTimeout(t); };
  }, []);

  return { stations, loading };
}
