export default function Sidebar() {
  return (
    <div className="flex flex-1 flex-col px-2 py-3">
      <SidebarNavigation onOpenLogs={onOpenLogs} />
    </div>
  );
}