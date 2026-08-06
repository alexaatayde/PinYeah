import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { DeviceReading } from "@/types";

// ---- singleton channel (avoids duplicates if used by multiple components) ----
type Listener = (devices: DeviceReading[]) => void;
const _listeners = new Set<Listener>();
let _channel: ReturnType<typeof supabase.channel> | null = null;
let _refs = 0;

function rowToDevice(row: Record<string, unknown>): DeviceReading {
  return {
    id: row.id as string,
    classKey: row.class_key as DeviceReading["classKey"],
    grams: row.grams as number,
    timestamp: row.timestamp as string,
  };
}

function refetch() {
  supabase
    .from("devices")
    .select("*")
    .then(({ data, error }) => {
      if (!error && data) {
        const devices = data.map(rowToDevice);
        _listeners.forEach((cb) => cb(devices));
      }
    });
}

function subscribe(listener: Listener) {
  _listeners.add(listener);
  _refs += 1;
  if (_refs > 1) return;

  _channel = supabase
    .channel("devices-realtime")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "devices" },
      () => refetch()
    )
    .subscribe();
}

function unsubscribe(listener: Listener) {
  _listeners.delete(listener);
  _refs -= 1;
  if (_refs <= 0) {
    _refs = 0;
    if (_channel) {
      supabase.removeChannel(_channel);
      _channel = null;
    }
  }
}

// ---- hook ----

export function useSupabaseDevices() {
  const [devices, setDevices] = useState<DeviceReading[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Register listener FIRST so it receives the initial fetch results
    const listener: Listener = (updated) => {
      setDevices(updated);
      setLoading(false);
    };
    subscribe(listener);

    // Now fetch — listener will receive the data
    refetch();

    // Safety: mark loading done after timeout if Supabase never responds
    const timeout = setTimeout(() => setLoading(false), 5000);

    return () => {
      unsubscribe(listener);
      clearTimeout(timeout);
    };
  }, []);

  return { devices, loading };
}
