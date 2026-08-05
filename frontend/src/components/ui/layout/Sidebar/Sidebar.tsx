import SidebarHeader from "./SidebarHeader";
import SidebarNavigation from "./SidebarNavigation";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  onOpenLogs: () => void;
}

export default function Sidebar({ open, onClose, onOpenLogs }: SidebarProps) {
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
          fixed left-0 top-0 z-50 flex h-full w-sidebar flex-col
          border-r border-outline-variant bg-primary-container
          transition-transform duration-300
          -translate-x-full md:translate-x-0
          ${open ? "translate-x-0" : ""}
        `}
      >
        <SidebarHeader />

        <div className="flex flex-1 flex-col px-3 py-4">
          <SidebarNavigation onOpenLogs={onOpenLogs} />
        </div>
      </aside>
    </>
  );
}
