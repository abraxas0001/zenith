import { z } from "zod";

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(80),
  phone: z
    .string()
    .trim()
    .min(8, "Phone is required")
    .max(20)
    .regex(/^[+0-9\s()-]+$/, "Phone format is invalid"),
  interest: z.enum(["buchenalli", "hallikhed", "both"]),
  preferredVisitDay: z.string().trim().min(2).max(60),
  website: z.string().optional(),
});

export type LeadPayload = z.infer<typeof leadSchema>;
