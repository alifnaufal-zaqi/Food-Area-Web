import { Metadata } from "next";
import { CategoryMenuTenant } from "./_components/category";

export const metadata: Metadata = {
  title: "Foodarea | Manajemen Kategori Menu",
};

export default function CategoryMenuTenantPage() {
  return <CategoryMenuTenant />;
}
