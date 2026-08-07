import { useEffect, useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageHeader from "@/components/shared/PageHeader";
import { api, ApiError } from "@/lib/api";
import { usePageContext } from "@/lib/pageContext";
import type { WeighLog } from "@/types";

interface ClassRow {
  id: number;
  name: string;
  classKey: string;
  minWeight: number;
  maxWeight: number;
  rangeLabel: string;
}

export default function ClassesPage() {
  const { setTitle, setLogs } = usePageContext();
  const [rows, setRows] = useState<ClassRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [editValues, setEditValues] = useState<Partial<ClassRow>>({});
  const [showModal, setShowModal] = useState(false);
  const [newClass, setNewClass] = useState({ name: "", minWeight: "", maxWeight: "" });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setTitle("Classes");
  }, [setTitle]);

  useEffect(() => {
    api<ClassRow[]>("/classes").then((data) => { setRows(data); setLoading(false); }).catch(() => setLoading(false));
    api<WeighLog[]>("/weigh-logs?limit=50").then(setLogs).catch(() => {});
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleAdd = async () => {
    if (!newClass.name.trim()) {
      setError("Class name is required.");
      return;
    }
    const minW = Number(newClass.minWeight);
    const maxW = Number(newClass.maxWeight);
    if (isNaN(minW) || minW <= 0) {
      setError("Min weight must be a positive number.");
      return;
    }
    if (isNaN(maxW) || maxW <= 0) {
      setError("Max weight must be a positive number.");
      return;
    }
    setError("");
    setSaving(true);
    try {
      const created = await api<ClassRow>("/classes", {
        method: "POST",
        body: JSON.stringify({ name: newClass.name.trim(), minWeight: minW, maxWeight: maxW }),
      });
      setRows((prev) => [...prev, created]);
      setNewClass({ name: "", minWeight: "", maxWeight: "" });
      setShowModal(false);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Failed to create class");
    } finally {
      setSaving(false);
    }
  };

  const startEditing = (idx: number) => {
    setEditingIdx(idx);
    setEditValues({ ...rows[idx] });
  };

  const cancelEditing = () => {
    setEditingIdx(null);
    setEditValues({});
  };

  const saveEditing = async () => {
    if (editingIdx === null) return;
    const row = rows[editingIdx];
    if (!row) return;

    const body: Record<string, unknown> = {};
    if (editValues.name !== undefined && editValues.name !== row.name) body.name = editValues.name;
    if (editValues.minWeight !== undefined && editValues.minWeight !== row.minWeight) body.minWeight = editValues.minWeight;
    if (editValues.maxWeight !== undefined && editValues.maxWeight !== row.maxWeight) body.maxWeight = editValues.maxWeight;

    setEditingIdx(null);
    setEditValues({});

    if (Object.keys(body).length === 0) return;

    try {
      const updated = await api<ClassRow>(`/classes/${row.id}`, { method: "PATCH", body: JSON.stringify(body) });
      setRows((prev) => prev.map((r, i) => (i === editingIdx ? updated : r)));
    } catch {
      // ignore — keep old row value
    }
  };

  const handleDelete = async (idx: number) => {
    const row = rows[idx];
    if (!row) return;
    // Optimistic removal
    setRows((prev) => prev.filter((_, i) => i !== idx));
    try {
      await api(`/classes/${row.id}`, { method: "DELETE" });
    } catch {
      // Revert on failure
      setRows((prev) => {
        const copy = [...prev];
        copy.splice(idx, 0, row);
        return copy;
      });
    }
  };

  return (
    <div>
      <PageHeader
        title="Classes"
        subtitle="Manage weight class definitions"
        note="Double-click a row to edit. Changes are saved to the database."
        actions={
          <Button
            onClick={() => setShowModal(true)}
            className="bg-primary text-on-primary font-mono text-label-mono hover:bg-on-primary-fixed-variant shadow-sm"
          >
            <Plus size={16} className="mr-2" />
            Add classes
          </Button>
        }
      />

      {/* Data Table */}
      <div className="overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container">
                <th className="w-1/4 px-6 py-3 font-mono text-label-mono uppercase tracking-wider text-on-surface-variant">
                  Class Name
                </th>
                <th className="w-1/4 px-6 py-3 font-mono text-label-mono uppercase tracking-wider text-on-surface-variant">
                  Min Weight (g)
                </th>
                <th className="w-1/4 px-6 py-3 font-mono text-label-mono uppercase tracking-wider text-on-surface-variant">
                  Max Weight (g)
                </th>
                <th className="w-1/4 px-6 py-3 font-mono text-label-mono uppercase tracking-wider text-on-surface-variant">
                  Range
                </th>
                <th className="w-12 px-2 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/50">
              {rows.map((row, i) => (
                <tr
                  key={i}
                  className="transition-colors hover:bg-surface-container-low group"
                  onDoubleClick={() => row.name && startEditing(i)}
                >
                  <td className="h-16 px-6 font-sans text-body-base text-on-surface">
                    {editingIdx === i ? (
                      <input
                        type="text"
                        value={editValues.name ?? row.name}
                        onChange={(e) => setEditValues((ev) => ({ ...ev, name: e.target.value }))}
                        onKeyDown={(e) => { if (e.key === "Enter") saveEditing(); if (e.key === "Escape") cancelEditing(); }}
                        onBlur={saveEditing}
                        autoFocus
                        className="w-full border-b border-outline-variant bg-transparent outline-none focus:border-tertiary-fixed"
                      />
                    ) : (
                      <span className={row.name ? "" : "text-on-surface-variant/30"}>
                        {row.name || "—"}
                      </span>
                    )}
                  </td>
                  <td className="h-16 border-l border-outline-variant/30 px-6 font-mono text-label-mono text-on-surface-variant group-hover:border-outline-variant/50">
                    {editingIdx === i ? (
                      <input
                        type="number"
                        value={editValues.minWeight ?? row.minWeight}
                        onChange={(e) => setEditValues((ev) => ({ ...ev, minWeight: Number(e.target.value) }))}
                        onKeyDown={(e) => { if (e.key === "Enter") saveEditing(); if (e.key === "Escape") cancelEditing(); }}
                        onBlur={saveEditing}
                        className="w-full border-b border-outline-variant bg-transparent outline-none focus:border-tertiary-fixed"
                      />
                    ) : (
                      row.minWeight ?? "—"
                    )}
                  </td>
                  <td className="h-16 border-l border-outline-variant/30 px-6 font-mono text-label-mono text-on-surface-variant group-hover:border-outline-variant/50">
                    {editingIdx === i ? (
                      <input
                        type="number"
                        value={editValues.maxWeight ?? row.maxWeight}
                        onChange={(e) => setEditValues((ev) => ({ ...ev, maxWeight: Number(e.target.value) }))}
                        onKeyDown={(e) => { if (e.key === "Enter") saveEditing(); if (e.key === "Escape") cancelEditing(); }}
                        onBlur={saveEditing}
                        className="w-full border-b border-outline-variant bg-transparent outline-none focus:border-tertiary-fixed"
                      />
                    ) : (
                      row.maxWeight ?? "—"
                    )}
                  </td>
                  <td className="h-16 border-l border-outline-variant/30 px-6 font-mono text-label-mono text-on-surface-variant group-hover:border-outline-variant/50">
                    {row.rangeLabel || "—"}
                  </td>
                  <td className="h-16 px-2 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        onClick={() => setEditingIdx(editingIdx === i ? null : i)}
                        className="text-on-surface-variant/40 hover:text-primary transition-colors"
                        title="Edit class"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(i)}
                        className="text-on-surface-variant/40 hover:text-error transition-colors"
                        title="Delete class"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Class Modal */}
      {showModal && (
        <>
          <div className="fixed inset-0 z-50 bg-black/30" onClick={() => setShowModal(false)} />
          <div className="fixed top-1/2 left-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-sans text-title-sm font-semibold text-on-surface">
                Add New Class
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-on-surface-variant hover:text-on-surface"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1 block font-mono text-label-mono text-on-surface-variant">
                  Class Name
                </label>
                <input
                  type="text"
                  value={newClass.name}
                  onChange={(e) => setNewClass((c) => ({ ...c, name: e.target.value }))}
                  placeholder="e.g. Class D"
                  className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 font-sans text-body-base text-on-surface outline-none focus:border-tertiary-fixed"
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-label-mono text-on-surface-variant">
                  Min Weight (g)
                </label>
                <input
                  type="number"
                  value={newClass.minWeight}
                  onChange={(e) => setNewClass((c) => ({ ...c, minWeight: e.target.value }))}
                  placeholder="e.g. 450"
                  className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 font-mono text-label-mono text-on-surface outline-none focus:border-tertiary-fixed"
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-label-mono text-on-surface-variant">
                  Max Weight (g)
                </label>
                <input
                  type="number"
                  value={newClass.maxWeight}
                  onChange={(e) => setNewClass((c) => ({ ...c, maxWeight: e.target.value }))}
                  placeholder="e.g. 500"
                  className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 font-mono text-label-mono text-on-surface outline-none focus:border-tertiary-fixed"
                />
              </div>

              {error && (
                <p className="font-mono text-label-mono text-error">{error}</p>
              )}

              <div className="flex gap-3 pt-2">
                <Button
                  onClick={handleAdd}
                  disabled={saving}
                  className="flex-1 bg-primary text-on-primary font-mono text-label-mono disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Add Class"}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowModal(false)}
                  className="flex-1 font-mono text-label-mono"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
