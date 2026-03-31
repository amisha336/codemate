export class AppError extends Error {
  constructor(message, statusCode = 400, details = undefined) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.details = details;
  }
}

export function assert(condition, message, statusCode = 400, details) {
  if (!condition) throw new AppError(message, statusCode, details);
}

