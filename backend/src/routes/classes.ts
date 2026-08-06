import { Router } from "express";
import prisma from "../lib/prisma.js";

const router = Router();

// GET /api/classes
router.get("/", async (_req, res) => {
  const classes = await prisma.classDefinition.findMany({
    orderBy: { id: "asc" },
  });

  const result = classes.map((c) => ({
    id: c.id,
    name: c.name,
    classKey: c.classKey,
    mateWeight: `${c.mateWeightGrams}g`,
    mangoWeight: `${c.mangoWeightGrams}g`,
  }));

  res.json(result);
});

// POST /api/classes
router.post("/", async (req, res) => {
  const { name, classKey, mateWeightGrams, mangoWeightGrams } = req.body;

  const classDef = await prisma.classDefinition.create({
    data: {
      name,
      classKey: classKey ?? null,
      mateWeightGrams,
      mangoWeightGrams,
    },
  });

  res.status(201).json({
    id: classDef.id,
    name: classDef.name,
    classKey: classDef.classKey,
    mateWeight: `${classDef.mateWeightGrams}g`,
    mangoWeight: `${classDef.mangoWeightGrams}g`,
  });
});

export default router;
