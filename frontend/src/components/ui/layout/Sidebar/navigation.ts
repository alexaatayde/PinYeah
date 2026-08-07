import {
  LayoutDashboard,
  ClipboardList,
  Boxes,
  CircleCheckBig,
  Settings,
  Terminal,
  PanelRight,
  FileText,
  Package,
  BarChart3,
} from "lucide-react";

export interface NavigationItem {
  title: string;
  path: string;
  icon: React.ElementType;
  onClick?: () => void;
  end?: boolean;
}

export const mainNavigation: NavigationItem[] = [
  {
    title: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
    end: true,
  },
  {
    title: "Watch",
    path: "/watch",
    icon: BarChart3,
  },
  {
    title: "Orders",
    path: "/orders",
    icon: ClipboardList,
  },
  {
    title: "Processing Logs",
    path: "/processing-logs",
    icon: FileText,
  },
  {
    title: "Crates",
    path: "/crates",
    icon: Package,
  },
  {
    title: "Classes",
    path: "/classes",
    icon: Boxes,
  },
  {
    title: "Completed Orders",
    path: "/completed-orders",
    icon: CircleCheckBig,
  },
  {
    title: "System Logs",
    path: "/logs",
    icon: Terminal,
  },
];

export const bottomNavigation: NavigationItem[] = [
  {
    title: "User Settings",
    path: "/settings",
    icon: Settings,
  },
];

export const logsToggleItem: NavigationItem = {
  title: "Logs",
  path: "#",
  icon: PanelRight,
};
