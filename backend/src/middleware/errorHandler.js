import { z } from "zod";

export function errorHandler(err, req, res, next) {
  const statusCode = err?.statusCode || 500;

  if (err instanceof z.ZodError) {
    return res.status(400).json({
      message: "Validation error",
      errors: err.issues.map((i) => ({
        path: i.path.join("."),
        message: i.message
      }))
    });
  }

  return res.status(statusCode).json({
    message: err?.message || "Server error",
    details: err?.details
  });
}

