import { z } from "zod";

export const contactInfoSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .regex(/^[\d\s\-\(\)\+]+$/, "Please enter a valid phone number"),
  companyName: z.string().optional(),
});

export const projectDetailsSchema = z.object({
  propertyAddress: z.string().min(5, "Please enter a valid address"),
  propertyType: z.string().min(1, "Please select a property type"),
  projectType: z.string().min(1, "Please select a project type"),
  projectDescription: z
    .string()
    .min(20, "Please provide more details about your project"),
});

export const loanRequestSchema = z.object({
  loanAmount: z.string().min(1, "Please enter the requested loan amount"),
  projectTimeline: z.string().min(1, "Please select a project timeline"),
  exitStrategy: z.string().min(1, "Please select an exit strategy"),
});

export const experienceSchema = z.object({
  projectsCompleted: z.string().min(1, "Please select an option"),
  background: z.string().optional(),
});

export const loanApplicationSchema = contactInfoSchema
  .merge(projectDetailsSchema)
  .merge(loanRequestSchema)
  .merge(experienceSchema);

export type ContactInfoData = z.infer<typeof contactInfoSchema>;
export type ProjectDetailsData = z.infer<typeof projectDetailsSchema>;
export type LoanRequestData = z.infer<typeof loanRequestSchema>;
export type ExperienceData = z.infer<typeof experienceSchema>;
export type LoanApplicationData = z.infer<typeof loanApplicationSchema>;

// Options for select fields
export const propertyTypes = [
  { value: "single-family", label: "Single Family Residential" },
  { value: "multi-family", label: "Multi-Family Residential" },
  { value: "mixed-use", label: "Mixed Use" },
  { value: "commercial", label: "Commercial" },
  { value: "industrial", label: "Industrial" },
  { value: "land", label: "Land/Lot" },
];

export const projectTypes = [
  { value: "ground-up", label: "Ground-Up Construction" },
  { value: "bridge", label: "Bridge Loan" },
  { value: "renovation", label: "Renovation/Rehab" },
  { value: "acquisition", label: "Acquisition" },
];

export const projectTimelines = [
  { value: "6-months", label: "Less than 6 months" },
  { value: "6-12-months", label: "6 - 12 months" },
  { value: "12-18-months", label: "12 - 18 months" },
  { value: "18-24-months", label: "18 - 24 months" },
  { value: "24-plus-months", label: "More than 24 months" },
];

export const exitStrategies = [
  { value: "sale", label: "Sale of Property" },
  { value: "refinance", label: "Refinance to Permanent Financing" },
  { value: "rental", label: "Convert to Rental Property" },
  { value: "other", label: "Other" },
];

export const experienceLevels = [
  { value: "0", label: "This is my first project" },
  { value: "1-3", label: "1 - 3 projects" },
  { value: "4-10", label: "4 - 10 projects" },
  { value: "10-plus", label: "More than 10 projects" },
];
