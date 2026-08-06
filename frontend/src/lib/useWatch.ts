import { useState, useEffect, useCallback } from "react";
import { api } from "./api";

export interface WatchState {
  weight_threshold?: number;
  class_a?: number;
  class_b?: number;
  class_c?: number;
  max_conveyor_speed?: number;
  entry_diffuser?: boolean;
  a_current_weight?: number;
  b_current_weight?: number;
  c_current_weight?: number;
  a_counter?: number;
  b_counter?: number;
  c_counter?: number;
  entry_counter?: number;
  a_bin_weight?: number;
  b_bin_weight?: number;
  c_bin_weight?: number;
  reading?: {
    device_id?: string;
    weight?: number;
    weight_class?: string;
    timestamp?: string;
    sensor_status?: string;
  };
}

/** Polls /api/watch every `intervalMs`. Pass 0 to disable. */
export function useWatch(intervalMs = 2000) {
  const [state, setState] = useState<WatchState>({});
  const [lastReading, setLastReading] = useState<WatchState["reading"] | null>(null);

  const fetchWatch = useCallback(() => {
    api<WatchState>("/watch")
      .then((data) => {
        setState(data);
        if (data.reading) setLastReading(data.reading);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (intervalMs <= 0) return;
    fetchWatch();
    const id = setInterval(fetchWatch, intervalMs);
    return () => clearInterval(id);
  }, [intervalMs, fetchWatch]);

  return { state, lastReading, refetch: fetchWatch };
}
