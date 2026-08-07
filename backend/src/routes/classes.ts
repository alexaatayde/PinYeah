import { Router } from "express";
import prisma from "../lib/prisma.js";
import { ApiError } from "../middleware/errorHandler.js";

const router = Router();

function formatClass(c: { id: number; name: string; minWeight: number; maxWeight: number }) {
  return {
    id: c.id,
    name: c.name,
    classKey: c.name,
    minWeight: c.minWeight,
    maxWeight: c.maxWeight,
    rangeLabel: `${c.minWeight}–${c.maxWeight} g`,
  };
}

// GET /api/classes
router.get("/", async (_req, res) => {
  const classes = await prisma.weightClass.findMany({
    orderBy: { id: "asc" },
  });

  res.json(classes.map(formatClass));
});

// POST /api/classes
router.post("/", async (req, res) => {
  const { name, minWeight, maxWeight } = req.body;

  if (!name || typeof name !== "string" || !name.trim()) {
    throw new ApiError(400, "Class name is required");
  }
  if (minWeight == null || typeof minWeight !== "number" || minWeight <= 0) {
    throw new ApiError(400, "minWeight must be a positive number");
  }
  if (maxWeight == null || typeof maxWeight !== "number" || maxWeight <= 0) {
    throw new ApiError(400, "maxWeight must be a positive number");
  }
  if (minWeight >= maxWeight) {
    throw new ApiError(400, "minWeight must be less than maxWeight");
  }

  const created = await prisma.weightClass.create({
    data: { name: name.trim(), minWeight, maxWeight },
  });

  res.status(201).json(formatClass(created));
});

// PATCH /api/classes/:id
router.patch("/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) throw new ApiError(400, "Invalid class id");

  const existing = await prisma.weightClass.findUnique({ where: { id } });
  if (!existing) throw new ApiError(404, `Class ${req.params.id} not found`);

  const { name, minWeight, maxWeight } = req.body;

  if (minWeight !== undefined && maxWeight === undefined && existing.maxWeight <= minWeight) {
    throw new ApiError(400, "minWeight must be less than maxWeight");
  }
  if (maxWeight !== undefined && minWeight === undefined && existing.minWeight >= maxWeight) {
    throw new ApiError(400, "minWeight must be less than maxWeight");
  }
  if (minWeight !== undefined && maxWeight !== undefined && minWeight >= maxWeight) {
    throw new ApiError(400, "minWeight must be less than maxWeight");
  }

  const updated = await prisma.weightClass.update({
    where: { id },
    data: {
      ...(name !== undefined && { name: name.trim() }),
      ...(minWeight !== undefined && { minWeight }),
      ...(maxWeight !== undefined && { maxWeight }),
    },
  });

  res.json(formatClass(updated));
});

// DELETE /api/classes/:id
router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) throw new ApiError(400, "Invalid class id");

  const existing = await prisma.weightClass.findUnique({ where: { id } });
  if (!existing) throw new ApiError(404, `Class ${req.params.id} not found`);

  await prisma.weightClass.delete({ where: { id } });
  res.status(204).send();
});

export default router;
