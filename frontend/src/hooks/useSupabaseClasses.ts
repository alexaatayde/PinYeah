import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/lib/supabase";

export interface ClassRecord {
  id: number;
  name: string;
  mateWeight: string;
  mangoWeight: string;
}

function rowToClass(row: Record<string, unknown>): ClassRecord {
  return {
    id: row.id as number,
    name: row.name as string,
    mateWeight: (row.mate_weight as string) ?? "",
    mangoWeight: (row.mango_weight as string) ?? "",
  };
}

// ---- singleton channel ----
type Listener = (classes: ClassRecord[]) => void;
const _listeners = new Set<Listener>();
let _channel: ReturnType<typeof supabase.channel> | null = null;
let _refs = 0;

function refetch() {
  supabase
    .from("weight_classes")
    .select("*")
    .order("id", { ascending: true })
    .then(({ data, error }) => {
      if (!error && data) {
        const classes = data.map(rowToClass);
        _listeners.forEach((cb) => cb(classes));
      }
    });
}

function subscribe(listener: Listener) {
  _listeners.add(listener);
  _refs += 1;
  if (_refs > 1) return;
  _channel = supabase
    .channel("weight-classes-realtime")
    .on("postgres_changes", { event: "*", schema: "public", table: "weight_classes" }, () => refetch())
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

export function useSupabaseClasses() {
  const [classes, setClasses] = useState<ClassRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const listener: Listener = (updated) => { setClasses(updated); setLoading(false); };
    subscribe(listener);
    refetch();
    const t = setTimeout(() => setLoading(false), 5000);
    return () => { unsubscribe(listener); clearTimeout(t); };
  }, []);

  const addClass = useCallback(async (name: string, mateWeight: string, mangoWeight: string) => {
    // Optimistic: temporary id from timestamp
    const temp: ClassRecord = { id: Date.now(), name, mateWeight, mangoWeight };
    setClasses((prev) => [...prev, temp]);
    const { data, error } = await supabase.from("weight_classes").insert({ name, mate_weight: mateWeight, mango_weight: mangoWeight }).select().single();
    if (!error && data) {
      // Replace temp with real row from DB
      const real = rowToClass(data);
      setClasses((prev) => prev.map((c) => (c.id === temp.id ? real : c)));
    }
    return { error };
  }, []);

  const updateClass = useCallback(async (id: number, updates: { name?: string; mateWeight?: string; mangoWeight?: string }) => {
    // Optimistic
    setClasses((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
    const payload: Record<string, string> = {};
    if (updates.name !== undefined) payload.name = updates.name;
    if (updates.mateWeight !== undefined) payload.mate_weight = updates.mateWeight;
    if (updates.mangoWeight !== undefined) payload.mango_weight = updates.mangoWeight;
    const { error } = await supabase.from("weight_classes").update(payload).eq("id", id);
    if (error) {
      // Revert on failure by refetching
      refetch();
    }
    return { error };
  }, []);

  const deleteClass = useCallback(async (id: number) => {
    // Optimistic
    setClasses((prev) => prev.filter((c) => c.id !== id));
    const { error } = await supabase.from("weight_classes").delete().eq("id", id);
    if (error) {
      // Revert on failure
      refetch();
    }
    return { error };
  }, []);

  return { classes, loading, addClass, updateClass, deleteClass };
}
