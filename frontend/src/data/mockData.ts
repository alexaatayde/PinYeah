import type { Order, DeviceReading, WeighLog, ClassRow, OrderActivity, SystemLog, AuditLogEntry, CrateInfo, ConveyorStation } from "@/types";

export const dashboardOrders: Order[] = [
  {
    id: "ORD-7729",
    company: "Acme Global Logistics",
    classKey: "A",
    qtyProcessed: 1,
    qtyTarget: 100,
    dueLabel: "12:30 PM",
    status: "due",
    urgent: true,
  },
  {
    id: "ORD-8812",
    company: "Nexus Export Co.",
    classKey: "C",
    qtyProcessed: 45,
    qtyTarget: 50,
    dueLabel: "Tomorrow",
    status: "due",
  },
  {
    id: "ORD-9021",
    company: "Stark Industries Freight",
    classKey: "B",
    qtyProcessed: 0,
    qtyTarget: 200,
    dueLabel: "Oct 24",
    status: "due",
  },
  {
    id: "ORD-9100",
    company: "Oasis Trade Route",
    classKey: "A",
    qtyProcessed: 10,
    qtyTarget: 10,
    dueLabel: "Oct 28",
    status: "due",
  },
];

export const ordersGrid: Order[] = [
  {
    id: "ORD-7729",
    company: "Acme Corp Logistics",
    classKey: "A",
    qtyProcessed: 1,
    qtyTarget: 100,
    dueLabel: "12:30 PM",
    status: "due",
  },
  {
    id: "ORD-8812",
    company: "Global Export Ltd",
    classKey: "B",
    qtyProcessed: 45,
    qtyTarget: 500,
    dueLabel: "Tomorrow",
    status: "processing",
  },
  {
    id: "ORD-9021",
    company: "Nordic Supplies",
    classKey: "C",
    qtyProcessed: 0,
    qtyTarget: 50,
    dueLabel: "Oct 24",
    status: "pending",
  },
  {
    id: "ORD-8924-BREAD",
    company: "Bread snack packaging",
    classKey: "A",
    qtyProcessed: 6820,
    qtyTarget: 10000,
    dueLabel: "14:30 Today",
    status: "processing",
    title: "Bread snack packaging",
    startedLabel: "Started Today, 08:30 AM",
    classes: [
      { classKey: "A", name: "Class A - Premium", tolerance: "±2g", range: "200g - 250g", target: 5000 },
      { classKey: "B", name: "Class B - Standard", tolerance: "±5g", range: "250g - 400g", target: 3000 },
    ],
  },
];

export const devices: DeviceReading[] = [
  { id: "DEV-A-01", classKey: "A", grams: 300, timestamp: "10:42:01" },
  { id: "DEV-B-44", classKey: "B", grams: 250, timestamp: "10:41:59" },
  { id: "DEV-C-99", classKey: "C", grams: 420, timestamp: "10:42:05" },
];

export const weighLogs: WeighLog[] = [
  { id: 1, grams: 300, classKey: "A", time: "10:42:01" },
  { id: 2, grams: 250, classKey: "B", time: "10:41:59" },
  { id: 3, grams: 420, classKey: "C", time: "10:41:05" },
  { id: 4, grams: 295, classKey: "A", time: "10:38:12" },
  { id: 5, grams: 305, classKey: "A", time: "10:35:44" },
  { id: 6, grams: 248, classKey: "B", time: "10:30:11" },
];

export const ordersWeighLogs: WeighLog[] = [
  { id: 1, grams: 200, classKey: "A", time: "10:42:15", company: "Acme Corp" },
  { id: 2, grams: 250, classKey: "B", time: "10:41:03", company: "Global Exp" },
  { id: 3, grams: 420, classKey: "C", time: "10:38:22", company: "Nordic Sup" },
  { id: 4, grams: 200, classKey: "system", time: "10:30:00", company: "System Check" },
];

export const orderDetailsWeighLogs: WeighLog[] = [
  { id: 1, grams: 202, classKey: "A", time: "10:45:21" },
  { id: 2, grams: 258, classKey: "B", time: "10:45:18" },
  { id: 3, grams: 410, classKey: "C", time: "10:45:12" },
  { id: 4, grams: 205, classKey: "A", time: "10:45:05" },
];

export const classesRows: ClassRow[] = [
  { name: "Class A", mateWeight: "300g", mangoWeight: "200g" },
  { name: "Class B", mateWeight: "250g", mangoWeight: "350g" },
  { name: "", mateWeight: "", mangoWeight: "" },
  { name: "", mateWeight: "", mangoWeight: "" },
];

export const orderActivities: OrderActivity[] = [
  { time: "10:42:15 AM", event: "Parameter Update", details: "Class B tolerance adjusted to ±5g", operator: "System_Auto", tone: "parameter" },
  { time: "09:15:00 AM", event: "Alert", details: "Consecutive underweight rejects detected (Line 2)", operator: "Sensor_L2", tone: "alert" },
  { time: "08:30:00 AM", event: "Status Change", details: "Order processing started", operator: "Admin_JS", tone: "status" },
];

export const systemLogs: SystemLog[] = [
  { timestamp: "10:42:15.001", source: "Dev-Alpha", classKey: "A", payload: "Sensor calibration cycle completed. Drift within ±0.3 g.", status: "OK" },
  { timestamp: "10:42:14.890", source: "Dev-Beta", classKey: "B", payload: "Network latency spike detected (142 ms). Retry succeeded.", status: "REVIEW" },
  { timestamp: "10:42:12.105", source: "Dev-Gamma", classKey: "C", payload: "Power rail fluctuation detected on bus B. UPS engaged.", status: "WARN" },
  { timestamp: "10:41:59.002", source: "Dev-Alpha", classKey: "A", payload: "Heartbeat acknowledged. Firmware v2.4.1 running.", status: "OK" },
  { timestamp: "10:41:55.333", source: "Dev-Delta", classKey: "A", payload: "Load cell zero-balance check passed.", status: "OK" },
];

/* ------------------------------------------------------------------ */
/*  Golden Harvest — Pineapple Processing Mock Data                    */
/* ------------------------------------------------------------------ */

export const processingLogs: AuditLogEntry[] = [
  { classIndexId: "A-000157", classKey: "A", measuredWeight: 472, weightRange: "450–500 g", assignedCrate: "Crate A-3", timestamp: "2026-08-06 09:15:22", conveyorStation: "Station 1", sensorStatus: "Operational", processingStatus: "Successful" },
  { classIndexId: "B-000083", classKey: "B", measuredWeight: 681, weightRange: "650–700 g", assignedCrate: "Crate B-2", timestamp: "2026-08-06 09:15:24", conveyorStation: "Station 2", sensorStatus: "Operational", processingStatus: "Successful" },
  { classIndexId: "A-000158", classKey: "A", measuredWeight: 489, weightRange: "450–500 g", assignedCrate: "Crate A-3", timestamp: "2026-08-06 09:15:26", conveyorStation: "Station 1", sensorStatus: "Operational", processingStatus: "Successful" },
  { classIndexId: "C-000042", classKey: "C", measuredWeight: 720, weightRange: "701–750 g", assignedCrate: "Crate C-1", timestamp: "2026-08-06 09:15:27", conveyorStation: "Station 3", sensorStatus: "Operational", processingStatus: "Successful" },
  { classIndexId: "B-000084", classKey: "B", measuredWeight: 695, weightRange: "650–700 g", assignedCrate: "Crate B-2", timestamp: "2026-08-06 09:15:29", conveyorStation: "Station 2", sensorStatus: "Operational", processingStatus: "Successful" },
  { classIndexId: "A-000159", classKey: "A", measuredWeight: 461, weightRange: "450–500 g", assignedCrate: "Crate A-3", timestamp: "2026-08-06 09:15:31", conveyorStation: "Station 1", sensorStatus: "Operational", processingStatus: "Successful" },
  { classIndexId: "C-000043", classKey: "C", measuredWeight: 748, weightRange: "701–750 g", assignedCrate: "Crate C-1", timestamp: "2026-08-06 09:15:33", conveyorStation: "Station 3", sensorStatus: "Operational", processingStatus: "Successful" },
  { classIndexId: "B-000085", classKey: "B", measuredWeight: 672, weightRange: "650–700 g", assignedCrate: "Crate B-2", timestamp: "2026-08-06 09:15:35", conveyorStation: "Station 2", sensorStatus: "Operational", processingStatus: "Successful" },
  { classIndexId: "A-000160", classKey: "A", measuredWeight: 498, weightRange: "450–500 g", assignedCrate: "Crate A-3", timestamp: "2026-08-06 09:15:38", conveyorStation: "Station 1", sensorStatus: "Operational", processingStatus: "Successful" },
  { classIndexId: "C-000044", classKey: "C", measuredWeight: 702, weightRange: "701–750 g", assignedCrate: "Crate C-2", timestamp: "2026-08-06 09:15:40", conveyorStation: "Station 3", sensorStatus: "Operational", processingStatus: "Successful" },
  { classIndexId: "A-000161", classKey: "A", measuredWeight: 455, weightRange: "450–500 g", assignedCrate: "Crate A-3", timestamp: "2026-08-06 09:15:42", conveyorStation: "Station 1", sensorStatus: "Operational", processingStatus: "Successful" },
  { classIndexId: "B-000086", classKey: "B", measuredWeight: 688, weightRange: "650–700 g", assignedCrate: "Crate B-2", timestamp: "2026-08-06 09:15:45", conveyorStation: "Station 2", sensorStatus: "Operational", processingStatus: "Successful" },
  { classIndexId: "A-000162", classKey: "A", measuredWeight: 443, weightRange: "450–500 g", assignedCrate: "Crate A-4", timestamp: "2026-08-06 09:15:47", conveyorStation: "Station 1", sensorStatus: "Operational", processingStatus: "Rejected" },
  { classIndexId: "C-000045", classKey: "C", measuredWeight: 735, weightRange: "701–750 g", assignedCrate: "Crate C-1", timestamp: "2026-08-06 09:15:49", conveyorStation: "Station 3", sensorStatus: "Operational", processingStatus: "Successful" },
  { classIndexId: "B-000087", classKey: "B", measuredWeight: 691, weightRange: "650–700 g", assignedCrate: "Crate B-2", timestamp: "2026-08-06 09:15:51", conveyorStation: "Station 2", sensorStatus: "Operational", processingStatus: "Successful" },
  { classIndexId: "A-000163", classKey: "A", measuredWeight: 478, weightRange: "450–500 g", assignedCrate: "Crate A-3", timestamp: "2026-08-06 09:15:54", conveyorStation: "Station 1", sensorStatus: "Operational", processingStatus: "Successful" },
  { classIndexId: "C-000046", classKey: "C", measuredWeight: 715, weightRange: "701–750 g", assignedCrate: "Crate C-1", timestamp: "2026-08-06 09:15:56", conveyorStation: "Station 3", sensorStatus: "Operational", processingStatus: "Successful" },
  { classIndexId: "B-000088", classKey: "B", measuredWeight: 699, weightRange: "650–700 g", assignedCrate: "Crate B-2", timestamp: "2026-08-06 09:15:58", conveyorStation: "Station 2", sensorStatus: "WARN", processingStatus: "Error" },
  { classIndexId: "A-000164", classKey: "A", measuredWeight: 485, weightRange: "450–500 g", assignedCrate: "Crate A-3", timestamp: "2026-08-06 09:16:01", conveyorStation: "Station 1", sensorStatus: "Operational", processingStatus: "Successful" },
  { classIndexId: "B-000089", classKey: "B", measuredWeight: 677, weightRange: "650–700 g", assignedCrate: "Crate B-2", timestamp: "2026-08-06 09:16:03", conveyorStation: "Station 2", sensorStatus: "Operational", processingStatus: "Successful" },
];

export const crates: CrateInfo[] = [
  { crateId: "Crate A-3", classKey: "A", pineappleCount: 48, maxCapacity: 60, totalWeightGrams: 22800, status: "filling", lastUpdated: "2026-08-06 09:16:01", stationId: "Station 1" },
  { crateId: "Crate A-4", classKey: "A", pineappleCount: 12, maxCapacity: 60, totalWeightGrams: 5640, status: "filling", lastUpdated: "2026-08-06 09:14:22", stationId: "Station 1" },
  { crateId: "Crate B-2", classKey: "B", pineappleCount: 55, maxCapacity: 60, totalWeightGrams: 37500, status: "filling", lastUpdated: "2026-08-06 09:16:03", stationId: "Station 2" },
  { crateId: "Crate C-1", classKey: "C", pineappleCount: 60, maxCapacity: 60, totalWeightGrams: 43200, status: "full", lastUpdated: "2026-08-06 09:15:56", stationId: "Station 3" },
  { crateId: "Crate C-2", classKey: "C", pineappleCount: 15, maxCapacity: 60, totalWeightGrams: 10740, status: "filling", lastUpdated: "2026-08-06 09:15:40", stationId: "Station 3" },
  { crateId: "Crate A-2", classKey: "A", pineappleCount: 60, maxCapacity: 60, totalWeightGrams: 28500, status: "shipped", lastUpdated: "2026-08-06 08:30:00", stationId: "Station 1" },
  { crateId: "Crate B-1", classKey: "B", pineappleCount: 60, maxCapacity: 60, totalWeightGrams: 40800, status: "shipped", lastUpdated: "2026-08-06 08:15:00", stationId: "Station 2" },
];

export const conveyorStations: ConveyorStation[] = [
  { stationId: "Station 1", name: "Conveyor Line A", status: "operational", pineapplesProcessed: 164, currentWeight: 485, currentClass: "A", lastEventTime: "09:16:01", sensorHealth: "OK" },
  { stationId: "Station 2", name: "Conveyor Line B", status: "operational", pineapplesProcessed: 89, currentWeight: 677, currentClass: "B", lastEventTime: "09:16:03", sensorHealth: "OK" },
  { stationId: "Station 3", name: "Conveyor Line C", status: "operational", pineapplesProcessed: 46, currentWeight: 715, currentClass: "C", lastEventTime: "09:15:56", sensorHealth: "REVIEW" },
];

export const processingWeighLogs: WeighLog[] = processingLogs.slice(0, 10).map((log, i) => ({
  id: i + 1,
  grams: log.measuredWeight,
  classKey: log.classKey,
  time: log.timestamp.slice(-8),
  company: log.classIndexId,
}));
