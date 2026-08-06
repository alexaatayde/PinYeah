import { createContext, useContext, useState, type ReactNode } from "react";
import type { WeighLog } from "@/types";

interface PageContextValue {
  breadcrumb?: { label: string; href?: string }[];
  title?: string;
  logs?: WeighLog[];
  showLogsPanel: boolean;
  setBreadcrumb: (b?: { label: string; href?: string }[]) => void;
  setTitle: (t?: string) => void;
  setLogs: (l?: WeighLog[]) => void;
  setShowLogsPanel: (v: boolean) => void;
}

const PageContext = createContext<PageContextValue>({
  showLogsPanel: true,
  setBreadcrumb: () => {},
  setTitle: () => {},
  setLogs: () => {},
  setShowLogsPanel: () => {},
});

export function PageProvider({ children, defaultLogs, showLogsPanel: initialShowLogsPanel = true }: { children: ReactNode; defaultLogs?: WeighLog[]; showLogsPanel?: boolean }) {
  const [breadcrumb, setBreadcrumb] = useState<{ label: string; href?: string }[]>();
  const [title, setTitle] = useState<string>();
  const [logs, setLogs] = useState<WeighLog[] | undefined>(defaultLogs);
  const [showLogsPanel, setShowLogsPanel] = useState(initialShowLogsPanel);

  return (
    <PageContext.Provider value={{ breadcrumb, title, logs, showLogsPanel, setBreadcrumb, setTitle, setLogs, setShowLogsPanel }}>
      {children}
    </PageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePageContext() {
  return useContext(PageContext);
}
