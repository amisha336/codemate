import { Router } from "express";
import { z } from "zod";

import { requireAuth } from "../middleware/auth.js";
import { uploadImage } from "../middleware/upload.js";
import { Certificate } from "../models/Certificate.js";
import { User } from "../models/User.js";
import { AppError } from "../utils/errors.js";
import { createCertificateSchema } from "../validators/certificate.validators.js";

const router = Router();
const userIdParamSchema = z.object({ userId: z.string().min(1) });
const idParamSchema = z.object({ id: z.string().min(1) });

router.post("/", requireAuth, uploadImage.single("image"), async (req, res, next) => {
  try {
    const data = createCertificateSchema.parse(req.body);
    if (!req.file) throw new AppError("Certificate image is required", 400);

    const ownerId = data.userId || req.user._id.toString();
    if (ownerId !== req.user._id.toString() && req.user.role !== "admin") {
      throw new AppError("Forbidden", 403);
    }

    const cert = await Certificate.create({
      userId: ownerId,
      image: `/uploads/${req.file.filename}`,
      title: data.title,
      description: data.description
    });

    await User.findByIdAndUpdate(ownerId, { $addToSet: { certificates: cert._id } });

    res.status(201).json({ certificate: cert });
  } catch (e) {
    next(e);
  }
});

router.get("/:userId", requireAuth, async (req, res, next) => {
  try {
    const { userId } = userIdParamSchema.parse(req.params);
    const certificates = await Certificate.find({ userId }).sort({ createdAt: -1 });
    res.json({ certificates });
  } catch (e) {
    next(e);
  }
});

router.delete("/:id", requireAuth, async (req, res, next) => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const cert = await Certificate.findById(id);
    if (!cert) throw new AppError("Certificate not found", 404);
    if (cert.userId.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      throw new AppError("Forbidden", 403);
    }
    await Certificate.findByIdAndDelete(id);
    await User.findByIdAndUpdate(cert.userId, { $pull: { certificates: cert._id } });
    res.json({ message: "Certificate deleted" });
  } catch (e) {
    next(e);
  }
});

export default router;

