import { PrismaClient } from "../generated/client/index.js";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding PinYeah database...");

  // ── Clear existing data (reverse dependency order) ──
  await prisma.processingLog.deleteMany();
  await prisma.systemLog.deleteMany();
  await prisma.conveyorStation.deleteMany();
  await prisma.crate.deleteMany();
  await prisma.device.deleteMany();
  await prisma.order.deleteMany();
  await prisma.weightClass.deleteMany();

  // ── Orders ──
  await prisma.order.createMany({
    data: [
      { id: "ORD-7729", company: "Acme Global Logistics", classKey: "A", qtyProcessed: 1, qtyTarget: 100, dueLabel: "12:30 PM", status: "due", urgent: true },
      { id: "ORD-8812", company: "Nexus Export Co.", classKey: "C", qtyProcessed: 45, qtyTarget: 50, dueLabel: "Tomorrow", status: "due" },
      { id: "ORD-9021", company: "Stark Industries Freight", classKey: "B", qtyProcessed: 0, qtyTarget: 200, dueLabel: "Oct 24", status: "due" },
      { id: "ORD-9100", company: "Oasis Trade Route", classKey: "A", qtyProcessed: 10, qtyTarget: 10, dueLabel: "Oct 28", status: "due" },
      { id: "ORD-7729-BREAD", company: "Bread snack packaging", classKey: "A", qtyProcessed: 6820, qtyTarget: 10000, dueLabel: "14:30 Today", status: "processing", title: "Bread snack packaging", startedLabel: "Started Today, 08:30 AM" },
    ],
  });
  console.log("  ✓ Orders seeded");

  // ── Weight Classes ──
  await prisma.weightClass.createMany({
    data: [
      { name: "A", minWeight: 450, maxWeight: 500 },
      { name: "B", minWeight: 650, maxWeight: 700 },
      { name: "C", minWeight: 701, maxWeight: 750 },
    ],
  });
  console.log("  ✓ Weight classes seeded");

  // ── Devices ──
  await prisma.device.createMany({
    data: [
      { id: "device_A", classKey: "A", grams: 480, timestamp: "10:42:01" },
      { id: "device_B", classKey: "B", grams: 680, timestamp: "10:41:59" },
      { id: "device_C", classKey: "C", grams: 720, timestamp: "10:42:05" },
    ],
  });
  console.log("  ✓ Devices seeded");

  // ── System Logs ──
  await prisma.systemLog.createMany({
    data: [
      { timestamp: "10:42:15.001", source: "Dev-Alpha", classKey: "A", payload: "Sensor calibration cycle completed. Drift within ±0.3 g.", status: "OK" },
      { timestamp: "10:42:14.890", source: "Dev-Beta", classKey: "B", payload: "Network latency spike detected (142 ms). Retry succeeded.", status: "REVIEW" },
      { timestamp: "10:42:12.105", source: "Dev-Gamma", classKey: "C", payload: "Power rail fluctuation detected on bus B. UPS engaged.", status: "WARN" },
      { timestamp: "10:41:59.002", source: "Dev-Alpha", classKey: "A", payload: "Heartbeat acknowledged. Firmware v2.4.1 running.", status: "OK" },
      { timestamp: "10:41:55.333", source: "Dev-Delta", classKey: "A", payload: "Load cell zero-balance check passed.", status: "OK" },
    ],
  });
  console.log("  ✓ System logs seeded");

  // ── Processing Logs ──
  await prisma.processingLog.createMany({
    data: [
      { classIndexId: "A-000157", classKey: "A", measuredWeight: 472, weightRange: "450–500 g", assignedCrate: "Crate A-3", timestamp: "2026-08-06 09:15:22", conveyorStation: "Station 1", sensorStatus: "Operational", processingStatus: "Successful" },
      { classIndexId: "B-000083", classKey: "B", measuredWeight: 681, weightRange: "650–700 g", assignedCrate: "Crate B-2", timestamp: "2026-08-06 09:15:24", conveyorStation: "Station 2", sensorStatus: "Operational", processingStatus: "Successful" },
      { classIndexId: "A-000158", classKey: "A", measuredWeight: 489, weightRange: "450–500 g", assignedCrate: "Crate A-3", timestamp: "2026-08-06 09:15:26", conveyorStation: "Station 1", sensorStatus: "Operational", processingStatus: "Successful" },
      { classIndexId: "C-000042", classKey: "C", measuredWeight: 720, weightRange: "701–750 g", assignedCrate: "Crate C-1", timestamp: "2026-08-06 09:15:27", conveyorStation: "Station 3", sensorStatus: "Operational", processingStatus: "Successful" },
      { classIndexId: "B-000084", classKey: "B", measuredWeight: 695, weightRange: "650–700 g", assignedCrate: "Crate B-2", timestamp: "2026-08-06 09:15:29", conveyorStation: "Station 2", sensorStatus: "Operational", processingStatus: "Successful" },
    ],
  });
  console.log("  ✓ Processing logs seeded");

  // ── Crates ──
  await prisma.crate.createMany({
    data: [
      { crateId: "Crate A-3", classKey: "A", orderId: "ORD-7729-BREAD", pineappleCount: 48, maxCapacity: 60, totalWeightGrams: 22800, status: "filling", lastUpdated: "2026-08-06 09:16:01", stationId: "Station 1" },
      { crateId: "Crate A-4", classKey: "A", orderId: "ORD-9100", pineappleCount: 12, maxCapacity: 60, totalWeightGrams: 5640, status: "filling", lastUpdated: "2026-08-06 09:14:22", stationId: "Station 1" },
      { crateId: "Crate B-2", classKey: "B", orderId: "ORD-9021", pineappleCount: 55, maxCapacity: 60, totalWeightGrams: 37500, status: "filling", lastUpdated: "2026-08-06 09:16:03", stationId: "Station 2" },
      { crateId: "Crate C-1", classKey: "C", orderId: "ORD-8812", pineappleCount: 60, maxCapacity: 60, totalWeightGrams: 43200, status: "full", lastUpdated: "2026-08-06 09:15:56", stationId: "Station 3" },
      { crateId: "Crate C-2", classKey: "C", orderId: "ORD-8812", pineappleCount: 15, maxCapacity: 60, totalWeightGrams: 10740, status: "filling", lastUpdated: "2026-08-06 09:15:40", stationId: "Station 3" },
      { crateId: "Crate A-2", classKey: "A", orderId: "ORD-7729-BREAD", pineappleCount: 60, maxCapacity: 60, totalWeightGrams: 28500, status: "shipped", lastUpdated: "2026-08-06 08:30:00", stationId: "Station 1" },
      { crateId: "Crate B-1", classKey: "B", orderId: "ORD-9021", pineappleCount: 60, maxCapacity: 60, totalWeightGrams: 40800, status: "shipped", lastUpdated: "2026-08-06 08:15:00", stationId: "Station 2" },
    ],
  });
  console.log("  ✓ Crates seeded");

  // ── Conveyor Stations ──
  await prisma.conveyorStation.createMany({
    data: [
      { stationId: "Station 1", name: "Conveyor Line A", status: "operational", pineapplesProcessed: 164, currentWeight: 485, currentClass: "A", lastEventTime: "09:16:01", sensorHealth: "OK" },
      { stationId: "Station 2", name: "Conveyor Line B", status: "operational", pineapplesProcessed: 89, currentWeight: 677, currentClass: "B", lastEventTime: "09:16:03", sensorHealth: "OK" },
      { stationId: "Station 3", name: "Conveyor Line C", status: "operational", pineapplesProcessed: 46, currentWeight: 715, currentClass: "C", lastEventTime: "09:15:56", sensorHealth: "REVIEW" },
    ],
  });
  console.log("  ✓ Conveyor stations seeded");

  console.log("\nSeed complete!");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
