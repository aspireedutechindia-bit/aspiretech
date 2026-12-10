import { z } from "zod/mini";

export const applySchema = z.object({
  name: z.string().check(z.trim(), z.minLength(2, "Please enter the student's full name.")),
  phone: z
    .string()
    .check(
      z.trim(),
      z.regex(/^\+?[\d\s()-]{8,18}$/, "Please enter a valid phone number, e.g. +91 98765 43210."),
    ),
  email: z.email("Please enter a valid email address."),
  city: z.string().check(z.trim(), z.minLength(2, "Please tell us which city you live in.")),
  stream: z.string().check(z.minLength(1, "Please choose a course.")),
  college: z.string(),
  quota: z.string().check(z.minLength(1, "Please choose a seat type.")),
  exam: z.string().check(z.trim(), z.maxLength(200, "Please keep this under 200 characters.")),
  message: z
    .string()
    .check(z.trim(), z.maxLength(1500, "Please keep your message under 1,500 characters.")),
  botcheck: z.string().check(z.maxLength(0)),
});

export type ApplyValues = z.infer<typeof applySchema>;
