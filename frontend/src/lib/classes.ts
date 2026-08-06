import type { ClassKey } from "@/types";

interface ClassConfig {
  label: string;
  hex: string;
  textClass: string;
}

export const classConfig: Record<ClassKey, ClassConfig> = {
  A: { label: "Class A", hex: "#10b981", textClass: "text-emerald-700" },
  B: { label: "Class B", hex: "#f59e0b", textClass: "text-amber-700" },
  C: { label: "Class C", hex: "#3b82f6", textClass: "text-blue-700" },
};

/** Golden Harvest weight-range definitions per class */
export const classWeightRanges: Record<ClassKey, { min: number; max: number; label: string }> = {
  A: { min: 450, max: 500, label: "450–500 g" },
  B: { min: 650, max: 700, label: "650–700 g" },
  C: { min: 701, max: 750, label: "701–750 g" },
};
