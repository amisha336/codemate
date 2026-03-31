import { Router } from "express";
import { z } from "zod";

import { requireAuth } from "../middleware/auth.js";
import { Message } from "../models/Message.js";
import { sendMessageSchema } from "../validators/message.validators.js";

const router = Router();
const userIdParamSchema = z.object({ userId: z.string().min(1) });

router.post("/", requireAuth, async (req, res, next) => {
  try {
    const data = sendMessageSchema.parse(req.body);
    const msg = await Message.create({
      senderId: req.user._id,
      receiverId: data.receiverId,
      message: data.message
    });
    res.status(201).json({ message: msg });
  } catch (e) {
    next(e);
  }
});

// Fetch chat between logged-in user and :userId
router.get("/:userId", requireAuth, async (req, res, next) => {
  try {
    const { userId } = userIdParamSchema.parse(req.params);
    const me = req.user._id.toString();

    const messages = await Message.find({
      $or: [
        { senderId: me, receiverId: userId },
        { senderId: userId, receiverId: me }
      ]
    }).sort({ createdAt: 1 });

    res.json({ messages });
  } catch (e) {
    next(e);
  }
});

export default router;

