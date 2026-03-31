import { z } from "zod";

export const createCertificateSchema = z.object({
  userId: z.string().min(1).optional(),
  title: z.string().min(1),
  description: z.string().optional()
});

