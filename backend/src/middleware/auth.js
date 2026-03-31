import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { AppError } from "../utils/errors.js";
import { User } from "../models/User.js";

dotenv.config();

export async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const [scheme, token] = header.split(" ");
    if (scheme !== "Bearer" || !token) throw new AppError("Unauthorized", 401);

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.sub).select("-passwordHash");
    if (!user) throw new AppError("Unauthorized", 401);
    req.user = user;
    next();
  } catch (e) {
    next(new AppError("Unauthorized", 401));
  }
}

export function requireAdmin(req, res, next) {
  if (req.user?.role !== "admin") return next(new AppError("Forbidden", 403));
  next();
}

