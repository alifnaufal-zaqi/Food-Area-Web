import { LucideIcon } from "lucide-react";

export type SidebarMenuList = {
  title: string;
  icon: LucideIcon;
  url: string;
};

export type SidebarMenu = {
  ADMIN: SidebarMenuList[];
  TENANT: SidebarMenuList[];
  USER: SidebarMenuList[];
};
