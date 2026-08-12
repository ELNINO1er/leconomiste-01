import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  Newspaper,
  FolderTree,
  Tag,
  MessagesSquare,
  Mail,
  Users,
  Megaphone,
  Search,
  Globe,
  Languages,
  BarChart3,
} from "lucide-react";

export interface AdminNavItem {
  key: string; // admin.nav.*
  href: string;
  icon: LucideIcon;
}

export interface AdminNavGroup {
  titleKey?: string; // admin.groups.*
  items: AdminNavItem[];
}

export const ADMIN_NAV: AdminNavGroup[] = [
  {
    items: [{ key: "dashboard", href: "/admin", icon: LayoutDashboard }],
  },
  {
    titleKey: "content",
    items: [
      { key: "articles", href: "/admin/articles", icon: Newspaper },
      { key: "categories", href: "/admin/categories", icon: FolderTree },
      { key: "tags", href: "/admin/tags", icon: Tag },
    ],
  },
  {
    titleKey: "audience",
    items: [
      { key: "comments", href: "/admin/comments", icon: MessagesSquare },
      { key: "newsletter", href: "/admin/newsletter", icon: Mail },
      { key: "journalists", href: "/admin/journalists", icon: Users },
      { key: "stats", href: "/admin/stats", icon: BarChart3 },
    ],
  },
  {
    titleKey: "monetization",
    items: [
      { key: "ads", href: "/admin/ads", icon: Megaphone },
      { key: "seo", href: "/admin/seo", icon: Search },
    ],
  },
  {
    titleKey: "settings",
    items: [
      { key: "countries", href: "/admin/countries", icon: Globe },
      { key: "languages", href: "/admin/languages", icon: Languages },
      { key: "users", href: "/admin/users", icon: Users },
    ],
  },
];
