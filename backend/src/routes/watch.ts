import { Router } from "express";
import { getWatchState } from "../lib/mqtt.js";

const router = Router();

// GET /api/watch
router.get("/", (_req, res) => {
  res.json(getWatchState());
});

export default router;
