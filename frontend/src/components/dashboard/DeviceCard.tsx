import { useState, useEffect } from "react";
import type { DeviceReading } from "@/types";
import { classConfig } from "@/lib/classes";

interface DeviceCardProps {
  device: DeviceReading;
}

export default function DeviceCard({ device: initialDevice }: DeviceCardProps) {
  const [device, setDevice] = useState(initialDevice);
  const [flashing, setFlashing] = useState(false);
  const cfg = classConfig[device.classKey];

  // Simulate live weight fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setDevice((prev) => {
        const variation = Math.round((Math.random() - 0.5) * 4);
        const newGrams = Math.max(prev.grams + variation, prev.grams - 10);
        return { ...prev, grams: newGrams, timestamp: new Date().toLocaleTimeString() };
      });
      setFlashing(true);
      setTimeout(() => setFlashing(false), 300);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest shadow-sm group cursor-pointer hover:border-outline transition-colors">
      <div
        className="absolute top-0 left-0 h-1 w-full"
        style={{ backgroundColor: cfg.hex }}
      />
      <div className="flex h-full flex-col items-center justify-center p-6 text-center">
        <div className="mb-6 flex w-full items-center justify-between">
          <span className="font-mono text-label-mono text-on-surface-variant opacity-60">
            {device.timestamp}
          </span>
          <span className="font-mono text-label-mono text-on-surface-variant opacity-60">
            {device.id}
          </span>
        </div>
        <div className={`mb-2 transition-opacity duration-150 ${flashing ? "opacity-60" : "opacity-100"}`}>
          <span className="font-sans text-display-lg font-bold text-on-surface">
            {device.grams} GRAMS
          </span>
        </div>
        <span className="font-sans text-title-sm text-on-surface-variant">
          ({cfg.label})
        </span>
      </div>
      {/* Hover ring */}
      <div
        className="pointer-events-none absolute inset-0 rounded-lg border-2 opacity-0 transition-opacity group-hover:opacity-20"
        style={{ borderColor: cfg.hex }}
      />
    </div>
  );
}
