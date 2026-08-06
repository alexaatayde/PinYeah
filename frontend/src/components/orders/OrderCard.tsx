import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { Order } from "@/types";
import { classConfig } from "@/lib/classes";
import { api } from "@/lib/api";
import StatusPill from "@/components/shared/StatusPill";
import ClassPill from "@/components/shared/ClassPill";
import { Package, MoreVertical, Trash2, Pencil, ExternalLink } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";

interface OrderCardProps {
  order: Order;
}

export default function OrderCard({ order }: OrderCardProps) {
  const navigate = useNavigate();
  const [confirmDelete, setConfirmDelete] = useState(false);

  const cfg = classConfig[order.classKey];
  const statusLabel =
    order.status === "due" ? "Order due"
    : order.status === "processing" ? "Processing"
    : "Pending";

  const handleDelete = async () => {
    await api(`/orders/${order.id}`, { method: "DELETE" }).catch(() => {});
    setConfirmDelete(false);
  };

  return (
    <div className="relative flex flex-col gap-4 overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest p-6 transition-colors hover:border-tertiary-fixed group">
      {/* Clickable overlay */}
      <Link to={`/orders/${order.id}`} className="absolute inset-0 z-0" aria-label={`View order ${order.id}`} />

      {/* Top color strip */}
      <div className="absolute top-0 left-0 h-1 w-full" style={{ backgroundColor: cfg.hex }} />

      {/* Header */}
      <div className="relative z-10 flex items-start justify-between">
        <StatusPill label={statusLabel} />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className="rounded p-1 text-on-surface-variant opacity-0 transition-opacity group-hover:opacity-100 hover:bg-surface-container-high"
              onClick={(e) => e.preventDefault()}
            >
              <MoreVertical size={20} />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem onClick={() => navigate(`/orders/${order.id}`)}>
              <ExternalLink size={14} className="mr-2" /> View details
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => navigate(`/orders/${order.id}?edit=true`)}>
              <Pencil size={14} className="mr-2" /> Edit order
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {!confirmDelete ? (
              <DropdownMenuItem
                onClick={(e) => { e.stopPropagation(); setConfirmDelete(true); }}
                className="text-error focus:bg-error/10 focus:text-error"
              >
                <Trash2 size={14} className="mr-2" /> Delete order
              </DropdownMenuItem>
            ) : (
              <div className="px-2 py-1.5">
                <p className="mb-2 font-sans text-label-mono text-error">Confirm delete?</p>
                <div className="flex gap-2">
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(); }}
                    className="flex-1 rounded bg-error px-2 py-1 font-mono text-[10px] text-white hover:bg-error/80"
                  >
                    Delete
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); setConfirmDelete(false); }}
                    className="flex-1 rounded border border-outline-variant px-2 py-1 font-mono text-[10px] text-on-surface-variant hover:bg-surface-container"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Icon */}
      <div className="relative z-10 flex flex-1 items-center justify-center py-8">
        <Package size={48} className="text-surface-container-highest" />
      </div>

      {/* Footer */}
      <div className="relative z-10 flex flex-col gap-1">
        <h3 className="truncate font-sans text-title-sm text-on-surface">{order.company}</h3>
        <p className="font-mono text-label-mono text-on-surface-variant">#{order.id}</p>
        <div className="mt-2 flex items-center justify-between">
          <span className="font-mono text-label-mono text-on-surface-variant">
            QTY {order.qtyProcessed}/{order.qtyTarget}
          </span>
          <ClassPill classKey={order.classKey} />
        </div>
      </div>
    </div>
  );
}
