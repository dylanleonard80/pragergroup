import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  subject: z.string().min(1, "Please select a subject"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export const subjectOptions = [
  { value: "private-equity", label: "Private Equity Inquiry" },
  { value: "lending", label: "Construction Lending Inquiry" },
  { value: "partnership", label: "Partnership Opportunity" },
  { value: "general", label: "General Inquiry" },
];
