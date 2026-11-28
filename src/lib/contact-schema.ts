import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z
    .string()
    .trim()
    .max(254)
    .email("Please enter a valid email address."),
  subject: z.string().trim().min(3, "Please enter a subject.").max(160),
  message: z.string().trim().min(10, "Please add a little more detail.").max(5000),
});
