import { Link, useLocation } from "react-router-dom";
import type { NavigationItem } from "./navigation";
import { cn } from "@/lib/utils";

interface SidebarItemProps {
  item: NavigationItem;
  onClick?: () => void;
}

export default function SidebarItem({ item, onClick }: SidebarItemProps) {
  const Icon = item.icon;
  const { pathname } = useLocation();

  // Determine active state: exact match when end=true, prefix match otherwise
  const isActive = item.end
    ? pathname === item.path
    : item.path !== "/" && pathname.startsWith(item.path);

  // Logs toggle (mobile) — a plain button, not a navigation item
  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="flex w-full items-center gap-3 rounded-md px-4 py-3 text-left text-on-primary-container transition-all duration-200 hover:bg-on-primary-fixed-variant hover:text-on-primary"
      >
        <Icon size={18} />
        <span className="font-mono text-label-mono tracking-wider">
          {item.title}
        </span>
      </button>
    );
  }

  // Navigation — plain Link, no onClick interference
  return (
    <Link
      to={item.path}
      className={cn(
        "flex items-center gap-3 rounded-md px-4 py-3 transition-all duration-200",
        isActive
          ? "border-l-4 border-tertiary-fixed bg-on-primary-fixed-variant text-tertiary-fixed opacity-90 scale-[0.98]"
          : "text-on-primary-container hover:bg-on-primary-fixed-variant hover:text-on-primary"
      )}
    >
      <Icon size={18} />
      <span className="font-mono text-label-mono tracking-wider">
        {item.title}
      </span>
    </Link>
  );
}
