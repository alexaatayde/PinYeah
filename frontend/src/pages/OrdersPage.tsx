import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Grid3X3, List, Filter, Plus, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import OrderCard from "@/components/orders/OrderCard";
import { api } from "@/lib/api";
import { usePageContext } from "@/lib/pageContext";
import type { Order, WeighLog } from "@/types";

export default function OrdersPage() {
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [companyFilter, setCompanyFilter] = useState<string | null>(null);
  const [showFilter, setShowFilter] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersWeighLogs, setOrdersWeighLogs] = useState<WeighLog[]>([]);
  const { setTitle, setLogs } = usePageContext();
  const navigate = useNavigate();
  const { orders: ordersGrid, loading } = useSupabaseOrders();

  useEffect(() => {
    setTitle("Orders");
  }, [setTitle]);

  useEffect(() => {
    api<Order[]>("/orders").then(setOrders).catch(() => {});
    api<WeighLog[]>("/weigh-logs").then(setOrdersWeighLogs).catch(() => {});
  }, []);

  useEffect(() => {
    setLogs(ordersWeighLogs);
  }, [ordersWeighLogs, setLogs]);

  // Unique list of companies for the filter
  const companies = useMemo(
    () => [...new Set(orders.map((o) => o.company))].sort(),
    [orders]
  );

  const filtered = orders.filter((o) => {
    const matchesSearch =
      o.company.toLowerCase().includes(search.toLowerCase()) ||
      o.id.toLowerCase().includes(search.toLowerCase());
    const matchesCompany = companyFilter ? o.company === companyFilter : true;
    return matchesSearch && matchesCompany;
  });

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
              className="border-none bg-transparent pl-9 focus-visible:ring-0"
            />
          </div>

          <div className="mx-1 h-6 w-px bg-outline-variant" />

          {/* Grid/List toggle */}
          <div className="flex rounded border border-outline-variant bg-surface-container p-0.5">
            <button
              onClick={() => setViewMode("grid")}
              className={`rounded p-1 transition-colors ${
                viewMode === "grid"
                  ? "bg-surface-container-lowest text-on-surface shadow-sm border border-outline-variant"
                  : "text-on-surface-variant hover:bg-surface-container"
              }`}
            >
              <Grid3X3 size={18} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`rounded p-1 transition-colors ${
                viewMode === "list"
                  ? "bg-surface-container-lowest text-on-surface shadow-sm border border-outline-variant"
                  : "text-on-surface-variant hover:bg-surface-container"
              }`}
            >
              <List size={18} />
            </button>
          </div>

          <div className="mx-1 h-6 w-px bg-outline-variant" />

          {/* Filter by company — dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowFilter(!showFilter)}
              className={`flex items-center gap-2 rounded border px-3 py-1.5 font-sans text-body-base transition-colors ${
                companyFilter
                  ? "border-tertiary-fixed bg-tertiary-fixed/10 text-tertiary-fixed-dim"
                  : "border-transparent text-on-surface-variant hover:border-outline-variant hover:bg-surface-container"
              }`}
            >
              <span>{companyFilter ? companyFilter : "Filter by company"}</span>
              {companyFilter ? (
                <X
                  size={14}
                  className="ml-1"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCompanyFilter(null);
                  }}
                />
              ) : (
                <Filter size={14} />
              )}
            </button>

            {showFilter && (
              <>
                {/* backdrop */}
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowFilter(false)}
                />
                <div className="absolute right-0 top-full z-20 mt-1 w-56 rounded-lg border border-outline-variant bg-surface-container-lowest py-1 shadow-lg">
                  <button
                    onClick={() => {
                      setCompanyFilter(null);
                      setShowFilter(false);
                    }}
                    className="w-full px-4 py-2 text-left font-sans text-body-base text-on-surface hover:bg-surface-container"
                  >
                    All companies
                  </button>
                  {companies.map((company) => (
                    <button
                      key={company}
                      onClick={() => {
                        setCompanyFilter(company);
                        setShowFilter(false);
                      }}
                      className={`w-full px-4 py-2 text-left font-sans text-body-base hover:bg-surface-container ${
                        companyFilter === company
                          ? "text-tertiary-fixed-dim bg-tertiary-fixed/10"
                          : "text-on-surface"
                      }`}
                    >
                      {company}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Active filter chip */}
      {companyFilter && (
        <div className="mb-4 flex items-center gap-2">
          <span className="font-mono text-label-mono text-on-surface-variant">
            Filtered by:
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-tertiary-fixed bg-tertiary-fixed/10 px-3 py-1 font-mono text-label-mono text-tertiary-fixed-dim">
            {companyFilter}
            <button onClick={() => setCompanyFilter(null)}>
              <X size={14} />
            </button>
          </span>
          <span className="font-mono text-label-mono text-on-surface-variant">
            ({filtered.length} {filtered.length === 1 ? "order" : "orders"})
          </span>
        </div>
      )}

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
          <button
            onClick={() => navigate("/orders/new")}
            className="flex cursor-pointer flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-outline-variant bg-surface-container/30 p-6 transition-colors hover:border-tertiary-fixed"
          >
            <Plus size={32} className="text-on-surface-variant" />
            <span className="font-mono text-label-mono text-on-surface-variant">
              Create New Order
            </span>
          </button>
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
