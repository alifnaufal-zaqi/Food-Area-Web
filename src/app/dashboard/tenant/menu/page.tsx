import { Metadata } from "next";
import { MenuManagement } from "./_components/menu";

export const metadata: Metadata = {
  title: "Foodarea | Menu Manajemen",
};

export default function MenuManagementPage() {
  return <MenuManagement />;
}
