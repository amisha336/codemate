import { Router } from "express";
import { z } from "zod";

import { requireAuth } from "../middleware/auth.js";
import { Call } from "../models/Call.js";
import { AppError } from "../utils/errors.js";
import { createCallSchema, respondCallSchema } from "../validators/call.validators.js";

const router = Router();
const idParamSchema = z.object({ id: z.string().min(1) });

router.post("/", requireAuth, async (req, res, next) => {
  try {
    const data = createCallSchema.parse(req.body);
    const call = await Call.create({
      callerId: req.user._id,
      receiverId: data.receiverId,
      type: data.type,
      status: "ringing",
    });
    res.status(201).json({ call });
  } catch (e) {
    next(e);
  }
});

router.patch("/:id/status", requireAuth, async (req, res, next) => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const data = respondCallSchema.parse(req.body);
    const call = await Call.findById(id);
    if (!call) throw new AppError("Call not found", 404);

    const me = req.user._id.toString();
    const isCaller = call.callerId.toString() === me;
    const isReceiver = call.receiverId.toString() === me;
    if (!isCaller && !isReceiver) throw new AppError("Forbidden", 403);

    call.status = data.status;
    if (data.status === "answered") call.startedAt = new Date();
    if (data.status === "ended" || data.status === "rejected" || data.status === "not_answered") {
      call.endedAt = new Date();
    }
    await call.save();
    res.json({ call });
  } catch (e) {
    next(e);
  }
});

export default router;
