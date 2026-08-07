import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import SidebarHeader from "./SidebarHeader";
import SidebarNavigation from "./SidebarNavigation";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  onOpenLogs: () => void;
}

export default function Sidebar({ open, onClose, onOpenLogs }: SidebarProps) {
  const { pathname } = useLocation();

  // Close sidebar on navigation (mobile) â€” reactive, not coupled to click handler
  useEffect(() => {
    if (open) onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <>
      {/* Mobile backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/30 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed left-0 top-14 z-50 flex h-[calc(100vh-3.5rem)] w-sidebar flex-col
          border-r border-outline-variant bg-primary-container
          transition-transform duration-300
          -translate-x-full md:translate-x-0
          ${open ? "translate-x-0" : ""}
        `}
      >
        <SidebarHeader />

        <div className="flex flex-1 flex-col px-2 py-3">
          <SidebarNavigation onOpenLogs={onOpenLogs} />
        </div>
      </aside>
    </>
  );
}
