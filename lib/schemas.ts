import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(100, "Name is too long"),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number")
    .max(20, "Phone number is too long"),
  country: z.string().trim().min(1, "Please select your country"),
  service: z.string().trim().min(1, "Please select a service"),
  message: z
    .string()
    .trim()
    .min(20, "Please share a few more details (at least 20 characters)")
    .max(2000, "Message is too long"),
  // Honeypot field — real users never fill this in. Bots that fill every
  // field will trip it, letting the API reject the submission silently.
  website: z.string().max(0, "Spam detected").optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const countries = [
  "India", "United States", "Canada", "United Kingdom", "United Arab Emirates",
  "Saudi Arabia", "Qatar", "Australia", "Singapore", "Germany", "Other",
];

export const serviceOptions = [
  "ATS Resume Writing", "Executive Resume", "LinkedIn Optimization", "Cover Letter Writing",
  "Resume Review", "Career Consultation", "Job Search Strategy", "Interview Preparation",
  "International Resume", "Not Sure Yet",
];
