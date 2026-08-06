import { Router } from "express";
import prisma from "../lib/prisma.js";
import { ApiError } from "../middleware/errorHandler.js";

const router = Router();

// GET /api/crates
router.get("/", async (req, res) => {
  const classKey = req.query.classKey as string | undefined;
  const status = req.query.status as string | undefined;
  const stationId = req.query.stationId as string | undefined;
  const orderId = req.query.orderId as string | undefined;

  const where: Record<string, unknown> = {};
  if (classKey) where.classKey = classKey;
  if (status) where.status = status;
  if (stationId) where.stationId = stationId;
  if (orderId) where.orderId = orderId;

  const crates = await prisma.crate.findMany({
    where,
    orderBy: { lastUpdated: "desc" },
  });

  res.json(crates);
});

// POST /api/crates
router.post("/", async (req, res) => {
  const { crateId, classKey, orderId, stationId, maxCapacity } = req.body;

  if (!crateId || typeof crateId !== "string" || !crateId.trim()) {
    throw new ApiError(400, "Crate ID is required");
  }
  if (!classKey || typeof classKey !== "string") {
    throw new ApiError(400, "Class key is required");
  }
  if (!orderId || typeof orderId !== "string") {
    throw new ApiError(400, "Order ID is required");
  }

  // Verify the order exists
  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order) throw new ApiError(404, `Order ${orderId} not found`);

  // Check for duplicate crate ID
  const existing = await prisma.crate.findUnique({ where: { crateId: crateId.trim() } });
  if (existing) throw new ApiError(409, `Crate ${crateId.trim()} already exists`);

  const created = await prisma.crate.create({
    data: {
      crateId: crateId.trim(),
      classKey,
      orderId,
      stationId: stationId ?? "",
      maxCapacity: maxCapacity ?? 60,
      pineappleCount: 0,
      totalWeightGrams: 0,
      status: "filling",
      lastUpdated: new Date().toISOString(),
    },
  });

  res.status(201).json(created);
});

export default router;
