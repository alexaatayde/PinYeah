export type ClassKey = "A" | "B" | "C";

export interface Order {
  id: string;
  company: string;
  classKey: ClassKey;
  qtyProcessed: number;
  qtyTarget: number;
  dueLabel: string;
  status: "due" | "processing" | "pending";
  urgent?: boolean;
  title?: string;
  startedLabel?: string;
  classes?: { classKey: ClassKey; name: string; tolerance: string; range: string; target: number }[];
}

export interface DeviceReading {
  id: string;
  classKey: ClassKey;
  grams: number;
  timestamp: string;
}

export interface WeighLog {
  id: number;
  grams: number;
  classKey: ClassKey | "system";
  time: string;
  company?: string;
}

export interface ClassRow {
  name: string;
  mateWeight: string;
  mangoWeight: string;
}

export interface OrderActivity {
  time: string;
  event: string;
  details: string;
  operator: string;
  tone: "parameter" | "alert" | "status";
}

export interface SystemLog {
  timestamp: string;
  source: string;
  classKey: ClassKey;
  payload: string;
  status: "OK" | "REVIEW" | "WARN";
}
