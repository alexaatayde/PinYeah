import { Router } from "express";
import prisma from "../lib/prisma.js";

const router = Router();

// GET /api/weigh-logs — repurposes processing_logs as weigh-log feed
router.get("/", async (req, res) => {
  const limit = Math.min(parseInt(req.query.limit as string) || 50, 200);
  const classKey = req.query.classKey as string | undefined;
  const orderId = req.query.orderId as string | undefined;

  const where: Record<string, unknown> = {};
  if (classKey) where.classKey = classKey;
  if (orderId) where.crate = { orderId };

  const logs = await prisma.processingLog.findMany({
    where,
    orderBy: { timestamp: "desc" },
    take: limit,
  });

  const result = logs.map((l) => ({
    id: Number(l.id),
    grams: l.measuredWeight,
    classKey: l.classKey,
    time: l.timestamp.length > 8 ? l.timestamp.slice(-8) : l.timestamp,
    fullTimestamp: l.timestamp,
    company: l.classIndexId ?? l.conveyorStation ?? undefined,
    orderId: orderId ?? undefined,
  }));

  res.json(result);
});

export default router;
