import { Router } from "express";
import ordersRouter from "./orders.js";
import devicesRouter from "./devices.js";
import systemLogsRouter from "./systemLogs.js";
import processingLogsRouter from "./processingLogs.js";
import cratesRouter from "./crates.js";
import conveyorStationsRouter from "./conveyorStations.js";
import classesRouter from "./classes.js";
import weighLogsRouter from "./weighLogs.js";
import watchRouter from "./watch.js";
import { startConveyor, publish } from "../lib/mqtt.js";

const router = Router();

router.get("/health", (_req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

router.post("/conveyor/start", (_req, res) => {
  startConveyor();
  res.json({ ok: true });
});

router.post("/conveyor/stop", (_req, res) => {
  publish("cmd/stop", "true");
  res.json({ ok: true });
});

router.use("/orders", ordersRouter);
router.use("/devices", devicesRouter);
router.use("/system-logs", systemLogsRouter);
router.use("/processing-logs", processingLogsRouter);
router.use("/crates", cratesRouter);
router.use("/conveyor-stations", conveyorStationsRouter);
router.use("/classes", classesRouter);
router.use("/weigh-logs", weighLogsRouter);
router.use("/watch", watchRouter);

export default router;
