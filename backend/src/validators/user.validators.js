import { z } from "zod";

export const updateUserSchema = z.object({
  firstName: z.string().min(1).optional(),
  middleName: z.string().optional(),
  lastName: z.string().min(1).optional(),
  contactNumber: z.string().min(5).optional(),
  gender: z.enum(["male", "female", "other"]).optional(),
  dob: z.coerce.date().optional(),
  role: z.string().min(1).optional(),
  country: z.string().min(1).optional(),
  state: z.string().min(1).optional(),
  city: z.string().min(1).optional(),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
  skills: z.array(z.string().min(1)).optional()
});

