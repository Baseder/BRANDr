import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional().or(z.literal("")),
  projectType: z.enum(["development", "hosting", "promotion", "other"]).optional().or(z.literal("")),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export interface ContactSubmission extends ContactFormData {
  id: string;
  submittedAt: Date;
}
