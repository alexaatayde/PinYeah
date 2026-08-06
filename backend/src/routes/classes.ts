import { Router } from "express";
import prisma from "../lib/prisma.js";

const router = Router();

// GET /api/classes
router.get("/", async (_req, res) => {
  const classes = await prisma.weightClass.findMany({
    orderBy: { id: "asc" },
  });

  const result = classes.map((c) => ({
    id: c.id,
    name: c.name,
    classKey: c.name,
    minWeight: c.minWeight,
    maxWeight: c.maxWeight,
    rangeLabel: `${c.minWeight}–${c.maxWeight} g`,
  }));

  res.json(result);
});

export default router;
