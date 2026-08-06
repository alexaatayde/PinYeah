import { Router } from "express";
import ordersRouter from "./orders.js";
import devicesRouter from "./devices.js";
import weighLogsRouter from "./weighLogs.js";
import classesRouter from "./classes.js";
import systemLogsRouter from "./systemLogs.js";
import watchRouter from "./watch.js";

const router = Router();

router.get("/health", (_req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

router.use("/orders", ordersRouter);
router.use("/devices", devicesRouter);
router.use("/weigh-logs", weighLogsRouter);
router.use("/classes", classesRouter);
router.use("/system-logs", systemLogsRouter);
router.use("/watch", watchRouter);

export default router;
