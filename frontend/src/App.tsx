import { RouterProvider, createBrowserRouter, Navigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import DashboardPage from "@/pages/DashboardPage";
import OrdersPage from "@/pages/OrdersPage";
import OrderDetailsPage from "@/pages/OrderDetailsPage";
import ClassesPage from "@/pages/ClassesPage";
import SystemLogsPage from "@/pages/SystemLogsPage";
import ProcessingLogsPage from "@/pages/ProcessingLogsPage";
import CratesPage from "@/pages/CratesPage";
import PlaceholderPage from "@/components/shared/PlaceholderPage";

const router = createBrowserRouter([
  {
    Component: AppLayout,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "orders", element: <OrdersPage /> },
      { path: "orders/new", element: <PlaceholderPage title="Create New Order" description="Order creation form will be available here." /> },
      { path: "orders/:orderId", element: <OrderDetailsPage /> },
      { path: "classes", element: <ClassesPage /> },
      { path: "completed-orders", element: <PlaceholderPage title="Completed Orders" description="View your completed and archived orders." /> },
      { path: "settings", element: <PlaceholderPage title="User Settings" description="Manage your account settings and preferences." /> },
      { path: "logs", element: <SystemLogsPage /> },
      { path: "processing-logs", element: <ProcessingLogsPage /> },
      { path: "crates", element: <CratesPage /> },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
