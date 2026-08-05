export default function SidebarHeader() {
  return (
    <div className="px-6 py-6">
      <div className="flex items-center gap-3">

        <div className="flex h-8 w-8 items-center justify-center rounded bg-[#6FFBBE]">
          <span className="font-black text-[#002113]">
            P
          </span>
        </div>

        <div>
          <h1 className="text-2xl font-black text-white">
            PinYEAH
          </h1>

          <p className="font-mono text-xs tracking-widest text-slate-400">
            Exporter Portal
          </p>
        </div>

      </div>
    </div>
  );
}