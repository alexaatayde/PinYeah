import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { CrateInfo, ClassKey } from "@/types";

export function useSupabaseCrates() {
  const [crates, setCrates] = useState<CrateInfo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("crates")
      .select("*")
      .then(({ data, error }) => {
        if (!error && data && data.length > 0) {
          setCrates(
            data.map((row) => ({
              crateId: row.crate_id,
              classKey: row.class_key as ClassKey,
              pineappleCount: row.pineapple_count,
              maxCapacity: row.max_capacity,
              totalWeightGrams: row.total_weight_grams,
              status: row.status as CrateInfo["status"],
              lastUpdated: row.last_updated,
              stationId: row.station_id,
            }))
          );
        }
        setLoading(false);
      });

    const channel = supabase
      .channel("crates-realtime")
      .on("postgres_changes", { event: "*", schema: "public", table: "crates" }, () => {
        supabase
          .from("crates")
          .select("*")
          .then(({ data, error }) => {
            if (!error && data && data.length > 0) {
              setCrates(
                data.map((row) => ({
                  crateId: row.crate_id,
                  classKey: row.class_key as ClassKey,
                  pineappleCount: row.pineapple_count,
                  maxCapacity: row.max_capacity,
                  totalWeightGrams: row.total_weight_grams,
                  status: row.status as CrateInfo["status"],
                  lastUpdated: row.last_updated,
                  stationId: row.station_id,
                }))
              );
            }
          });
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  return { crates, loading };
}
