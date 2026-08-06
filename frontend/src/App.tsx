import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import DashboardPage from "@/pages/DashboardPage";
import OrdersPage from "@/pages/OrdersPage";
import OrderDetailsPage from "@/pages/OrderDetailsPage";
import ClassesPage from "@/pages/ClassesPage";
import SystemLogsPage from "@/pages/SystemLogsPage";
import WatchPage from "@/pages/WatchPage";
import PlaceholderPage from "@/components/shared/PlaceholderPage";
import { weighLogs, ordersWeighLogs, orderDetailsWeighLogs } from "@/data/mockData";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Dashboard */}
        <Route element={<AppLayout defaultLogs={weighLogs} />}>
          <Route path="/" element={<DashboardPage />} />
        </Route>

        {/* Orders */}
        <Route element={<AppLayout defaultLogs={ordersWeighLogs} />}>
          <Route path="/orders" element={<OrdersPage />} />
        </Route>

        {/* Order Details — own logs */}
        <Route element={<AppLayout defaultLogs={orderDetailsWeighLogs} />}>
          <Route path="/orders/:orderId" element={<OrderDetailsPage />} />
        </Route>

        {/* Classes */}
        <Route element={<AppLayout defaultLogs={weighLogs} />}>
          <Route path="/classes" element={<ClassesPage />} />
        </Route>

        {/* Placeholder pages */}
        <Route element={<AppLayout />}>
          <Route
            path="/completed-orders"
            element={
              <PlaceholderPage
                title="Completed Orders"
                description="View your completed and archived orders."
              />
            }
          />
          <Route
            path="/settings"
            element={
              <PlaceholderPage
                title="User Settings"
                description="Manage your account settings and preferences."
              />
            }
          />
        </Route>

        {/* System Logs — no right panel */}
        <Route element={<AppLayout showLogsPanel={false} />}>
          <Route path="/logs" element={<SystemLogsPage />} />
        </Route>

        {/* Watch — no right panel */}
        <Route element={<AppLayout showLogsPanel={false} />}>
          <Route path="/watch" element={<WatchPage />} />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
