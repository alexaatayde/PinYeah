export default function SidebarHeader() {
  return (
    <div className="px-5 py-5">
      {/* Logo as the primary element — fills available width */}
      <img
        src="/PinYeah_Logo.svg"
        alt="PinYEAH"
        className="mb-3 h-auto w-full max-w-[200px] object-contain"
      />
    </div>
  );
}