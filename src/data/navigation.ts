import type { NavItem } from "@/types";

export const navItems: NavItem[] = [
  { label: "首页", href: "/" },
  { label: "产品", href: "/products" },
  { label: "关于我们", href: "/about" },
  { label: "联系我们", href: "/contact" },
];

export const languages = ["中文", "English", "한국어"] as const;
