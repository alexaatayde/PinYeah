import { Link } from "react-router-dom";
import type { Order } from "@/types";
import ClassPill from "@/components/shared/ClassPill";

interface DashboardOrderCardProps {
  order: Order;
}

export default function DashboardOrderCard({ order }: DashboardOrderCardProps) {
  const isUrgent = order.urgent;
  const isDimmed = order.dueLabel === "Oct 28";

  return (
    <Link
      to={`/orders/${order.id}`}
      className={`min-w-[280px] flex flex-col justify-between rounded-lg border border-outline-variant bg-surface-container-lowest p-6 shadow-sm snap-start relative overflow-hidden group hover:border-outline transition-colors cursor-pointer ${
        isDimmed ? "opacity-70 hover:opacity-100" : ""
      }`}
    >
      {isUrgent && (
        <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-class-b to-transparent opacity-50" />
      )}

      <div className="mb-6 flex items-start justify-between">
        <span className="font-mono text-label-mono text-on-surface-variant">
          Order due
        </span>
        <span
          className={`font-mono text-label-mono font-bold ${
            isUrgent ? "text-class-b" : "text-on-surface-variant"
          }`}
        >
          {order.dueLabel}
        </span>
      </div>

      <div className="mb-4">
        <h3 className="mb-1 truncate font-sans text-title-sm text-on-surface">
          {order.company}
        </h3>
        <p className="font-sans text-body-base text-on-surface-variant">
          ID: #{order.id}
        </p>
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-surface-variant pt-4">
        <span className="font-mono text-label-mono text-on-surface">
          QTY {order.qtyProcessed}/{order.qtyTarget}
        </span>
        <ClassPill classKey={order.classKey} />
      </div>
    </Link>
  );
}
