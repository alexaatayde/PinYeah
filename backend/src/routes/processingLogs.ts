import { Router } from "express";
import prisma from "../lib/prisma.js";

const router = Router();

// GET /api/processing-logs
router.get("/", async (req, res) => {
  const limit = Math.min(parseInt(req.query.limit as string) || 100, 500);
  const classKey = req.query.classKey as string | undefined;
  const status = req.query.status as string | undefined;

  const where: Record<string, unknown> = {};
  if (classKey) where.classKey = classKey;
  if (status) where.processingStatus = status;

  const logs = await prisma.processingLog.findMany({
    where,
    orderBy: { timestamp: "desc" },
    take: limit,
  });

  res.json(logs);
});

export default router;
