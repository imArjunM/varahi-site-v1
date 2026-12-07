import { z } from "zod";

export const enquirySchema = z.object({
  items: z.array(z.object({ productId: z.string().min(1).max(64), quantity: z.number().int().min(1).max(500) })).min(1).max(50),
  name: z.string().trim().max(80).optional().or(z.literal("")),
  phone: z.string().trim().max(24).regex(/^[+\d\s()-]*$/, "Enter a valid phone number").optional().or(z.literal("")),
  eventDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().or(z.literal("")),
  deliveryLocation: z.string().trim().max(160).optional().or(z.literal("")),
  notes: z.string().trim().max(600).optional().or(z.literal("")),
  website: z.string().max(0).optional(), // honeypot
});

export const stockStatus = z.enum(["in_stock", "low_stock", "out_of_stock", "made_to_order"]);

export const productSchema = z.object({
  name: z.string().trim().min(2).max(120),
  slug: z.string().trim().max(140).optional().or(z.literal("")),
  productCode: z.string().trim().min(2).max(24),
  categoryId: z.string().min(1),
  description: z.string().trim().max(2000).default(""),
  composition: z.string().trim().max(400).default(""),
  size: z.string().trim().max(120).default(""),
  price: z.coerce.number().min(0).max(1_000_000),
  unit: z.string().trim().min(1).max(40),
  stockStatus,
  isFeatured: z.boolean().default(false),
  isActive: z.boolean().default(true),
  occasions: z.array(z.string()).default([]),
  images: z
    .array(z.object({ url: z.string().url(), publicId: z.string().default(""), isPrimary: z.boolean(), alt: z.string().optional() }))
    .max(10)
    .default([]),
  seoTitle: z.string().trim().max(70).optional().or(z.literal("")),
  seoDescription: z.string().trim().max(170).optional().or(z.literal("")),
});
export type ProductInput = z.infer<typeof productSchema>;

export const categorySchema = z.object({
  name: z.string().trim().min(2).max(60),
  slug: z.string().trim().max(80).optional().or(z.literal("")),
  description: z.string().trim().max(300).default(""),
  seoContent: z.string().trim().max(1500).default(""),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
  isActive: z.boolean().default(true),
});

export const settingsSchema = z.object({
  storeName: z.string().trim().min(2).max(60),
  whatsappNumber: z.string().trim().regex(/^\d{8,15}$/, "Digits only, including country code (e.g. 19473025736)"),
  displayPhone: z.string().trim().max(30),
  email: z.string().trim().email().optional().or(z.literal("")),
  address: z.string().trim().max(200).optional().or(z.literal("")),
  currency: z.string().trim().length(3).toUpperCase(),
  locale: z.string().trim().min(2).max(10),
  announcement: z.string().trim().max(140),
  deliveryInfo: z.string().trim().max(300),
});

export const loginSchema = z.object({ email: z.string().trim().email(), password: z.string().min(1).max(200) });
