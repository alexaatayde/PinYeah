import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { Order } from "@/types";

// ---- singleton subscription ----
type Listener = (orders: Order[]) => void;
const _listeners = new Set<Listener>();
let _channel: ReturnType<typeof supabase.channel> | null = null;
let _refs = 0;

function rowToOrder(row: Record<string, unknown>): Order {
  return {
    id: row.id as string,
    company: row.company as string,
    classKey: row.class_key as Order["classKey"],
    qtyProcessed: row.qty_processed as number,
    qtyTarget: row.qty_target as number,
    dueLabel: row.due_label as string,
    status: row.status as Order["status"],
    urgent: row.urgent as boolean,
    title: (row.title as string) ?? undefined,
    startedLabel: (row.started_label as string) ?? undefined,
  };
}

function refetch() {
  supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false })
    .then(({ data, error }) => {
      if (!error && data && data.length > 0) {
        const orders = data.map(rowToOrder);
        _listeners.forEach((cb) => cb(orders));
      }
    });
}

function subscribe(listener: Listener) {
  _listeners.add(listener);
  _refs += 1;
  if (_refs > 1) return;
  _channel = supabase
    .channel("orders-realtime")
    .on("postgres_changes", { event: "*", schema: "public", table: "orders" }, () => refetch())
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

export function useSupabaseOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const listener: Listener = (updated) => { setOrders(updated); setLoading(false); };
    subscribe(listener);
    refetch(); // after subscribe so listener receives the data
    const t = setTimeout(() => setLoading(false), 5000);
    return () => { unsubscribe(listener); clearTimeout(t); };
  }, []);

  const addOrder = async (order: Omit<Order, "id">) => {
    const { error } = await supabase.from("orders").insert({
      company: order.company,
      class_key: order.classKey,
      qty_processed: order.qtyProcessed,
      qty_target: order.qtyTarget,
      due_label: order.dueLabel,
      status: order.status,
      urgent: order.urgent,
      title: order.title ?? null,
      started_label: order.startedLabel ?? null,
    });
    return { error };
  };

  const updateOrder = async (id: string, updates: Partial<Order>) => {
    const payload: Record<string, unknown> = {};
    if (updates.company !== undefined) payload.company = updates.company;
    if (updates.classKey !== undefined) payload.class_key = updates.classKey;
    if (updates.qtyProcessed !== undefined) payload.qty_processed = updates.qtyProcessed;
    if (updates.qtyTarget !== undefined) payload.qty_target = updates.qtyTarget;
    if (updates.dueLabel !== undefined) payload.due_label = updates.dueLabel;
    if (updates.status !== undefined) payload.status = updates.status;
    if (updates.urgent !== undefined) payload.urgent = updates.urgent;
    if (updates.title !== undefined) payload.title = updates.title ?? null;
    if (updates.startedLabel !== undefined) payload.started_label = updates.startedLabel ?? null;

    const { error } = await supabase.from("orders").update(payload).eq("id", id);
    return { error };
  };

  const deleteOrder = async (id: string) => {
    const { error } = await supabase.from("orders").delete().eq("id", id);
    return { error };
  };

  return { orders, loading, addOrder, updateOrder, deleteOrder };
}
