import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import dotenv from "dotenv";

import { User } from "../models/User.js";
import { PasswordResetToken } from "../models/PasswordResetToken.js";
import { AppError, assert } from "../utils/errors.js";
import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema
} from "../validators/auth.validators.js";
import { requireAuth } from "../middleware/auth.js";

dotenv.config();

const router = Router();

function signToken(userId) {
  return jwt.sign({ sub: userId }, process.env.JWT_SECRET, { expiresIn: "30d" });
}

router.post("/register", async (req, res, next) => {
  try {
    const data = registerSchema.parse(req.body);

    const existing = await User.findOne({ email: data.email });
    assert(!existing, "Email already registered", 409);

    const passwordHash = await bcrypt.hash(data.password, 10);
    const user = await User.create({
      name: { first: data.firstName, middle: data.middleName, last: data.lastName },
      email: data.email,
      passwordHash,
      contactNumber: data.contactNumber,
      gender: data.gender,
      dob: data.dob,
      role: data.role || "user",
      country: data.country,
      state: data.state,
      city: data.city
    });

    const token = signToken(user._id.toString());
    res.status(201).json({
      token,
      user: await User.findById(user._id).select("-passwordHash")
    });
  } catch (e) {
    next(e);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    const data = loginSchema.parse(req.body);
    const user = await User.findOne({ email: data.email });
    if (!user) throw new AppError("Invalid credentials", 401);
    const ok = await bcrypt.compare(data.password, user.passwordHash);
    if (!ok) throw new AppError("Invalid credentials", 401);

    const token = signToken(user._id.toString());
    res.json({ token, user: await User.findById(user._id).select("-passwordHash") });
  } catch (e) {
    next(e);
  }
});

// For production: send token by email/SMS. Here we return it for testing.
router.post("/forgot-password", async (req, res, next) => {
  try {
    const data = forgotPasswordSchema.parse(req.body);
    const user = await User.findOne({ email: data.email });
    if (!user) return res.json({ message: "If the email exists, a reset token was created." });

    const rawToken = crypto.randomBytes(24).toString("hex");
    const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

    await PasswordResetToken.create({ userId: user._id, tokenHash, expiresAt });

    res.json({
      message: "Reset token created (dev mode).",
      token: rawToken,
      expiresInMinutes: 15
    });
  } catch (e) {
    next(e);
  }
});

// Extra endpoint (needed to complete forgot-password flow)
router.post("/reset-password", async (req, res, next) => {
  try {
    const data = resetPasswordSchema.parse(req.body);
    const tokenHash = crypto.createHash("sha256").update(data.token).digest("hex");

    const record = await PasswordResetToken.findOne({ tokenHash });
    if (!record) throw new AppError("Invalid or expired token", 400);

    const user = await User.findById(record.userId);
    if (!user) throw new AppError("Invalid token", 400);

    user.passwordHash = await bcrypt.hash(data.newPassword, 10);
    await user.save();
    await PasswordResetToken.deleteMany({ userId: user._id });

    res.json({ message: "Password reset successful" });
  } catch (e) {
    next(e);
  }
});

router.post("/change-password", requireAuth, async (req, res, next) => {
  try {
    const data = changePasswordSchema.parse(req.body);
    const user = await User.findById(req.user._id);
    if (!user) throw new AppError("Unauthorized", 401);

    const ok = await bcrypt.compare(data.currentPassword, user.passwordHash);
    if (!ok) throw new AppError("Current password is incorrect", 400);

    user.passwordHash = await bcrypt.hash(data.newPassword, 10);
    await user.save();
    res.json({ message: "Password updated" });
  } catch (e) {
    next(e);
  }
});

export default router;

