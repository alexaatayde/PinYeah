import type { Request, Response, NextFunction } from "express";

export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public details?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof ApiError) {
    res.status(err.statusCode).json({
      error: { message: err.message, details: err.details },
    });
    return;
  }

  console.error("Unhandled error:", err);
  res.status(500).json({
    error: { message: "Internal server error" },
  });
}

export function notFound(_req: Request, res: Response): void {
  res.status(404).json({ error: { message: "Route not found" } });
}
