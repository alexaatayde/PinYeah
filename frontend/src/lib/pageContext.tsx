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
}

const PageContext = createContext<PageContextValue>({
  showLogsPanel: true,
  setBreadcrumb: () => {},
  setTitle: () => {},
  setLogs: () => {},
});

export function PageProvider({ children, defaultLogs, showLogsPanel = true }: { children: ReactNode; defaultLogs?: WeighLog[]; showLogsPanel?: boolean }) {
  const [breadcrumb, setBreadcrumb] = useState<{ label: string; href?: string }[]>();
  const [title, setTitle] = useState<string>();
  const [logs, setLogs] = useState<WeighLog[] | undefined>(defaultLogs);

  return (
    <PageContext.Provider value={{ breadcrumb, title, logs, showLogsPanel, setBreadcrumb, setTitle, setLogs }}>
      {children}
    </PageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePageContext() {
  return useContext(PageContext);
}
