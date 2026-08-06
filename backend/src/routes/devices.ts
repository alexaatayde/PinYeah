import { Router } from "express";
import prisma from "../lib/prisma.js";
import { ApiError } from "../middleware/errorHandler.js";

const router = Router();

// GET /api/devices
router.get("/", async (_req, res) => {
  const devices = await prisma.device.findMany({
    orderBy: { id: "asc" },
  });

  res.json(devices);
});

// PATCH /api/devices/:id
router.patch("/:id", async (req, res) => {
  const existing = await prisma.device.findUnique({ where: { id: req.params.id } });
  if (!existing) throw new ApiError(404, `Device ${req.params.id} not found`);

  const { grams, classKey } = req.body;

  const device = await prisma.device.update({
    where: { id: req.params.id },
    data: {
      ...(grams !== undefined && { grams }),
      ...(classKey !== undefined && { classKey }),
      timestamp: new Date().toISOString(),
    },
  });

  res.json(device);
});

// POST /api/devices/:id/readings
router.post("/:id/readings", async (req, res) => {
  const existing = await prisma.device.findUnique({ where: { id: req.params.id } });
  if (!existing) throw new ApiError(404, `Device ${req.params.id} not found`);

  const { grams } = req.body;

  const device = await prisma.device.update({
    where: { id: req.params.id },
    data: {
      grams,
      timestamp: new Date().toISOString(),
    },
  });

  res.status(201).json(device);
});

export default router;
