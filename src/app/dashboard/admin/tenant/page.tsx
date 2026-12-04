import { Metadata } from "next";
import { TenantManagement } from "./_components/tenant";

export const metadata: Metadata = {
  title: "Foodarea | Manajemen Tenant",
};

export default function TenantManagementPage() {
  return <TenantManagement />;
}
