import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(20, "Please enter a valid phone number."),
  interest: z.enum([
    "Baby & Me",
    "Private Classes",
    "Semi-Private Classes",
    "Group Classes",
    "Not sure yet",
  ]),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more (at least 10 characters).")
    .max(1000, "Message is too long."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
