import { useState } from "react";
import { Search, Grid3X3, List, Filter, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import OrderCard from "@/components/orders/OrderCard";
import { ordersGrid } from "@/data/mockData";
import { usePageContext } from "@/lib/pageContext";

export default function OrdersPage() {
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const { setTitle } = usePageContext();

  useState(() => {
    setTitle("Orders");
  });

  const filtered = ordersGrid.filter(
    (o) =>
      o.company.toLowerCase().includes(search.toLowerCase()) ||
      o.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Page Header & Controls */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="font-sans text-display-lg font-bold text-on-surface">
          Orders
        </h1>

        {/* Toolbar */}
        <div className="flex items-center gap-3 rounded-lg border border-outline-variant bg-surface-container-lowest p-2 shadow-sm">
          {/* Search */}
          <div className="relative min-w-[200px] flex-1">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
            />
            <Input
              type="text"
              placeholder="search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-transparent bg-transparent pl-9 focus-visible:ring-0"
            />
          </div>

          <div className="mx-1 h-6 w-px bg-outline-variant" />

          {/* Grid/List toggle */}
          <div className="flex rounded border border-outline-variant bg-surface-container p-0.5">
            <button
              onClick={() => setViewMode("grid")}
              className={`rounded border p-1 transition-colors ${
                viewMode === "grid"
                  ? "border-outline-variant bg-surface-container-lowest text-on-surface shadow-sm"
                  : "border-transparent text-on-surface-variant hover:bg-surface-container"
              }`}
            >
              <Grid3X3 size={18} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`rounded border p-1 transition-colors ${
                viewMode === "list"
                  ? "border-outline-variant bg-surface-container-lowest text-on-surface shadow-sm"
                  : "border-transparent text-on-surface-variant hover:bg-surface-container"
              }`}
            >
              <List size={18} />
            </button>
          </div>

          <div className="mx-1 h-6 w-px bg-outline-variant" />

          {/* Filter button */}
          <button className="flex items-center gap-2 rounded border border-transparent px-3 py-1.5 font-sans text-body-base text-on-surface-variant transition-colors hover:border-outline-variant hover:bg-surface-container">
            <span>Filter by company</span>
            <Filter size={14} />
          </button>
        </div>
      </div>

      {/* Orders Grid/List */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24">
          <PackageIcon size={48} className="mb-4 text-surface-container-highest" />
          <p className="font-mono text-label-mono text-on-surface-variant">
            No orders match your search
          </p>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}

          {/* Create New Order card */}
          <div className="flex cursor-pointer flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-outline-variant bg-surface-container/30 p-6 transition-colors hover:border-tertiary-fixed">
            <Plus size={32} className="text-on-surface-variant" />
            <span className="font-mono text-label-mono text-on-surface-variant">
              Create New Order
            </span>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {filtered.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
}

function PackageIcon({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
    >
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  );
}
