import { useEffect, useState, useMemo } from "react";
import { useParams, useNavigate, useSearchParams, Link } from "react-router-dom";
import { Filter, Download, X, Pencil, Trash2, Check, Loader2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import StatTile from "@/components/shared/StatTile";
import EventChip from "@/components/shared/EventChip";
import { supabase } from "@/lib/supabase";
import { classConfig } from "@/lib/classes";
import { orderActivities } from "@/data/mockData";
import { usePageContext } from "@/lib/pageContext";
import type { Order, ClassKey } from "@/types";
const STATUS_OPTIONS: { value: Order["status"]; label: string }[] = [
  { value: "pending", label: "Pending" },
  { value: "due", label: "Due" },
  { value: "processing", label: "Processing" },
  { value: "completed", label: "Completed" },
];

export default function OrderDetailsPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { setBreadcrumb, setTitle, setLogs } = usePageContext();

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [saved, setSaved] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [eventFilter, setEventFilter] = useState<string | null>(null);
  const [showEventFilter, setShowEventFilter] = useState(false);

  // Editable form state
  const [editCompany, setEditCompany] = useState("");
  const [editTitle, setEditTitle] = useState("");
  const [editClassKey, setEditClassKey] = useState<ClassKey>("A");
  const [editQtyTarget, setEditQtyTarget] = useState(0);
  const [editDueLabel, setEditDueLabel] = useState("");
  const [editStatus, setEditStatus] = useState<Order["status"]>("pending");
  const [editUrgent, setEditUrgent] = useState(false);

  // Fetch order
  useEffect(() => {
    if (!orderId) return;
    supabase
      .from("orders")
      .select("*")
      .eq("id", orderId)
      .single()
      .then(({ data, error }) => {
        if (!error && data) {
          const o: Order = {
            id: data.id,
            company: data.company,
            classKey: data.class_key as ClassKey,
            qtyProcessed: data.qty_processed,
            qtyTarget: data.qty_target,
            dueLabel: data.due_label,
            status: data.status as Order["status"],
            urgent: data.urgent,
            title: data.title ?? undefined,
            startedLabel: data.started_label ?? undefined,
          };
          setOrder(o);
          setEditCompany(o.company);
          setEditTitle(o.title ?? "");
          setEditClassKey(o.classKey);
          setEditQtyTarget(o.qtyTarget);
          setEditDueLabel(o.dueLabel);
          setEditStatus(o.status);
          setEditUrgent(o.urgent);
        }
        setLoading(false);
      });
  }, [orderId]);

  // Auto-enter edit mode from ?edit=true
  useEffect(() => {
    if (searchParams.get("edit") === "true" && order) {
      setEditMode(true);
    }
  }, [searchParams, order]);

  // Breadcrumb + title
  useEffect(() => {
    setBreadcrumb([
      { label: "Orders", href: "/orders" },
      { label: order ? `#${order.id}` : "Loading…" },
    ]);
    setTitle(undefined);
  }, [order, setBreadcrumb, setTitle]);

  // Push logs to right panel
  useEffect(() => {
    if (!order) return;
    const weight = order.qtyProcessed > 0
      ? Math.round(order.qtyTarget / Math.max(1, order.qtyProcessed / 10))
      : 0;
    setLogs([
      { id: 1, grams: weight, classKey: order.classKey, time: new Date().toLocaleTimeString(), company: order.company },
    ]);
  }, [order, setLogs]);

  const progress = order
    ? Math.round((order.qtyProcessed / Math.max(1, order.qtyTarget)) * 100)
    : 0;

  // Activities
  const uniqueEventTypes = useMemo(
    () => [...new Set(orderActivities.map((a) => a.event))].sort(),
    []
  );
  const filteredActivities = eventFilter
    ? orderActivities.filter((a) => a.event === eventFilter)
    : orderActivities;

  const handleSave = async () => {
    if (!order) return;
    setSaving(true);
    const { error } = await supabase
      .from("orders")
      .update({
        company: editCompany.trim(),
        title: editTitle.trim() || null,
        class_key: editClassKey,
        qty_target: editQtyTarget,
        due_label: editDueLabel.trim(),
        status: editStatus,
        urgent: editUrgent,
        started_label: editStatus === "processing" && !order.startedLabel
          ? new Date().toLocaleDateString()
          : order.startedLabel,
      })
      .eq("id", order.id);

    setSaving(false);
    if (!error) {
      setOrder({
        ...order,
        company: editCompany.trim(),
        title: editTitle.trim() || undefined,
        classKey: editClassKey,
        qtyTarget: editQtyTarget,
        dueLabel: editDueLabel.trim(),
        status: editStatus,
        urgent: editUrgent,
        startedLabel: editStatus === "processing" ? order.startedLabel ?? new Date().toLocaleDateString() : order.startedLabel,
      });
      setEditMode(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    }
  };

  const handleDelete = async () => {
    if (!order) return;
    setDeleting(true);
    await supabase.from("orders").delete().eq("id", order.id);
    navigate("/orders");
  };

  const handleDownload = () => {
    const csv = [
      ["TIME", "EVENT", "DETAILS", "OPERATOR"].join(","),
      ...filteredActivities.map((a) => [a.time, a.event, `"${a.details}"`, a.operator].join(",")),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `order-${orderId}-activity.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Loading
  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 size={32} className="animate-spin text-on-surface-variant" />
      </div>
    );
  }

  // Not found
  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <h1 className="font-sans text-display-lg font-bold text-on-surface">Order Not Found</h1>
        <p className="mt-2 text-on-surface-variant">The order #{orderId} could not be found.</p>
        <Link to="/orders" className="mt-4 font-mono text-label-mono text-tertiary-fixed-dim hover:underline">
          &larr; Back to Orders
        </Link>
      </div>
    );
  }

  const displayClassCfg = classConfig[editMode ? editClassKey : order.classKey];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/orders")}
            className="flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="font-sans text-display-lg font-bold text-on-surface">
              {editMode ? (
                <input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  placeholder="Order title"
                  className="w-full border-b border-outline-variant bg-transparent outline-none focus:border-tertiary-fixed"
                />
              ) : (
                order.title ?? order.company
              )}
            </h1>
            <p className="mt-1 font-sans text-body-base text-on-surface-variant">
              Order #{order.id}
              {order.startedLabel && ` • Started ${order.startedLabel}`}
              {order.urgent && <span className="ml-2 inline-flex items-center rounded bg-class-b/10 px-2 py-0.5 font-mono text-label-mono font-bold text-class-b">URGENT</span>}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {!editMode ? (
            <>
              <Button variant="outline" className="font-mono text-label-mono gap-1.5" onClick={() => setEditMode(true)}>
                <Pencil size={14} /> Edit
              </Button>
              {!confirmDelete ? (
                <Button variant="outline" className="font-mono text-label-mono gap-1.5 text-error hover:bg-error/5 hover:border-error" onClick={() => setConfirmDelete(true)}>
                  <Trash2 size={14} /> Delete
                </Button>
              ) : (
                <div className="flex items-center gap-2">
                  <Button variant="outline" className="font-mono text-label-mono gap-1.5 bg-error/10 border-error text-error" onClick={handleDelete} disabled={deleting}>
                    {deleting ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />}
                    {deleting ? "Deleting…" : "Confirm"}
                  </Button>
                  <button onClick={() => setConfirmDelete(false)} className="font-mono text-label-mono text-on-surface-variant hover:text-on-surface">
                    <X size={16} />
                  </button>
                </div>
              )}
            </>
          ) : (
            <>
              <Button className="font-mono text-label-mono gap-1.5" onClick={handleSave} disabled={saving}>
                {saving ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />}
                {saving ? "Saving…" : "Save"}
              </Button>
              <Button variant="outline" className="font-mono text-label-mono" onClick={() => setEditMode(false)}>
                Cancel
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Save confirmation */}
      {saved && (
        <div className="rounded-lg border border-class-a/30 bg-class-a/5 px-4 py-2 font-mono text-label-mono text-class-a">
          Changes saved successfully.
        </div>
      )}

      {/* Bento Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Order Details (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-sm">
            <h2 className="mb-6 border-b border-surface-variant pb-4 font-sans text-title-sm text-on-surface">
              Order Details
            </h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* Company */}
              <div>
                <label className="mb-1 block font-mono text-label-mono text-on-surface-variant">Company</label>
                {editMode ? (
                  <Input value={editCompany} onChange={(e) => setEditCompany(e.target.value)} className="w-full border-outline-variant" />
                ) : (
                  <p className="font-sans text-body-base text-on-surface">{order.company}</p>
                )}
              </div>

              {/* Class */}
              <div>
                <label className="mb-1 block font-mono text-label-mono text-on-surface-variant">Class</label>
                {editMode ? (
                  <div className="flex gap-2">
                    {(["A", "B", "C"] as ClassKey[]).map((c) => (
                      <button key={c} type="button" onClick={() => setEditClassKey(c)}
                        className={`flex-1 rounded border px-3 py-1.5 text-center font-mono text-label-mono font-bold transition-all ${
                          editClassKey === c ? "border-transparent text-white" : "border-outline-variant text-on-surface-variant"
                        }`}
                        style={editClassKey === c ? { backgroundColor: classConfig[c].hex } : undefined}
                      >
                        {classConfig[c].label}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="font-sans text-body-base font-bold" style={{ color: displayClassCfg.hex }}>{displayClassCfg.label}</p>
                )}
              </div>

              {/* Target Qty */}
              <div>
                <label className="mb-1 block font-mono text-label-mono text-on-surface-variant">Target Qty</label>
                {editMode ? (
                  <Input type="number" min={1} value={editQtyTarget} onChange={(e) => setEditQtyTarget(Number(e.target.value))} className="w-full border-outline-variant" />
                ) : (
                  <p className="font-sans text-body-base text-on-surface">{order.qtyTarget.toLocaleString()} units</p>
                )}
              </div>

              {/* Due Label */}
              <div>
                <label className="mb-1 block font-mono text-label-mono text-on-surface-variant">Due</label>
                {editMode ? (
                  <Input value={editDueLabel} onChange={(e) => setEditDueLabel(e.target.value)} className="w-full border-outline-variant" />
                ) : (
                  <p className="font-sans text-body-base text-on-surface">{order.dueLabel}</p>
                )}
              </div>

              {/* Status */}
              <div>
                <label className="mb-1 block font-mono text-label-mono text-on-surface-variant">Status</label>
                {editMode ? (
                  <div className="flex gap-2">
                    {STATUS_OPTIONS.map((opt) => (
                      <button key={opt.value} type="button" onClick={() => setEditStatus(opt.value)}
                        className={`rounded border px-3 py-1.5 font-mono text-label-mono transition-all ${
                          editStatus === opt.value ? "border-tertiary-fixed bg-tertiary-fixed/10 text-tertiary-fixed-dim" : "border-outline-variant text-on-surface-variant"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="font-sans text-body-base text-on-surface capitalize">{order.status}</p>
                )}
              </div>

              {/* Urgent */}
              <div>
                <label className="mb-1 block font-mono text-label-mono text-on-surface-variant">Priority</label>
                {editMode ? (
                  <button type="button" role="switch" aria-checked={editUrgent} onClick={() => setEditUrgent(!editUrgent)}
                    className={`relative inline-flex h-6 w-11 shrink-0 rounded-full border-2 border-transparent transition-colors ${editUrgent ? "bg-class-b" : "bg-outline-variant"}`}
                  >
                    <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${editUrgent ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                ) : (
                  <p className="font-sans text-body-base text-on-surface">{order.urgent ? "Urgent" : "Normal"}</p>
                )}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <StatTile label="TARGET QTY" value={order.qtyTarget.toLocaleString()} unit="units" />
            <StatTile label="PROCESSED" value={order.qtyProcessed.toLocaleString()} unit="units" />
            <StatTile label="REMAINING" value={(order.qtyTarget - order.qtyProcessed).toLocaleString()} unit="units" />
            <StatTile label="PROGRESS" value={`${progress}`} unit="%" />
          </div>
        </div>

        {/* Progress + Quick Actions (1 col) */}
        <div className="lg:col-span-1 space-y-6">
          {/* Progress bar */}
          <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-sm">
            <h2 className="mb-4 font-sans text-title-sm text-on-surface">Progress</h2>
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-label-mono text-on-surface-variant">{order.qtyProcessed.toLocaleString()} / {order.qtyTarget.toLocaleString()}</span>
              <span className="font-sans text-headline-md font-bold text-on-surface">{progress}%</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-surface-container-highest">
              <div className="h-full bg-tertiary-fixed-dim transition-all duration-700 ease-out" style={{ width: `${Math.min(100, progress)}%` }} />
            </div>
          </div>

          {/* Quick status change (non-edit mode) */}
          {!editMode && (
            <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-sm">
              <h2 className="mb-3 font-sans text-title-sm text-on-surface">Update Status</h2>
              <div className="space-y-2">
                {STATUS_OPTIONS.filter((o) => o.value !== order.status).map((opt) => (
                  <button
                    key={opt.value}
                    onClick={async () => {
                      await supabase.from("orders").update({ status: opt.value }).eq("id", order.id);
                      setOrder({ ...order, status: opt.value });
                    }}
                    className="w-full rounded-lg border border-outline-variant px-4 py-2.5 text-left font-sans text-body-base transition-colors hover:border-outline hover:bg-surface-container"
                  >
                    Move to <span className="font-semibold">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Activity Log (full width) */}
        <div className="lg:col-span-3 rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-sans text-title-sm text-on-surface">Activity Log</h2>
            <div className="flex gap-2">
              <div className="relative">
                <button onClick={() => setShowEventFilter(!showEventFilter)}
                  className={`rounded border p-1.5 ${eventFilter ? "border-tertiary-fixed text-tertiary-fixed-dim" : "border-transparent text-on-surface-variant hover:border-outline-variant"}`}
                >
                  <Filter size={20} />
                </button>
                {showEventFilter && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowEventFilter(false)} />
                    <div className="absolute right-0 top-full z-20 mt-1 w-48 rounded-lg border border-outline-variant bg-surface-container-lowest py-1 shadow-lg">
                      <button onClick={() => { setEventFilter(null); setShowEventFilter(false); }} className="w-full px-4 py-2 text-left font-sans text-body-base text-on-surface hover:bg-surface-container">All events</button>
                      {uniqueEventTypes.map((evt) => (
                        <button key={evt} onClick={() => { setEventFilter(evt); setShowEventFilter(false); }}
                          className={`w-full px-4 py-2 text-left font-sans text-body-base hover:bg-surface-container ${eventFilter === evt ? "text-tertiary-fixed-dim bg-tertiary-fixed/10" : "text-on-surface"}`}
                        >{evt}</button>
                      ))}
                    </div>
                  </>
                )}
              </div>
              <button onClick={handleDownload} className="rounded border border-transparent p-1.5 text-on-surface-variant hover:border-outline-variant">
                <Download size={20} />
              </button>
            </div>
          </div>
          {eventFilter && (
            <div className="mb-3">
              <span className="inline-flex items-center gap-1 rounded-full border border-tertiary-fixed bg-tertiary-fixed/10 px-3 py-1 font-mono text-label-mono text-tertiary-fixed-dim">
                {eventFilter} <button onClick={() => setEventFilter(null)}><X size={14} /></button>
              </span>
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-outline-variant/50 bg-surface-container-low">
                  <th className="px-4 py-3 font-mono text-label-mono text-on-surface-variant">TIME</th>
                  <th className="px-4 py-3 font-mono text-label-mono text-on-surface-variant">EVENT</th>
                  <th className="px-4 py-3 font-mono text-label-mono text-on-surface-variant">DETAILS</th>
                  <th className="px-4 py-3 text-right font-mono text-label-mono text-on-surface-variant">OPERATOR</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30">
                {filteredActivities.map((a, i) => (
                  <tr key={i} className="transition-colors hover:bg-surface">
                    <td className="px-4 py-3 font-mono text-label-mono text-on-surface-variant">{a.time}</td>
                    <td className="px-4 py-3"><EventChip event={a.event} tone={a.tone} /></td>
                    <td className="px-4 py-3 font-sans text-body-base text-on-surface">{a.details}</td>
                    <td className="px-4 py-3 text-right font-mono text-label-mono text-on-surface-variant">{a.operator}</td>
                  </tr>
                ))}
                {filteredActivities.length === 0 && (
                  <tr><td colSpan={4} className="px-4 py-8 text-center font-mono text-label-mono text-on-surface-variant">No activities match the filter.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
