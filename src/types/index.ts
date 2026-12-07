export type StockStatus = "in_stock" | "low_stock" | "out_of_stock" | "made_to_order";
export type EnquiryStatus = "new" | "contacted" | "confirmed" | "closed" | "cancelled";

export interface ProductImage {
  url: string;
  publicId: string;
  isPrimary: boolean;
  alt?: string;
}

export interface ProductDTO {
  id: string;
  name: string;
  slug: string;
  productCode: string;
  categoryId: string;
  categoryName?: string;
  categorySlug?: string;
  description: string;
  composition?: string;
  size?: string;
  images: ProductImage[];
  price: number;
  currency: string;
  unit: string;
  stockStatus: StockStatus;
  quantityAvailable?: number;
  isFeatured: boolean;
  isActive: boolean;
  popularity: number;
  occasions: string[];
  seo?: { title?: string; description?: string };
  updatedAt?: string;
}

export interface CategoryDTO {
  id: string;
  name: string;
  slug: string;
  description: string;
  seoContent?: string;
  image?: string;
  sortOrder: number;
  isActive: boolean;
  productCount?: number;
}

export interface SettingsDTO {
  storeName: string;
  whatsappNumber: string; // digits only, with country code
  displayPhone: string;
  email?: string;
  address?: string;
  currency: string;
  locale: string;
  announcement: string;
  deliveryInfo: string;
}

export interface EnquiryItem {
  productId: string;
  productName: string;
  productCode: string;
  image?: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  subtotal: number;
}

export interface EnquiryDTO {
  id: string;
  enquiryNumber: string;
  customer: { name?: string; phone?: string };
  items: EnquiryItem[];
  estimatedTotal: number;
  currency: string;
  eventDate?: string;
  deliveryLocation?: string;
  notes?: string;
  status: EnquiryStatus;
  whatsappInitiatedAt?: string;
  adminNotes?: string;
  createdAt: string;
}
