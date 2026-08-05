import type { Order, DeviceReading, WeighLog, ClassRow, OrderActivity, SystemLog } from "@/types";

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
  { timestamp: "10:42:15.001", source: "Dev-Alpha", classKey: "A", payload: "300 grams recorded. Tolerance valid.", status: "OK" },
  { timestamp: "10:42:14.890", source: "Dev-Beta", classKey: "B", payload: "250 grams recorded. Flagged for secondary review.", status: "REVIEW" },
  { timestamp: "10:42:12.105", source: "Dev-Gamma", classKey: "C", payload: "420 grams recorded. High density anomaly detected.", status: "WARN" },
  { timestamp: "10:41:59.002", source: "Dev-Alpha", classKey: "A", payload: "298 grams recorded. Tolerance valid.", status: "OK" },
  { timestamp: "10:41:55.333", source: "Dev-Delta", classKey: "A", payload: "305 grams recorded. Tolerance valid.", status: "OK" },
];
