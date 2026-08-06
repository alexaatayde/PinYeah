import { Router } from "express";
import prisma from "../lib/prisma.js";
import { ApiError } from "../middleware/errorHandler.js";

const router = Router();

// GET /api/orders
router.get("/", async (req, res) => {
  const { status, search, urgent } = req.query;

  const where: Record<string, unknown> = {};
  if (status && typeof status === "string") where.status = status;
  if (urgent === "true") where.urgent = true;
  if (search && typeof search === "string") {
    where.OR = [
      { company: { contains: search } },
      { id: { contains: search } },
    ];
  }

  const orders = await prisma.order.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  res.json(orders);
});

// GET /api/orders/:id
router.get("/:id", async (req, res) => {
  const order = await prisma.order.findUnique({
    where: { id: req.params.id },
  });

  if (!order) throw new ApiError(404, `Order ${req.params.id} not found`);

  res.json(order);
});

// POST /api/orders
router.post("/", async (req, res) => {
  const { company, classKey, qtyTarget, dueLabel, title, startedLabel, urgent } = req.body;

  const id = `ORD-${Math.floor(Math.random() * 9000 + 1000)}`;

  const order = await prisma.order.create({
    data: {
      id,
      company,
      classKey: classKey ?? "A",
      qtyTarget,
      dueLabel: dueLabel ?? "",
      title,
      startedLabel,
      urgent: urgent ?? false,
    },
  });

  res.status(201).json(order);
});

// PATCH /api/orders/:id
router.patch("/:id", async (req, res) => {
  const existing = await prisma.order.findUnique({ where: { id: req.params.id } });
  if (!existing) throw new ApiError(404, `Order ${req.params.id} not found`);

  const { company, classKey, qtyProcessed, qtyTarget, dueLabel, status, urgent, title, startedLabel } = req.body;

  const order = await prisma.order.update({
    where: { id: req.params.id },
    data: {
      ...(company !== undefined && { company }),
      ...(classKey !== undefined && { classKey }),
      ...(qtyProcessed !== undefined && { qtyProcessed }),
      ...(qtyTarget !== undefined && { qtyTarget }),
      ...(dueLabel !== undefined && { dueLabel }),
      ...(status !== undefined && { status }),
      ...(urgent !== undefined && { urgent }),
      ...(title !== undefined && { title }),
      ...(startedLabel !== undefined && { startedLabel }),
    },
  });

  res.json(order);
});

// DELETE /api/orders/:id
router.delete("/:id", async (req, res) => {
  const existing = await prisma.order.findUnique({ where: { id: req.params.id } });
  if (!existing) throw new ApiError(404, `Order ${req.params.id} not found`);

  await prisma.order.delete({ where: { id: req.params.id } });
  res.status(204).send();
});

// GET /api/orders/:id/activities — repurposes processing_logs for this order's class
router.get("/:id/activities", async (req, res) => {
  const order = await prisma.order.findUnique({ where: { id: req.params.id } });
  if (!order) throw new ApiError(404, `Order ${req.params.id} not found`);

  const logs = await prisma.processingLog.findMany({
    where: { classKey: order.classKey },
    orderBy: { timestamp: "desc" },
    take: 50,
  });

  const activities = logs.map((l) => ({
    time: l.timestamp,
    event: l.processingStatus === "Rejected" ? "Rejected" : "Weighed",
    details: `Pineapple weighed at ${l.measuredWeight}g (${l.classKey}) → ${l.processingStatus}`,
    operator: l.conveyorStation ?? l.sensorStatus ?? "System",
    tone: l.processingStatus === "Rejected" ? ("alert" as const) : ("status" as const),
  }));

  res.json(activities);
});

export default router;
