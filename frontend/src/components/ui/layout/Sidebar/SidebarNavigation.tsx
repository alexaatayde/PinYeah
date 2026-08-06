import SidebarItem from "./SidebarItem";
import {
  bottomNavigation,
  mainNavigation,
  logsToggleItem,
} from "./navigation";

interface SidebarNavigationProps {
  onOpenLogs: () => void;
}

export default function SidebarNavigation({ onOpenLogs }: SidebarNavigationProps) {
  return (
    <>
      <nav className="flex flex-col gap-2">
        {mainNavigation.map((item) => (
          <SidebarItem key={item.path} item={item} />
        ))}
        {/* Logs toggle — visible only below xl breakpoint */}
        <div className="xl:hidden">
          <SidebarItem item={logsToggleItem} onClick={onOpenLogs} />
        </div>
      </nav>

      <nav className="mt-auto flex flex-col gap-2">
        {bottomNavigation.map((item) => (
          <SidebarItem key={item.path} item={item} />
        ))}
      </nav>
    </>
  );
}
