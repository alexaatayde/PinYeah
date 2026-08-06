import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function todayAt(timeStr: string): Date {
  const [h, m, s] = timeStr.split(":").map(Number);
  const d = new Date();
  d.setHours(h, m, s ?? 0, 0);
  return d;
}

async function main() {
  console.log("Seeding PinYeah database...");

  // ── Clear existing data (reverse dependency order) ──
  await prisma.systemLog.deleteMany();
  await prisma.weighLog.deleteMany();
  await prisma.orderActivity.deleteMany();
  await prisma.orderClass.deleteMany();
  await prisma.order.deleteMany();
  await prisma.device.deleteMany();
  await prisma.classDefinition.deleteMany();

  // ── Class Definitions ──
  await prisma.classDefinition.createMany({
    data: [
      { name: "Class A", classKey: "A", mateWeightGrams: 300, mangoWeightGrams: 200 },
      { name: "Class B", classKey: "B", mateWeightGrams: 250, mangoWeightGrams: 350 },
    ],
  });
  console.log("  ✓ Class definitions seeded");

  // ── Devices ──
  await prisma.device.createMany({
    data: [
      { id: "DEV-A-01", classKey: "A", grams: 300, lastReadAt: todayAt("10:42:01") },
      { id: "DEV-B-44", classKey: "B", grams: 250, lastReadAt: todayAt("10:41:59") },
      { id: "DEV-C-99", classKey: "C", grams: 420, lastReadAt: todayAt("10:42:05") },
    ],
  });
  console.log("  ✓ Devices seeded");

  // ── Orders (canonicalized — ordersGrid wins on conflicts, dashboardOrders folded in) ──

  // ORD-7729: ordersGrid base + urgent from dashboardOrders
  await prisma.order.create({
    data: {
      id: "ORD-7729",
      company: "Acme Corp Logistics",
      classKey: "A",
      qtyProcessed: 1,
      qtyTarget: 100,
      dueLabel: "12:30 PM",
      status: "due",
      urgent: true,
    },
  });

  // ORD-8812: ordersGrid version
  await prisma.order.create({
    data: {
      id: "ORD-8812",
      company: "Global Export Ltd",
      classKey: "B",
      qtyProcessed: 45,
      qtyTarget: 500,
      dueLabel: "Tomorrow",
      status: "processing",
    },
  });

  // ORD-9021: ordersGrid version
  await prisma.order.create({
    data: {
      id: "ORD-9021",
      company: "Nordic Supplies",
      classKey: "C",
      qtyProcessed: 0,
      qtyTarget: 50,
      dueLabel: "Oct 24",
      status: "pending",
    },
  });

  // ORD-9100: dashboardOrders only
  await prisma.order.create({
    data: {
      id: "ORD-9100",
      company: "Oasis Trade Route",
      classKey: "A",
      qtyProcessed: 10,
      qtyTarget: 10,
      dueLabel: "Oct 28",
      status: "due",
    },
  });

  // ORD-8924-BREAD: ordersGrid only, with nested classes
  await prisma.order.create({
    data: {
      id: "ORD-8924-BREAD",
      company: "Bread snack packaging",
      classKey: "A",
      qtyProcessed: 6820,
      qtyTarget: 10000,
      dueLabel: "14:30 Today",
      status: "processing",
      title: "Bread snack packaging",
      startedLabel: "Started Today, 08:30 AM",
      orderClasses: {
        create: [
          {
            classKey: "A",
            name: "Class A - Premium",
            tolerance: "±2g",
            range: "200g - 250g",
            target: 5000,
          },
          {
            classKey: "B",
            name: "Class B - Standard",
            tolerance: "±5g",
            range: "250g - 400g",
            target: 3000,
          },
        ],
      },
    },
  });
  console.log("  ✓ Orders seeded (with classes)");

  // ── Order Activities (for ORD-8924-BREAD) ──
  await prisma.orderActivity.createMany({
    data: [
      {
        orderId: "ORD-8924-BREAD",
        time: todayAt("10:42:15"),
        event: "Parameter Update",
        details: "Class B tolerance adjusted to ±5g",
        operator: "System_Auto",
        tone: "parameter",
      },
      {
        orderId: "ORD-8924-BREAD",
        time: todayAt("09:15:00"),
        event: "Alert",
        details: "Consecutive underweight rejects detected (Line 2)",
        operator: "Sensor_L2",
        tone: "alert",
      },
      {
        orderId: "ORD-8924-BREAD",
        time: todayAt("08:30:00"),
        event: "Status Change",
        details: "Order processing started",
        operator: "Admin_JS",
        tone: "status",
      },
    ],
  });
  console.log("  ✓ Order activities seeded");

  // ── Weigh Logs (merged from all mock sets) ──
  await prisma.weighLog.createMany({
    data: [
      // Global feed (from weighLogs)
      { grams: 300, classKey: "A", time: todayAt("10:42:01") },
      { grams: 250, classKey: "B", time: todayAt("10:41:59") },
      { grams: 420, classKey: "C", time: todayAt("10:41:05") },
      { grams: 295, classKey: "A", time: todayAt("10:38:12") },
      { grams: 305, classKey: "A", time: todayAt("10:35:44") },
      { grams: 248, classKey: "B", time: todayAt("10:30:11") },
      // Orders page panel (from ordersWeighLogs)
      { grams: 200, classKey: "A", time: todayAt("10:42:15"), company: "Acme Corp" },
      { grams: 250, classKey: "B", time: todayAt("10:41:03"), company: "Global Exp" },
      { grams: 420, classKey: "C", time: todayAt("10:38:22"), company: "Nordic Sup" },
      { grams: 200, classKey: "system", time: todayAt("10:30:00"), company: "System Check" },
      // Order detail panel (from orderDetailsWeighLogs) — scoped to ORD-8924-BREAD
      { grams: 202, classKey: "A", time: todayAt("10:45:21"), orderId: "ORD-8924-BREAD" },
      { grams: 258, classKey: "B", time: todayAt("10:45:18"), orderId: "ORD-8924-BREAD" },
      { grams: 410, classKey: "C", time: todayAt("10:45:12"), orderId: "ORD-8924-BREAD" },
      { grams: 205, classKey: "A", time: todayAt("10:45:05"), orderId: "ORD-8924-BREAD" },
    ],
  });
  console.log("  ✓ Weigh logs seeded");

  // ── System Logs ──
  await prisma.systemLog.createMany({
    data: [
      {
        timestamp: todayAt("10:42:15"),
        source: "Dev-Alpha",
        classKey: "A",
        payload: "300 grams recorded. Tolerance valid.",
        status: "OK",
      },
      {
        timestamp: todayAt("10:42:14"),
        source: "Dev-Beta",
        classKey: "B",
        payload: "250 grams recorded. Flagged for secondary review.",
        status: "REVIEW",
      },
      {
        timestamp: todayAt("10:42:12"),
        source: "Dev-Gamma",
        classKey: "C",
        payload: "420 grams recorded. High density anomaly detected.",
        status: "WARN",
      },
      {
        timestamp: todayAt("10:41:59"),
        source: "Dev-Alpha",
        classKey: "A",
        payload: "298 grams recorded. Tolerance valid.",
        status: "OK",
      },
      {
        timestamp: todayAt("10:41:55"),
        source: "Dev-Delta",
        classKey: "A",
        payload: "305 grams recorded. Tolerance valid.",
        status: "OK",
      },
    ],
  });
  console.log("  ✓ System logs seeded");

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
