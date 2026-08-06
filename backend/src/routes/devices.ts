import { Router } from "express";
import prisma from "../lib/prisma.js";
import { ApiError } from "../middleware/errorHandler.js";

const router = Router();

// GET /api/devices
router.get("/", async (_req, res) => {
  const devices = await prisma.device.findMany({
    orderBy: { id: "asc" },
  });

  const result = devices.map((d) => ({
    id: d.id,
    classKey: d.classKey,
    grams: d.grams,
    timestamp: d.lastReadAt.toISOString(),
  }));

  res.json(result);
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
      lastReadAt: new Date(),
    },
  });

  res.json({
    id: device.id,
    classKey: device.classKey,
    grams: device.grams,
    timestamp: device.lastReadAt.toISOString(),
  });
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
      lastReadAt: new Date(),
    },
  });

  // Also create a weigh log entry
  await prisma.weighLog.create({
    data: {
      grams,
      classKey: device.classKey,
      time: new Date(),
    },
  });

  res.status(201).json({
    id: device.id,
    classKey: device.classKey,
    grams: device.grams,
    timestamp: device.lastReadAt.toISOString(),
  });
});

export default router;
