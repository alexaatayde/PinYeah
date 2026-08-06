import { useState } from "react";
import { Link } from "react-router-dom";
import { Bell, Settings, User, PanelRight, ChevronRight, Menu, X } from "lucide-react";

interface TopBarProps {
  onMenuToggle: () => void;
  onLogsToggle: () => void;
  breadcrumb?: { label: string; href?: string }[];
  title?: string;
}

export default function TopBar({
  onMenuToggle,
  onLogsToggle,
  breadcrumb,
  title,
}: TopBarProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  return (
    <header className="fixed top-0 right-0 left-0 z-40 flex h-16 items-center justify-between border-b border-outline-variant bg-surface/80 pl-4 pr-4 backdrop-blur-md md:pl-sidebar md:pr-8">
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
          <nav
            aria-label="Breadcrumb"
            className="flex font-mono text-label-mono text-on-surface-variant"
          >
            <ol className="inline-flex items-center gap-1">
              {breadcrumb.map((crumb, i) => (
                <li key={i} className="inline-flex items-center">
                  {crumb.href ? (
                    <Link
                      to={crumb.href}
                      className="rounded px-2 py-1 transition-all hover:bg-surface-container-high hover:text-on-surface"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="font-bold text-on-surface ml-1">
                      {crumb.label}
                    </span>
                  )}
                  {i < breadcrumb.length - 1 && (
                    <ChevronRight size={16} className="mx-1" />
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : title ? (
          <h2 className="font-sans text-title-sm font-semibold text-on-surface">
            {title}
          </h2>
        ) : null}
      </div>

      <div className="flex items-center gap-2">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setNotifOpen(!notifOpen);
              setSettingsOpen(false);
              setUserOpen(false);
            }}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition-all hover:bg-surface-container-high"
          >
            <Bell size={20} />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-error" />
          </button>
          {notifOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setNotifOpen(false)} />
              <div className="absolute right-0 top-full z-20 mt-2 w-72 rounded-xl border border-outline-variant bg-surface-container-lowest p-2 shadow-xl">
                <div className="flex items-center justify-between border-b border-outline-variant/50 px-3 py-2">
                  <span className="font-mono text-label-mono text-on-surface">
                    Notifications
                  </span>
                  <button
                    onClick={() => setNotifOpen(false)}
                    className="text-on-surface-variant hover:text-on-surface"
                  >
                    <X size={14} />
                  </button>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {[
                    { text: "ORD-9021 pending approval", time: "5 min ago", urgent: true },
                    { text: "Device Dev-Beta flagged review", time: "12 min ago", urgent: true },
                    { text: "Class B tolerance updated", time: "1 hour ago", urgent: false },
                    { text: "System check completed", time: "3 hours ago", urgent: false },
                  ].map((n, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-surface-container"
                    >
                      <div
                        className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${
                          n.urgent ? "bg-class-b" : "bg-class-a"
                        }`}
                      />
                      <div>
                        <p className="font-sans text-body-base text-on-surface">{n.text}</p>
                        <p className="font-mono text-label-mono text-on-surface-variant">
                          {n.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Settings */}
        <div className="relative">
          <button
            onClick={() => {
              setSettingsOpen(!settingsOpen);
              setNotifOpen(false);
              setUserOpen(false);
            }}
            className="flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition-all hover:bg-surface-container-high"
          >
            <Settings size={20} />
          </button>
          {settingsOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setSettingsOpen(false)} />
              <div className="absolute right-12 top-full z-20 mt-2 w-48 rounded-xl border border-outline-variant bg-surface-container-lowest p-1 shadow-xl">
                <Link
                  to="/settings"
                  onClick={() => setSettingsOpen(false)}
                  className="block rounded px-3 py-2 font-sans text-body-base text-on-surface hover:bg-surface-container"
                >
                  User Settings
                </Link>
                <Link
                  to="/classes"
                  onClick={() => setSettingsOpen(false)}
                  className="block rounded px-3 py-2 font-sans text-body-base text-on-surface hover:bg-surface-container"
                >
                  Manage Classes
                </Link>
                <button
                  onClick={() => setSettingsOpen(false)}
                  className="w-full rounded px-3 py-2 text-left font-sans text-body-base text-on-surface hover:bg-surface-container"
                >
                  Help &amp; Docs
                </button>
              </div>
            </>
          )}
        </div>

        {/* Logs toggle — visible below xl */}
        <button
          onClick={onLogsToggle}
          className="flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition-all hover:bg-surface-container-high xl:hidden"
        >
          <PanelRight size={20} />
        </button>

        {/* User */}
        <div className="relative">
          <button
            onClick={() => {
              setUserOpen(!userOpen);
              setNotifOpen(false);
              setSettingsOpen(false);
            }}
            className="ml-2 flex h-8 w-8 items-center justify-center rounded-full border border-outline-variant bg-secondary-container overflow-hidden transition-all hover:border-outline"
          >
            <User size={16} className="text-on-secondary-container" />
          </button>
          {userOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setUserOpen(false)} />
              <div className="absolute right-0 top-full z-20 mt-2 w-48 rounded-xl border border-outline-variant bg-surface-container-lowest p-1 shadow-xl">
                <div className="border-b border-outline-variant/50 px-3 py-2">
                  <p className="font-sans text-body-base font-medium text-on-surface">
                    Alex Anderson
                  </p>
                  <p className="font-mono text-label-mono text-on-surface-variant">
                    admin@test.com
                  </p>
                </div>
                <Link
                  to="/settings"
                  onClick={() => setUserOpen(false)}
                  className="block rounded px-3 py-2 font-sans text-body-base text-on-surface hover:bg-surface-container"
                >
                  Profile
                </Link>
                <button
                  onClick={() => {
                    setUserOpen(false);
                    alert("Signed out.");
                  }}
                  className="w-full rounded px-3 py-2 text-left font-sans text-body-base text-error hover:bg-error-container/30"
                >
                  Sign Out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
