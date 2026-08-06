import { useEffect, useState } from "react";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageHeader from "@/components/shared/PageHeader";
import { api } from "@/lib/api";
import { usePageContext } from "@/lib/pageContext";
import type { WeighLog } from "@/types";

interface ClassRow {
  id: number;
  name: string;
  classKey: string;
  mateWeight: string;
  mangoWeight: string;
}

export default function ClassesPage() {
  const { setTitle, setLogs } = usePageContext();
  const [rows, setRows] = useState<ClassRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [newClass, setNewClass] = useState<ClassRow>({
    id: 0,
    name: "",
    classKey: "",
    mateWeight: "",
    mangoWeight: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    setTitle("Classes");
  }, [setTitle]);

  useEffect(() => {
    api<ClassRow[]>("/classes").then((data) => { setRows(data); setLoading(false); }).catch(() => setLoading(false));
    api<WeighLog[]>("/weigh-logs?limit=50").then(setLogs).catch(() => {});
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleAdd = () => {
    if (!newClass.name.trim()) {
      setError("Class name is required.");
      return;
    }
    setRows((prev) => [...prev, { ...newClass }]);
    setNewClass({ name: "", mateWeight: "", mangoWeight: "" });
    setShowModal(false);
    setError("");
  };

  const handleEditSave = (idx: number, field: keyof ClassRow, value: string) => {
    setRows((prev) => {
      const updated = [...prev];
      updated[idx] = { ...updated[idx], [field]: value };
      return updated;
    });
  };

  return (
    <div>
      <PageHeader
        title="Classes"
        subtitle="Client based classes"
        note="can create class but cannot edit and delete"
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
                <th className="w-1/3 px-6 py-3 font-mono text-label-mono uppercase tracking-wider text-on-surface-variant">
                  Class Name
                </th>
                <th className="w-1/3 px-6 py-3 font-mono text-label-mono uppercase tracking-wider text-on-surface-variant">
                  Mate Weight
                </th>
                <th className="w-1/3 px-6 py-3 font-mono text-label-mono uppercase tracking-wider text-on-surface-variant">
                  Mango Weight
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/50">
              {rows.map((row, i) => (
                <tr
                  key={i}
                  className="transition-colors hover:bg-surface-container-low group"
                  onDoubleClick={() => row.name && setEditingIdx(i)}
                >
                  <td className="h-16 px-6 font-sans text-body-base text-on-surface">
                    {editingIdx === i ? (
                      <input
                        type="text"
                        value={row.name}
                        onChange={(e) => handleEditSave(i, "name", e.target.value)}
                        onBlur={() => setEditingIdx(null)}
                        onKeyDown={(e) => e.key === "Enter" && setEditingIdx(null)}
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
                        type="text"
                        value={row.mateWeight}
                        onChange={(e) => handleEditSave(i, "mateWeight", e.target.value)}
                        onBlur={() => setEditingIdx(null)}
                        onKeyDown={(e) => e.key === "Enter" && setEditingIdx(null)}
                        className="w-full border-b border-outline-variant bg-transparent outline-none focus:border-tertiary-fixed"
                      />
                    ) : (
                      row.mateWeight || "—"
                    )}
                  </td>
                  <td className="h-16 border-l border-outline-variant/30 px-6 font-mono text-label-mono text-on-surface-variant group-hover:border-outline-variant/50">
                    {editingIdx === i ? (
                      <input
                        type="text"
                        value={row.mangoWeight}
                        onChange={(e) => handleEditSave(i, "mangoWeight", e.target.value)}
                        onBlur={() => setEditingIdx(null)}
                        onKeyDown={(e) => e.key === "Enter" && setEditingIdx(null)}
                        className="w-full border-b border-outline-variant bg-transparent outline-none focus:border-tertiary-fixed"
                      />
                    ) : (
                      row.mangoWeight || "—"
                    )}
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
                  Mate Weight
                </label>
                <input
                  type="text"
                  value={newClass.mateWeight}
                  onChange={(e) => setNewClass((c) => ({ ...c, mateWeight: e.target.value }))}
                  placeholder="e.g. 300g"
                  className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 font-mono text-label-mono text-on-surface outline-none focus:border-tertiary-fixed"
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-label-mono text-on-surface-variant">
                  Mango Weight
                </label>
                <input
                  type="text"
                  value={newClass.mangoWeight}
                  onChange={(e) => setNewClass((c) => ({ ...c, mangoWeight: e.target.value }))}
                  placeholder="e.g. 200g"
                  className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 font-mono text-label-mono text-on-surface outline-none focus:border-tertiary-fixed"
                />
              </div>

              {error && (
                <p className="font-mono text-label-mono text-error">{error}</p>
              )}

              <div className="flex gap-3 pt-2">
                <Button
                  onClick={handleAdd}
                  className="flex-1 bg-primary text-on-primary font-mono text-label-mono"
                >
                  Add Class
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
