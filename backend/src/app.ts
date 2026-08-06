import express from "express";
import cors from "cors";
import morgan from "morgan";
import { config } from "./config.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";
import apiRouter from "./routes/index.js";

export function createApp() {
  const app = express();

  // Middleware
  app.use(cors({ origin: config.corsOrigin, credentials: true }));
  app.use(express.json({ limit: "1mb" }));
  app.use(morgan("dev"));

  // API routes
  app.use("/api", apiRouter);

  // 404 handler
  app.use(notFound);

  // Error handler
  app.use(errorHandler);

  return app;
}
