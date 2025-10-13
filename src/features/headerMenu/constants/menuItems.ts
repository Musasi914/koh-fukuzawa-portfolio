import {
  GITHUB_ICON,
  LINKEDIN_ICON,
  FORM_ICON,
  BLOG_ICON,
  X_ICON,
} from "./icons";

export type MenuItem = {
  label: string;
  href: string;
  subTitle: string;
};

export type MenuSubItem = {
  label: string;
  href: string;
  icon: React.ReactNode;
};

export const MENU_ITEMS: readonly MenuItem[] = [
  {
    label: "top",
    href: "#hero",
    subTitle: "トップ",
  },
  {
    label: "about",
    href: "#about",
    subTitle: "私について",
  },
  {
    label: "skills",
    href: "#skills",
    subTitle: "スキル等紹介",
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
    label: "X",
    href: "https://x.com/WebDesignDialy",
    icon: X_ICON,
  },
  {
    label: "Blog",
    href: "https://www.koh-fukuzawa.jp/",
    icon: BLOG_ICON,
  },
  {
    label: "Form",
    href: "https://docs.google.com/forms/d/e/1FAIpQLScvpQvbJOlfqOEnqct9hfWihKLSBXg0F1ut4JDwJs-VK7XhVw/viewform?usp=header",
    icon: FORM_ICON,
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
