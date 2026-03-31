import { z } from "zod";

export const sendMessageSchema = z.object({
  receiverId: z.string().min(1),
  message: z.string().min(1)
});

