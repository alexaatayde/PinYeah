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
    include: { orderClasses: true },
    orderBy: { createdAt: "desc" },
  });

  res.json(orders);
});

// GET /api/orders/:id
router.get("/:id", async (req, res) => {
  const order = await prisma.order.findUnique({
    where: { id: req.params.id },
    include: { orderClasses: true },
  });

  if (!order) throw new ApiError(404, `Order ${req.params.id} not found`);

  res.json(order);
});

// POST /api/orders
router.post("/", async (req, res) => {
  const { id, company, classKey, qtyTarget, dueLabel, title, startedLabel, classes, urgent } = req.body;

  const order = await prisma.order.create({
    data: {
      id: id ?? undefined,
      company,
      classKey: classKey ?? "A",
      qtyTarget,
      dueLabel: dueLabel ?? "",
      title,
      startedLabel,
      urgent: urgent ?? false,
      orderClasses: classes
        ? {
            create: classes.map((c: { classKey: string; name: string; tolerance: string; range: string; target: number }) => ({
              classKey: c.classKey,
              name: c.name,
              tolerance: c.tolerance,
              range: c.range,
              target: c.target,
            })),
          }
        : undefined,
    },
    include: { orderClasses: true },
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
    include: { orderClasses: true },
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

// GET /api/orders/:id/activities
router.get("/:id/activities", async (req, res) => {
  const existing = await prisma.order.findUnique({ where: { id: req.params.id } });
  if (!existing) throw new ApiError(404, `Order ${req.params.id} not found`);

  const activities = await prisma.orderActivity.findMany({
    where: { orderId: req.params.id },
    orderBy: { time: "desc" },
  });

  res.json(activities);
});

// POST /api/orders/:id/activities
router.post("/:id/activities", async (req, res) => {
  const existing = await prisma.order.findUnique({ where: { id: req.params.id } });
  if (!existing) throw new ApiError(404, `Order ${req.params.id} not found`);

  const { event, details, operator, tone } = req.body;

  const activity = await prisma.orderActivity.create({
    data: {
      orderId: req.params.id,
      event,
      details,
      operator,
      tone: tone ?? "status",
    },
  });

  res.status(201).json(activity);
});

export default router;
