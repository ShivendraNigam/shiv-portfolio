import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please add your name").max(80),
  email: z.string().trim().email("That email doesn’t look right").max(160),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  project_type: z.string().trim().max(40).optional().or(z.literal("")),
  budget: z.string().trim().max(40).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Tell me a little more (10+ characters)").max(4000),
  // Honeypot — real users never fill this
  website: z.string().max(0).optional().or(z.literal("")),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export const statusSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["new", "replied", "archived"]),
});
