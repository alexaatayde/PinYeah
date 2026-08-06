import { Router } from "express";
import prisma from "../lib/prisma.js";

const router = Router();

// GET /api/conveyor-stations
router.get("/", async (req, res) => {
  const status = req.query.status as string | undefined;

  const where: Record<string, unknown> = {};
  if (status) where.status = status;

  const stations = await prisma.conveyorStation.findMany({
    where,
    orderBy: { stationId: "asc" },
  });

  res.json(stations);
});

export default router;
