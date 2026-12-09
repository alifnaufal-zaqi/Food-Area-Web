import { Metadata } from "next";
import { StatisticTenant } from "./_components/statistic";

export const metadata: Metadata = {
  title: "Foodarea | Statistik Tenant",
};

export default function StatisticTenantPage() {
  return <StatisticTenant />;
}
