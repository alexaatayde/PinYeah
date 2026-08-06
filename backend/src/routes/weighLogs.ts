import { Router } from "express";
import prisma from "../lib/prisma.js";

const router = Router();

// GET /api/weigh-logs
router.get("/", async (req, res) => {
  const limit = Math.min(parseInt(req.query.limit as string) || 50, 200);
  const classKey = req.query.classKey as string | undefined;
  const orderId = req.query.orderId as string | undefined;

  const where: Record<string, unknown> = {};
  if (classKey) where.classKey = classKey;
  if (orderId) where.orderId = orderId;

  const logs = await prisma.weighLog.findMany({
    where,
    orderBy: { time: "desc" },
    take: limit,
  });

  const result = logs.map((l) => ({
    id: l.id,
    grams: l.grams,
    classKey: l.classKey,
    time: l.time.toISOString(),
    company: l.company,
    orderId: l.orderId,
  }));

  res.json(result);
});

// POST /api/weigh-logs
router.post("/", async (req, res) => {
  const { grams, classKey, company, orderId } = req.body;

  const log = await prisma.weighLog.create({
    data: {
      grams,
      classKey: classKey ?? "system",
      company,
      orderId,
      time: new Date(),
    },
  });

  res.status(201).json({
    id: log.id,
    grams: log.grams,
    classKey: log.classKey,
    time: log.time.toISOString(),
    company: log.company,
    orderId: log.orderId,
  });
});

export default router;
