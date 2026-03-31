import { Router } from "express";
import { z } from "zod";

import { User } from "../models/User.js";
import { Post } from "../models/Post.js";
import { Certificate } from "../models/Certificate.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import { uploadImage } from "../middleware/upload.js";
import { AppError } from "../utils/errors.js";
import { updateUserSchema } from "../validators/user.validators.js";

const router = Router();

const idParamSchema = z.object({ id: z.string().min(1) });

router.get("/directory/list", requireAuth, async (req, res, next) => {
  try {
    const users = await User.find({ _id: { $ne: req.user._id } })
      .select("name role profileImage contactNumber country state city skills")
      .sort({ createdAt: -1 })
      .lean();

    const usersWithStats = await Promise.all(
      users.map(async (u) => {
        const [postsCount, certCount] = await Promise.all([
          Post.countDocuments({ userId: u._id }),
          Certificate.countDocuments({ userId: u._id }),
        ]);
        return {
          ...u,
          postsCount,
          certCount,
        };
      }),
    );

    res.json({ users: usersWithStats });
  } catch (e) {
    next(e);
  }
});

// Get user details + posts + certificates (Account Details requirement)
router.get("/:id", requireAuth, async (req, res, next) => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const user = await User.findById(id).select("-passwordHash").populate("certificates");
    if (!user) throw new AppError("User not found", 404);

    const posts = await Post.find({ userId: id }).sort({ createdAt: -1 });
    const certificates = await Certificate.find({ userId: id }).sort({ createdAt: -1 });

    res.json({ user, posts, certificates });
  } catch (e) {
    next(e);
  }
});

router.put("/:id", requireAuth, uploadImage.single("profileImage"), async (req, res, next) => {
  try {
    const { id } = idParamSchema.parse(req.params);
    if (req.user._id.toString() !== id && req.user.role !== "admin") {
      throw new AppError("Forbidden", 403);
    }

    const body = { ...req.body };
    if (typeof body.skills === "string") {
      try {
        body.skills = JSON.parse(body.skills);
      } catch {
        body.skills = [];
      }
    }
    const data = updateUserSchema.parse(body);
    const update = {};

    if (data.firstName || data.middleName || data.lastName) {
      update.name = {};
      if (data.firstName) update.name.first = data.firstName;
      if (data.middleName !== undefined) update.name.middle = data.middleName;
      if (data.lastName) update.name.last = data.lastName;
    }
    if (data.contactNumber) update.contactNumber = data.contactNumber;
    if (data.gender) update.gender = data.gender;
    if (data.dob) update.dob = data.dob;
    if (data.role) update.role = data.role;
    if (data.country) update.country = data.country;
    if (data.state) update.state = data.state;
    if (data.city) update.city = data.city;
    if (data.startDate) update.startDate = data.startDate;
    if (data.endDate) update.endDate = data.endDate;
    if (data.skills) update.skills = data.skills;

    if (req.file) {
      update.profileImage = `/uploads/${req.file.filename}`;
    }

    const user = await User.findByIdAndUpdate(id, update, { new: true }).select("-passwordHash");
    if (!user) throw new AppError("User not found", 404);

    res.json({ user });
  } catch (e) {
    next(e);
  }
});

router.get("/", requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const users = await User.find().select("-passwordHash").sort({ createdAt: -1 });
    res.json({ users });
  } catch (e) {
    next(e);
  }
});

router.delete("/:id", requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const user = await User.findByIdAndDelete(id);
    if (!user) throw new AppError("User not found", 404);
    res.json({ message: "User deleted" });
  } catch (e) {
    next(e);
  }
});

export default router;

