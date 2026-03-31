import { z } from "zod";

export const createCallSchema = z.object({
  receiverId: z.string().min(1),
  type: z.enum(["voice", "video"]),
});

export const respondCallSchema = z.object({
  status: z.enum(["answered", "rejected", "not_answered", "ended"]),
});
