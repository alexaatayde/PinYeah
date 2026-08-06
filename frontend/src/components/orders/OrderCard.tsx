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
    <Link
      to={`/orders/${order.id}`}
      className="relative flex flex-col gap-4 overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest p-6 transition-colors hover:border-tertiary-fixed group"
    >
      {/* Top color strip */}
      <div
        className="absolute top-0 left-0 h-1 w-full"
        style={{ backgroundColor: cfg.hex }}
      />

      {/* Header: status + kebab */}
      <div className="flex items-start justify-between">
        <StatusPill label={statusLabel} />
        <DropdownMenu>
          <DropdownMenuTrigger className="rounded-full p-1 text-on-surface-variant opacity-0 transition-all hover:bg-surface-container-high group-hover:opacity-100">
            <MoreVertical size={20} />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>View details</DropdownMenuItem>
            <DropdownMenuItem>Edit order</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Cancel order</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Icon placeholder */}
      <div className="flex flex-1 items-center justify-center py-4">
        <Package size={40} className="text-surface-container-highest" />
      </div>

      {/* Footer: company + QTY + class */}
      <div className="flex flex-col gap-1">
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
    </Link>
  );
}
