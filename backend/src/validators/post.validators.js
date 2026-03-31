import { z } from "zod";

export const createPostSchema = z.object({
  content: z.string().min(1)
});

export const updatePostSchema = z.object({
  content: z.string().min(1).optional()
});

export const addCommentSchema = z.object({
  message: z.string().min(1)
});

