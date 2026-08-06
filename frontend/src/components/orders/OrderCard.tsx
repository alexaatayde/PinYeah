import { Link } from "react-router-dom";
import type { Order } from "@/types";
import { classConfig } from "@/lib/classes";
import StatusPill from "@/components/shared/StatusPill";
import ClassPill from "@/components/shared/ClassPill";
import { Package, MoreVertical } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";

interface OrderCardProps {
  order: Order;
}

export default function OrderCard({ order }: OrderCardProps) {
  const cfg = classConfig[order.classKey];
  const statusLabel =
    order.status === "due"
      ? "Order due"
      : order.status === "processing"
        ? "Processing"
        : "Pending";

  return (
    <div className="relative flex flex-col gap-4 overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest p-6 transition-colors hover:border-tertiary-fixed group">
      {/* Clickable overlay — navigates to detail */}
      <Link
        to={`/orders/${order.id}`}
        className="absolute inset-0 z-0"
        aria-label={`View order ${order.id}`}
      />

      {/* Top color strip */}
      <div
        className="absolute top-0 left-0 h-1 w-full"
        style={{ backgroundColor: cfg.hex }}
      />

      {/* Header: status + kebab */}
      <div className="relative z-10 flex items-start justify-between">
        <StatusPill label={statusLabel} />
        <DropdownMenu>
          <DropdownMenuTrigger className="text-on-surface-variant opacity-0 transition-opacity group-hover:opacity-100">
            <MoreVertical size={20} />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>
              <Link to={`/orders/${order.id}`} className="w-full text-left">
                View details
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => alert(`Edit order ${order.id}`)}>
              Edit order
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => alert(`Cancel order ${order.id}`)}>
              Cancel order
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Icon placeholder */}
      <div className="relative z-10 flex flex-1 items-center justify-center py-8">
        <Package size={48} className="text-surface-container-highest" />
      </div>

      {/* Footer: company + QTY + class */}
      <div className="relative z-10 flex flex-col gap-1">
        <h3 className="truncate font-sans text-title-sm text-on-surface">
          {order.company}
        </h3>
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
