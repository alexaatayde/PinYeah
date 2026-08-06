import { Router } from "express";
import prisma from "../lib/prisma.js";

const router = Router();

// GET /api/system-logs
router.get("/", async (req, res) => {
  const limit = Math.min(parseInt(req.query.limit as string) || 100, 500);
  const status = req.query.status as string | undefined;

  const where: Record<string, unknown> = {};
  if (status) where.status = status;

  const logs = await prisma.systemLog.findMany({
    where,
    orderBy: { timestamp: "desc" },
    take: limit,
  });

  const result = logs.map((l) => ({
    id: l.id,
    timestamp: l.timestamp.toISOString(),
    source: l.source,
    classKey: l.classKey,
    payload: l.payload,
    status: l.status,
  }));

  res.json(result);
});

export default router;
