import { GITHUB_ICON, LINKEDIN_ICON, FORM_ICON, BLOG_ICON } from "./icons";

export interface MenuItem {
  label: string;
  href: string;
  subTitle: string;
}

export interface MenuSubItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

export const MENU_ITEMS: readonly MenuItem[] = [
  {
    label: "top",
    href: "#hero",
    subTitle: "トップ",
  },
  {
    label: "about",
    href: "#about",
    subTitle: "自己紹介",
  },
  {
    label: "skills",
    href: "#skills",
    subTitle: "スキル",
  },
  {
    label: "demos",
    href: "#demos",
    subTitle: "制作デモ",
  },
  {
    label: "contact",
    href: "#contact",
    subTitle: "お問い合わせ",
  },
] as const;

export const MENU_SUB_ITEMS: readonly MenuSubItem[] = [
  {
    label: "Form",
    href: "https://docs.google.com/forms/d/e/1FAIpQLScvpQvbJOlfqOEnqct9hfWihKLSBXg0F1ut4JDwJs-VK7XhVw/viewform?usp=header",
    icon: FORM_ICON,
  },
  {
    label: "Blog",
    href: "https://blog2-one-phi.vercel.app/",
    icon: BLOG_ICON,
  },
  {
    label: "GitHub",
    href: "https://github.com/Musasi914",
    icon: GITHUB_ICON,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/%E3%82%B3%E3%82%A6-%E7%A6%8F%E6%B2%A2-026817378/",
    icon: LINKEDIN_ICON,
  },
] as const;
