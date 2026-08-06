export default function SidebarHeader() {
  return (
    <div className="px-6 py-6">
      <div className="flex items-center gap-3">

        <div className="flex h-8 w-8 items-center justify-center rounded bg-tertiary-fixed">
          <span className="font-bold text-on-tertiary-fixed">
            P
          </span>
        </div>

        <div>
          <h1 className="font-sans text-title-sm font-bold text-on-primary">
            PinYEAH
          </h1>

          <p className="font-mono text-label-mono tracking-widest text-on-primary-container">
            Exporter Portal
          </p>
        </div>

      </div>
    </div>
  );
}