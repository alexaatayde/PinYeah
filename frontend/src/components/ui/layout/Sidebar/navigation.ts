import {
  LayoutDashboard,
  ClipboardList,
  Boxes,
  CircleCheckBig,
  Settings,
  Terminal,
  PanelRight,
  Radio,
} from "lucide-react";

export interface NavigationItem {
  title: string;
  path: string;
  icon: React.ElementType;
  onClick?: () => void;
}

export const mainNavigation: NavigationItem[] = [
  {
    title: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Orders",
    path: "/orders",
    icon: ClipboardList,
  },
  {
    title: "Watch",
    path: "/watch",
    icon: Radio,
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
