export type ClassKey = "A" | "B" | "C";

export interface Order {
  id: string;
  company: string;
  classKey: ClassKey;
  qtyProcessed: number;
  qtyTarget: number;
  dueLabel: string;
  status: "due" | "processing" | "pending" | "completed";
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
  fullTimestamp?: string;
  company?: string;
  source?: string;
  orderId?: string;
  status?: "OK" | "REVIEW" | "WARN";
  payload?: string;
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

/* ------------------------------------------------------------------ */
/*  Pineapple Processing — Golden Harvest                              */
/* ------------------------------------------------------------------ */

export interface AuditLogEntry {
  classIndexId: string;         // e.g. "A-000157"
  classKey: ClassKey;
  measuredWeight: number;       // grams
  weightRange: string;          // e.g. "450–500 g"
  assignedCrate: string;        // e.g. "Crate A-3"
  timestamp: string;            // ISO datetime
  conveyorStation: string;      // e.g. "Station 1"
  sensorStatus: string;         // e.g. "Operational"
  processingStatus: "Successful" | "Rejected" | "Error";
}

export interface CrateInfo {
  crateId: string;
  classKey: ClassKey;
  orderId: string;
  pineappleCount: number;
  maxCapacity: number;
  totalWeightGrams: number;
  status: "filling" | "full" | "shipped";
  lastUpdated: string;
  stationId: string;
}

export interface ConveyorStation {
  stationId: string;
  name: string;
  status: "operational" | "maintenance" | "paused";
  pineapplesProcessed: number;
  currentWeight: number | null;
  currentClass: ClassKey | null;
  lastEventTime: string;
  sensorHealth: "OK" | "REVIEW" | "WARN";
}
