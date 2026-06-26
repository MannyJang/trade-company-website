export type LanguageCode = "zh" | "en" | "ko";

export type NavItem = {
  label: string;
  href: string;
};

export type ProductCategoryName = "工业设备" | "消费品" | "电子产品" | "建材与五金";

export type Product = {
  name: string;
  category: ProductCategoryName;
  description: string;
  specs: string[];
  accent: string;
};

export type InquiryStatus = "new" | "contacted" | "quoted" | "won" | "lost";

export type InquirySource = "website";

export type ContactFormPayload = {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  country?: string;
  product?: ProductCategoryName | "";
  quantity?: string;
  message: string;
};

export type Inquiry = {
  id: string;
  name: string;
  company: string | null;
  email: string;
  phone: string | null;
  country: string | null;
  product: string | null;
  quantity: string | null;
  message: string;
  status: InquiryStatus;
  source: InquirySource;
  created_at: string;
  updated_at: string;
};

export type InquiryInsert = Omit<Inquiry, "id" | "created_at" | "updated_at">;

export type InquiryRecord = Inquiry;
