import { z } from "zod";

export const registerSchema = z.object({
  firstName: z.string().min(1),
  middleName: z.string().optional(),
  lastName: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(8),
  contactNumber: z.string().min(5),
  gender: z.enum(["male", "female", "other"]),
  dob: z.coerce.date(),
  role: z.string().min(1).optional(),
  country: z.string().min(1),
  state: z.string().min(1),
  city: z.string().min(1)
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

export const forgotPasswordSchema = z.object({
  email: z.string().email()
});

export const resetPasswordSchema = z.object({
  token: z.string().min(10),
  newPassword: z.string().min(8)
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8)
});

