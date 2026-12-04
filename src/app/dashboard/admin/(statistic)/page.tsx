import { Metadata } from "next";
import { DashboardAdmin } from "./_components/dashboard-admin";

export const metadata: Metadata = {
  title: "Foodarea | Dashboard",
};

export default async function DashboardAdminPage() {
  return <DashboardAdmin />;
}
