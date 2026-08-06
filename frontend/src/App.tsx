import { RouterProvider, createBrowserRouter, Navigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import DashboardPage from "@/pages/DashboardPage";
import OrdersPage from "@/pages/OrdersPage";
import OrderDetailsPage from "@/pages/OrderDetailsPage";
import ClassesPage from "@/pages/ClassesPage";
import SystemLogsPage from "@/pages/SystemLogsPage";
import ProcessingLogsPage from "@/pages/ProcessingLogsPage";
import CratesPage from "@/pages/CratesPage";
import CreateOrderPage from "@/pages/CreateOrderPage";
import CompletedOrdersPage from "@/pages/CompletedOrdersPage";
import WatchPage from "@/pages/WatchPage";
import PlaceholderPage from "@/components/shared/PlaceholderPage";

const router = createBrowserRouter([
  {
    Component: AppLayout,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "orders", element: <OrdersPage /> },
      { path: "orders/new", element: <CreateOrderPage /> },
      { path: "orders/:orderId", element: <OrderDetailsPage /> },
      { path: "classes", element: <ClassesPage /> },
      { path: "completed-orders", element: <CompletedOrdersPage /> },
      { path: "settings", element: <PlaceholderPage title="User Settings" description="Manage your account settings and preferences." /> },
      { path: "logs", element: <SystemLogsPage /> },
      { path: "processing-logs", element: <ProcessingLogsPage /> },
      { path: "crates", element: <CratesPage /> },
      { path: "watch", element: <WatchPage /> },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
