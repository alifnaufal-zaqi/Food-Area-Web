import { SidebarMenu } from "@/types/sidebar";
import { BookUser, CakeSlice, ChartNoAxesCombined, ClipboardClock, LayoutGrid, ShoppingBag, Store, Table } from "lucide-react";

export const SIDEBAR_MENU_LIST = {
  ADMIN: [
    {
      title: "Dashboard Statistik",
      icon: ChartNoAxesCombined,
      url: "/dashboard/admin",
    },
    {
      title: "Manajemen Meja",
      icon: Table,
      url: "/dashboard/admin/table",
    },
    {
      title: "Manajemen Tenant",
      icon: Store,
      url: "/dashboard/admin/tenant",
    },
    {
      title: "Reservasi",
      icon: BookUser,
      url: "/dashboard/admin/reservation",
    },
    {
      title: "Order",
      icon: ShoppingBag,
      url: "/dashboard/admin/order",
    },
  ],
  USER: [
    {
      title: "Order",
      icon: ShoppingBag,
      url: "/dashboard/customer",
    },
    {
      title: "Reservasi",
      icon: BookUser,
      url: "/dashboard/customer/reservation",
    },
    {
      title: "Riwayat Order",
      icon: ClipboardClock,
      url: "/dashboard/customer/reservation",
    },
  ],
  TENANT: [
    {
      title: "Dashboard Statistik",
      icon: ChartNoAxesCombined,
      url: "/dashboard/admin",
    },
    {
      title: "Manajemen Kategori Menu",
      icon: LayoutGrid,
      url: "/dashboard/customer/category-menu",
    },
    {
      title: "Manajemen Menu",
      icon: CakeSlice,
      url: "/dashboard/customer/menu",
    },
    {
      title: "Manajemen Staff",
      icon: CakeSlice,
      url: "/dashboard/customer/staff",
    },
    {
      title: "Order",
      icon: ShoppingBag,
      url: "/dashboard/customer",
    },
  ],
} satisfies SidebarMenu;
