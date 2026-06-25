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

export type ContactFormPayload = {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  country?: string;
  product?: ProductCategoryName | "";
  message?: string;
};

export type InquiryStatus = "new" | "contacted" | "quoted" | "closed";

export type InquiryRecord = ContactFormPayload & {
  id: string;
  status: InquiryStatus;
  createdAt: string;
};
