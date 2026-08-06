import { Router } from "express";
import prisma from "../lib/prisma.js";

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

export default router;
