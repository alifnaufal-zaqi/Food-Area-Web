import { Metadata } from "next";
import { Register } from "./_components/register";

export const metadata: Metadata = {
  title: "Foodarea | Register",
};

export default function RegisterPage() {
  return <Register />;
}
