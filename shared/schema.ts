import { z } from "zod";
import { parsePhoneNumber, isValidPhoneNumber } from "libphonenumber-js";

export const phoneNumberSchema = z.string()
  .min(1, "Phone number is required")
  .refine((phone) => {
    try {
      return isValidPhoneNumber(phone);
    } catch {
      return false;
    }
  }, {
    message: "Please enter a valid phone number with country code (e.g., +1234567890)"
  });

export const strongPasswordSchema = z.string()
  .min(8, "Password must be at least 8 characters long")
  .refine((password) => /[A-Z]/.test(password), {
    message: "Password must contain at least one uppercase letter"
  })
  .refine((password) => /[a-z]/.test(password), {
    message: "Password must contain at least one lowercase letter"
  })
  .refine((password) => /[0-9]/.test(password), {
    message: "Password must contain at least one number"
  })
  .refine((password) => /[!@#$%^&*(),.?":{}|<>]/.test(password), {
    message: "Password must contain at least one special character (!@#$%^&*(),.?\":{}|<>)"
  });

export const documentCategoryEnum = z.enum([
  "ITR",
  "GST",
  "TAX_DOCUMENTS",
  "PAN_CARD",
  "AADHAAR_CARD",
  "FINANCIAL_STATEMENTS",
  "INVOICES",
  "BANK_STATEMENTS",
  "OTHER"
]);

export type DocumentCategory = z.infer<typeof documentCategoryEnum>;

export const clientSchema = z.object({
  _id: z.string(),
  phoneNumber: z.string(),
  password: z.string().optional(),
  name: z.string(),
  email: z.string().email().optional(),
  panNumber: z.string().optional(),
  gstNumber: z.string().optional(),
  aadhaarNumber: z.string().optional(),
  address: z.object({
    street: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    pincode: z.string().optional(),
  }).optional(),
  businessName: z.string().optional(),
  businessType: z.string().optional(),
  registrationDate: z.string(),
  status: z.enum(["active", "inactive"]).default("active"),
  otp: z.string().optional(),
  otpExpiry: z.date().optional(),
});

export const insertClientSchema = clientSchema.omit({ 
  _id: true, 
  otp: true, 
  otpExpiry: true,
  registrationDate: true,
});

export type Client = z.infer<typeof clientSchema>;
export type InsertClient = z.infer<typeof insertClientSchema>;

export const adminSchema = z.object({
  _id: z.string(),
  phoneNumber: z.string(),
  password: z.string(),
  name: z.string(),
  email: z.string().email().optional(),
  role: z.enum(["admin", "superadmin"]).default("admin"),
});

export const insertAdminSchema = adminSchema.omit({ _id: true });

export type Admin = z.infer<typeof adminSchema>;
export type InsertAdmin = z.infer<typeof insertAdminSchema>;

export const documentSchema = z.object({
  _id: z.string(),
  fileName: z.string(),
  clientId: z.string(),
  clientPhoneNumber: phoneNumberSchema,
  clientName: z.string(),
  category: documentCategoryEnum,
  financialYear: z.string(),
  uploadDate: z.string(),
  fileSize: z.number(),
  filePath: z.string(),
  contentType: z.string().default("application/pdf"),
  uploadedBy: z.string(),
  uploadedByName: z.string(),
  description: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

export const insertDocumentSchema = documentSchema.omit({ 
  _id: true, 
  uploadDate: true 
});

export const uploadDocumentSchema = z.object({
  clientPhoneNumber: phoneNumberSchema,
  category: documentCategoryEnum,
  financialYear: z.string(),
  description: z.string().optional(),
});

export type Document = z.infer<typeof documentSchema>;
export type InsertDocument = z.infer<typeof insertDocumentSchema>;

export const loginSchema = z.object({
  phoneNumber: z.string().min(1, "Phone number is required"),
  password: z.string().min(1, "Password is required"),
});

export const registerSchema = z.object({
  phoneNumber: phoneNumberSchema,
  password: strongPasswordSchema,
  name: z.string().min(1, "Name is required"),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;

export const updateAdminProfileSchema = z.object({
  name: z.string().min(1, "Name is required").optional(),
  email: z.string().email().optional(),
  phoneNumber: phoneNumberSchema.optional(),
  password: strongPasswordSchema.optional(),
}).refine((data) => data.name || data.email || data.phoneNumber || data.password, {
  message: "At least one field must be provided",
});

export type UpdateAdminProfile = z.infer<typeof updateAdminProfileSchema>;

export const sendOtpSchema = z.object({
  phoneNumber: z.string().min(1, "Phone number is required"),
});

export const verifyOtpSchema = z.object({
  phoneNumber: z.string().min(1, "Phone number is required"),
  otp: z.string().length(6, "OTP must be 6 digits"),
});

export const adminRegisterClientSchema = z.object({
  phoneNumber: phoneNumberSchema,
  name: z.string().min(1, "Name is required"),
  email: z.string().email().optional(),
  panNumber: z.string().optional(),
  gstNumber: z.string().optional(),
  aadhaarNumber: z.string().optional(),
  address: z.object({
    street: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    pincode: z.string().optional(),
  }).optional(),
  businessName: z.string().optional(),
  businessType: z.string().optional(),
});

export const updateClientSchema = z.object({
  name: z.string().min(1, "Name is required").optional(),
  email: z.string().email().optional(),
  panNumber: z.string().optional(),
  gstNumber: z.string().optional(),
  aadhaarNumber: z.string().optional(),
  address: z.object({
    street: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    pincode: z.string().optional(),
  }).optional(),
  businessName: z.string().optional(),
  businessType: z.string().optional(),
  status: z.enum(["active", "inactive"]).optional(),
}).refine((data) => Object.values(data).some(val => val !== undefined), {
  message: "At least one field must be provided",
});

export const documentSearchSchema = z.object({
  clientId: z.string().optional(),
  category: documentCategoryEnum.optional(),
  financialYear: z.string().optional(),
  searchTerm: z.string().optional(),
});

export const resetUserPasswordSchema = z.object({
  phoneNumber: phoneNumberSchema,
  newPassword: strongPasswordSchema,
});

export type SendOtpInput = z.infer<typeof sendOtpSchema>;
export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;
export type AdminRegisterClient = z.infer<typeof adminRegisterClientSchema>;
export type UpdateClient = z.infer<typeof updateClientSchema>;
export type DocumentSearch = z.infer<typeof documentSearchSchema>;
export type ResetUserPassword = z.infer<typeof resetUserPasswordSchema>;

export const userSchema = z.object({
  _id: z.string(),
  phoneNumber: z.string(),
  password: z.string().optional(),
  role: z.enum(['admin', 'client']),
  name: z.string(),
  email: z.string().email().optional(),
  otp: z.string().optional(),
  otpExpiry: z.date().optional(),
});

export const insertUserSchema = userSchema.omit({ 
  _id: true, 
  otp: true, 
  otpExpiry: true 
});

export type User = z.infer<typeof userSchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;

export const FINANCIAL_YEARS = [
  "2024-25",
  "2023-24",
  "2022-23",
  "2021-22",
  "2020-21",
  "2019-20",
  "2018-19",
  "2017-18",
];

export const DOCUMENT_CATEGORIES = [
  { value: "ITR", label: "Income Tax Return (ITR)" },
  { value: "GST", label: "GST Returns" },
  { value: "TAX_DOCUMENTS", label: "Tax Documents" },
  { value: "PAN_CARD", label: "PAN Card" },
  { value: "AADHAAR_CARD", label: "Aadhaar Card" },
  { value: "FINANCIAL_STATEMENTS", label: "Financial Statements" },
  { value: "INVOICES", label: "Invoices" },
  { value: "BANK_STATEMENTS", label: "Bank Statements" },
  { value: "OTHER", label: "Other Documents" },
] as const;
