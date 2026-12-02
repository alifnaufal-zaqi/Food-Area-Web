import { Metadata } from "next";
import { DashboardCustomer } from "./_components/dashboard-customer";

export const metadata: Metadata = {
  title: "Foodarea | Dashboard Customer",
};

export default function DashboardCustomerPage() {
  return <DashboardCustomer />;
}
