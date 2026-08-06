import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/supabase";
import { usePageContext } from "@/lib/pageContext";
import { classConfig } from "@/lib/classes";
import type { ClassKey, Order } from "@/types";

const STATUS_OPTIONS: { value: Order["status"]; label: string }[] = [
  { value: "pending", label: "Pending — awaiting processing" },
  { value: "due", label: "Due — ready to process" },
  { value: "processing", label: "Processing — in progress" },
];

const CLASS_OPTIONS: ClassKey[] = ["A", "B", "C"];

export default function CreateOrderPage() {
  const navigate = useNavigate();
  const { setTitle, setBreadcrumb } = usePageContext();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Form state
  const [company, setCompany] = useState("");
  const [title, setTitleField] = useState("");
  const [classKey, setClassKey] = useState<ClassKey>("A");
  const [qtyTarget, setQtyTarget] = useState(100);
  const [dueLabel, setDueLabel] = useState("");
  const [status, setStatus] = useState<Order["status"]>("pending");
  const [urgent, setUrgent] = useState(false);

  useEffect(() => {
    setTitle("New Order");
    setBreadcrumb([
      { label: "Orders", href: "/orders" },
      { label: "New" },
    ]);
  }, [setTitle, setBreadcrumb]);

  const validate = (): string | null => {
    if (!company.trim()) return "Company name is required.";
    if (company.trim().length < 2) return "Company name must be at least 2 characters.";
    if (qtyTarget < 1) return "Target quantity must be at least 1.";
    if (qtyTarget > 1_000_000) return "Target quantity is unreasonably large.";
    if (!dueLabel.trim()) return "Due date / label is required.";
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError("");
    setSubmitting(true);

    const { error: insertError } = await supabase.from("orders").insert({
      company: company.trim(),
      title: title.trim() || null,
      class_key: classKey,
      qty_target: qtyTarget,
      qty_processed: 0,
      due_label: dueLabel.trim(),
      status,
      urgent,
      started_label: status === "processing" ? new Date().toLocaleDateString() : null,
    });

    setSubmitting(false);

    if (insertError) {
      setError(insertError.message);
    } else {
      setSuccess(true);
      setTimeout(() => navigate("/orders"), 800);
    }
  };

  const selectedClass = classConfig[classKey];

  return (
    <div className="mx-auto max-w-2xl">
      {/* Header */}
      <div className="mb-8 flex items-center gap-4">
        <button
          onClick={() => navigate("/orders")}
          className="flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="font-sans text-display-lg font-bold text-on-surface">
            Create New Order
          </h1>
          <p className="mt-1 text-on-surface-variant">
            Fill in the details below to register a new processing order.
          </p>
        </div>
      </div>

      {/* Success state */}
      {success && (
        <div className="mb-6 flex items-center gap-3 rounded-lg border border-class-a/30 bg-class-a/5 p-4">
          <Check size={20} className="text-class-a" />
          <span className="font-sans text-body-base font-medium text-class-a">
            Order created successfully. Redirecting…
          </span>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="mb-6 rounded-lg border border-error/30 bg-error/5 p-4">
          <p className="font-sans text-body-base text-error">{error}</p>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-sm">
          {/* Company */}
          <div className="mb-5">
            <label className="mb-1.5 block font-sans text-body-base font-medium text-on-surface">
              Company <span className="text-error">*</span>
            </label>
            <Input
              type="text"
              placeholder="e.g. Acme Global Logistics"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full border-outline-variant"
            />
          </div>

          {/* Title */}
          <div className="mb-5">
            <label className="mb-1.5 block font-sans text-body-base font-medium text-on-surface">
              Title / Description
            </label>
            <Input
              type="text"
              placeholder="e.g. Q4 Export Batch"
              value={title}
              onChange={(e) => setTitleField(e.target.value)}
              className="w-full border-outline-variant"
            />
            <p className="mt-1 font-mono text-label-mono text-on-surface-variant">
              Optional — a short label to identify this order.
            </p>
          </div>

          {/* Class + Target row */}
          <div className="mb-5 grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-sans text-body-base font-medium text-on-surface">
                Class <span className="text-error">*</span>
              </label>
              <div className="flex gap-2">
                {CLASS_OPTIONS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setClassKey(c)}
                    className={`flex-1 rounded-lg border px-4 py-2.5 text-center font-mono text-label-mono font-bold transition-all ${
                      classKey === c
                        ? "border-transparent text-white"
                        : "border-outline-variant text-on-surface-variant hover:border-outline"
                    }`}
                    style={
                      classKey === c
                        ? { backgroundColor: classConfig[c].hex }
                        : undefined
                    }
                  >
                    {classConfig[c].label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="mb-1.5 block font-sans text-body-base font-medium text-on-surface">
                Target Quantity <span className="text-error">*</span>
              </label>
              <Input
                type="number"
                min={1}
                max={1_000_000}
                value={qtyTarget}
                onChange={(e) => setQtyTarget(Number(e.target.value))}
                className="w-full border-outline-variant"
              />
              <p className="mt-1 font-mono text-label-mono text-on-surface-variant">
                Number of units to process.
              </p>
            </div>
          </div>

          {/* Due label */}
          <div className="mb-5">
            <label className="mb-1.5 block font-sans text-body-base font-medium text-on-surface">
              Due Date / Label <span className="text-error">*</span>
            </label>
            <Input
              type="text"
              placeholder="e.g. 12:30 PM, Tomorrow, or Oct 24"
              value={dueLabel}
              onChange={(e) => setDueLabel(e.target.value)}
              className="w-full border-outline-variant"
            />
          </div>

          {/* Status */}
          <div className="mb-5">
            <label className="mb-1.5 block font-sans text-body-base font-medium text-on-surface">
              Status
            </label>
            <div className="flex flex-wrap gap-2">
              {STATUS_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setStatus(opt.value)}
                  className={`rounded-lg border px-4 py-2 text-left font-sans text-body-base transition-all ${
                    status === opt.value
                      ? "border-tertiary-fixed bg-tertiary-fixed/10 text-tertiary-fixed-dim"
                      : "border-outline-variant text-on-surface-variant hover:border-outline"
                  }`}
                >
                  <span className="block font-medium">{opt.value}</span>
                  <span className="block font-mono text-label-mono opacity-70">
                    {opt.label.split(" — ")[1]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Urgent toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              role="switch"
              aria-checked={urgent}
              onClick={() => setUrgent(!urgent)}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                urgent ? "bg-class-b" : "bg-outline-variant"
              }`}
            >
              <span
                className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                  urgent ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
            <div>
              <span className="font-sans text-body-base font-medium text-on-surface">
                Mark as Urgent
              </span>
              <p className="font-mono text-label-mono text-on-surface-variant">
                Urgent orders appear highlighted in the dashboard.
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Button
            type="submit"
            disabled={submitting || success}
            className="flex items-center gap-2 font-sans text-body-base"
          >
            {submitting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Creating…
              </>
            ) : (
              "Create Order"
            )}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/orders")}
            className="font-sans text-body-base"
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
