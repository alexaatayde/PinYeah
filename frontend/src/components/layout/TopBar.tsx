import { useState } from "react";
import { Link } from "react-router-dom";
import { Bell, User, PanelRight, Menu, X } from "lucide-react";

interface TopBarProps {
  onMenuToggle: () => void;
  onLogsToggle: () => void;
}

export default function TopBar({ onMenuToggle, onLogsToggle }: TopBarProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  const closeAll = () => { setNotifOpen(false); setUserOpen(false); };

  return (
    <header className="fixed top-0 right-0 left-0 z-[60] flex h-14 items-center justify-between border-b border-outline-variant bg-surface px-4 backdrop-blur-md">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuToggle}
          className="rounded-full p-1.5 text-on-surface-variant transition-colors hover:bg-surface-container-high md:hidden"
        >
          <Menu size={18} />
        </button>

        <Link to="/" className="flex items-center gap-2 select-none">
          <img
            src="/PinYeah_Logo.svg"
            alt="PinYEAH"
            className="h-7 w-auto object-contain"
          />
          <span className="font-sans text-sm font-bold text-on-surface tracking-tight hidden md:inline">
            PinYEAH
          </span>
        </Link>
      </div>

      <div className="flex items-center gap-1">
        <div className="relative">
          <button
            onClick={() => { setNotifOpen(!notifOpen); setUserOpen(false); }}
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-surface-container-high"
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-error" />
          </button>

          {notifOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={closeAll} />
              <div className="absolute right-0 top-full z-20 mt-2 w-72 rounded-xl border border-outline-variant bg-surface-container-lowest p-2 shadow-xl">
                <div className="flex items-center justify-between border-b border-outline-variant/50 px-3 py-2">
                  <span className="font-mono text-xs font-semibold text-on-surface">Notifications</span>
                  <button onClick={closeAll} className="text-on-surface-variant hover:text-on-surface">
                    <X size={13} />
                  </button>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {[
                    { text: "ORD-9021 pending approval", time: "5 min ago", urgent: true },
                    { text: "Device Dev-Beta flagged review", time: "12 min ago", urgent: true },
                    { text: "Class B tolerance updated", time: "1 hour ago", urgent: false },
                    { text: "System check completed", time: "3 hours ago", urgent: false },
                    { text: "ORD-8812 processing complete", time: "5 hours ago", urgent: false },
                    { text: "Scale calibration required", time: "1 day ago", urgent: true },
                    { text: "New class profile added", time: "2 days ago", urgent: false },
                  ].map((n, i) => (
                    <div key={i} className="flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-surface-container">
                      <div className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${n.urgent ? "bg-class-b" : "bg-class-a"}`} />
                      <div>
                        <p className="text-xs text-on-surface">{n.text}</p>
                        <p className="font-mono text-[10px] text-on-surface-variant">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <button
          onClick={onLogsToggle}
          className="flex h-9 w-9 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-surface-container-high xl:hidden"
        >
          <PanelRight size={18} />
        </button>

        <div className="relative ml-1">
          <button
            onClick={() => { setUserOpen(!userOpen); setNotifOpen(false); }}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-outline-variant bg-secondary-container overflow-hidden transition-colors hover:border-outline"
          >
            <User size={15} className="text-on-secondary-container" />
          </button>

          {userOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={closeAll} />
              <div className="absolute right-0 top-full z-20 mt-2 w-44 rounded-xl border border-outline-variant bg-surface-container-lowest p-1 shadow-xl">
                <div className="border-b border-outline-variant/50 px-3 py-2">
                  <p className="text-xs font-medium text-on-surface">Alex Anderson</p>
                  <p className="font-mono text-[10px] text-on-surface-variant">admin@test.com</p>
                </div>
                <Link
                  to="/settings"
                  onClick={closeAll}
                  className="block rounded px-3 py-2 text-xs text-on-surface hover:bg-surface-container"
                >
                  Profile
                </Link>
                <button
                  onClick={() => { closeAll(); alert("Signed out."); }}
                  className="w-full rounded px-3 py-2 text-left text-xs text-error hover:bg-error-container/30"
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
