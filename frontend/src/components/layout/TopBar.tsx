import { Bell, Settings, User, PanelRight, ChevronRight, Menu } from "lucide-react";

interface TopBarProps {
  onMenuToggle: () => void;
  onLogsToggle: () => void;
  breadcrumb?: { label: string; href?: string }[];
  title?: string;
}

export default function TopBar({ onMenuToggle, onLogsToggle, breadcrumb, title }: TopBarProps) {
  return (
    <header className="fixed top-0 right-0 left-0 z-40 flex h-16 items-center justify-between border-b border-outline-variant bg-surface/80 pl-4 pr-4 backdrop-blur-md md:pl-[calc(var(--spacing-sidebar)+2rem)] md:pr-8">
      <div className="flex items-center gap-4">
        {/* Mobile hamburger */}
        <button
          onClick={onMenuToggle}
          className="rounded-full p-2 text-on-surface-variant transition-all hover:bg-surface-container-high md:hidden"
        >
          <Menu size={20} />
        </button>

        {/* Breadcrumb or title */}
        {breadcrumb ? (
          <nav aria-label="Breadcrumb" className="flex font-mono text-label-mono text-on-surface-variant">
            <ol className="inline-flex items-center gap-1">
              {breadcrumb.map((crumb, i) => (
                <li key={i} className="inline-flex items-center">
                  {crumb.href ? (
                    <a
                      href={crumb.href}
                      className="rounded px-2 py-1 transition-all hover:bg-surface-container-high hover:text-on-surface"
                    >
                      {crumb.label}
                    </a>
                  ) : (
                    <span className="font-bold text-on-surface ml-1">{crumb.label}</span>
                  )}
                  {i < breadcrumb.length - 1 && (
                    <ChevronRight size={16} className="mx-1" />
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : title ? (
          <h2 className="font-sans text-title-sm font-semibold text-on-surface">{title}</h2>
        ) : null}
      </div>

      <div className="flex items-center gap-2">
        <button className="flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition-all hover:bg-surface-container-high">
          <Bell size={20} />
        </button>
        <button className="flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition-all hover:bg-surface-container-high">
          <Settings size={20} />
        </button>

        {/* Logs toggle — visible below xl */}
        <button
          onClick={onLogsToggle}
          className="flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition-all hover:bg-surface-container-high xl:hidden"
        >
          <PanelRight size={20} />
        </button>

        <div className="ml-2 flex h-8 w-8 items-center justify-center rounded-full border border-outline-variant bg-secondary-container overflow-hidden">
          <User size={16} className="text-on-secondary-container" />
        </div>
      </div>
    </header>
  );
}
