import { Outlet, useLocation, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { ChevronRight } from "lucide-react";
import Sidebar from "@/components/ui/layout/Sidebar/Sidebar";
import TopBar from "@/components/layout/TopBar";
import LogsPanel from "@/components/layout/LogsPanel";
import { PageProvider, usePageContext } from "@/lib/pageContext";
import { api } from "@/lib/api";
import { seedLogs } from "@/lib/logStore";
import type { SystemLog } from "@/types";

function LogSeeder() {
  useEffect(() => {
    api<SystemLog[]>("/system-logs?limit=50")
      .then((logs) => seedLogs(logs))
      .catch(() => {});
  }, []);
  return null;
}

function LayoutShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [logsOpen, setLogsOpen] = useState(false);
  const { logs, showLogsPanel, breadcrumb, setBreadcrumb } = usePageContext();
  const { pathname } = useLocation();

  useEffect(() => {
    // Clear breadcrumb on navigation so it doesn't leak into root pages
    setBreadcrumb(undefined);
  }, [pathname, setBreadcrumb]);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onOpenLogs={() => {
          setLogsOpen(true);
          setSidebarOpen(false);
        }}
      />
      <TopBar
        onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        onLogsToggle={() => setLogsOpen(!logsOpen)}
      />
      <main
        key={pathname}
        className={`min-h-screen pt-20 pb-12 overflow-x-hidden md:ml-sidebar px-6 lg:px-8 ${
          showLogsPanel ? "xl:mr-logs" : ""
        }`}
      >
        {breadcrumb && breadcrumb.length > 0 && (
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {breadcrumb.map((crumb, i) => (
              <div key={i} className="flex items-center gap-2">
                {i > 0 && <ChevronRight size={14} className="text-on-surface-variant/50" />}
                {crumb.href ? (
                  <Link to={crumb.href} className="font-mono text-xs font-semibold text-on-surface-variant hover:text-on-surface transition-colors">
                    {crumb.label.toUpperCase()}
                  </Link>
                ) : (
                  <span className="font-mono text-xs font-bold text-on-surface">
                    {crumb.label.toUpperCase()}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
        <Outlet />
      </main>
      {showLogsPanel && (
        <LogsPanel
          logs={(logs ?? []).map((l, i) => ({ ...l, index: i }))}
          open={logsOpen}
          onClose={() => setLogsOpen(false)}
        />
      )}
    </div>
  );
}

export default function AppLayout() {
  return (
    <PageProvider>
      <LogSeeder />
      <LayoutShell />
    </PageProvider>
  );
}
