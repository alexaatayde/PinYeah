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
