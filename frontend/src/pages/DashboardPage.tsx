import { useState } from "react";
import { Info, X } from "lucide-react";
import DashboardOrderCard from "@/components/dashboard/DashboardOrderCard";
import DeviceCard from "@/components/dashboard/DeviceCard";
import { dashboardOrders, devices } from "@/data/mockData";
import { usePageContext } from "@/lib/pageContext";

export default function DashboardPage() {
  const [alertVisible, setAlertVisible] = useState(true);
  const { setTitle } = usePageContext();

  useState(() => {
    setTitle(undefined);
  });

  return (
    <div>
      {/* Pending Order Alert */}
      {alertVisible && (
        <div className="mb-8 flex items-center justify-between rounded-lg border border-outline-variant bg-surface-container-lowest p-4 shadow-sm border-l-4 border-l-class-b">
          <div className="flex items-center gap-3">
            <Info size={20} className="text-class-b" />
            <span className="font-sans text-body-base font-medium text-on-surface">
              Pending order confirmation
            </span>
          </div>
          <button
            onClick={() => setAlertVisible(false)}
            className="text-on-surface-variant transition-colors hover:text-on-surface"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* Orders Section */}
      <section className="mb-12">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="font-sans text-display-lg font-bold text-on-surface">
            Orders
          </h2>
          <a
            href="/orders"
            className="font-mono text-label-mono text-on-surface-variant transition-colors hover:text-on-surface"
          >
            view all
          </a>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar snap-x">
          {dashboardOrders.map((order) => (
            <DashboardOrderCard key={order.id} order={order} />
          ))}
        </div>

        <hr className="mt-8 border-t border-outline-variant" />
      </section>

      {/* Devices Section */}
      <section>
        <h2 className="mb-8 font-sans text-display-lg font-bold text-on-surface">
          Devices (live)
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {devices.map((device) => (
            <DeviceCard key={device.id} device={device} />
          ))}
        </div>
      </section>
    </div>
  );
}
