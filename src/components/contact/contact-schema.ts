import { z } from "zod/mini";

// zod/mini: same validation, ~85% less JavaScript than the full zod build.
export const contactSchema = z.object({
  name: z.string().check(z.trim(), z.minLength(2, "Please enter your full name.")),
  phone: z
    .string()
    .check(
      z.trim(),
      z.regex(/^\+?[\d\s()-]{8,18}$/, "Please enter a valid phone number, e.g. +91 98765 43210."),
    ),
  email: z.email("Please enter a valid email address."),
  interest: z.string().check(z.minLength(1, "Please choose what you're interested in.")),
  location: z.string().check(z.minLength(1, "Please choose a preferred location.")),
  message: z
    .string()
    .check(z.trim(), z.maxLength(1500, "Please keep your message under 1,500 characters.")),
  // Honeypot: real people never see or fill this field.
  botcheck: z.string().check(z.maxLength(0)),
});

export type FormValues = z.infer<typeof contactSchema>;
