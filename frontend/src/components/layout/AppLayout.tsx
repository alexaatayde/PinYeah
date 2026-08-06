import { Outlet } from "react-router-dom";
import { useState } from "react";
import Sidebar from "@/components/ui/layout/Sidebar/Sidebar";
import TopBar from "@/components/layout/TopBar";
import LogsPanel from "@/components/layout/LogsPanel";
import { PageProvider, usePageContext } from "@/lib/pageContext";
import type { WeighLog } from "@/types";

interface AppLayoutProps {
  showLogsPanel?: boolean;
  defaultLogs?: WeighLog[];
}

function AppLayoutInner() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [logsOpen, setLogsOpen] = useState(false);
  const { breadcrumb, title, logs, showLogsPanel } = usePageContext();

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
        breadcrumb={breadcrumb}
        title={title}
      />

      <main className={`min-h-screen pt-16 pb-12 overflow-x-hidden px-4 md:ml-sidebar md:px-8`}>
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

export default function AppLayout({ showLogsPanel = true, defaultLogs }: AppLayoutProps) {
  return (
    <PageProvider defaultLogs={defaultLogs} showLogsPanel={showLogsPanel}>
      <AppLayoutInner />
    </PageProvider>
  );
}
