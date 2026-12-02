import { AuthStoreProvider } from "@/providers/auth-store-provider";
import { cookies } from "next/headers";
import { ReactNode } from "react";

export async function AuthStoreProviderWrapper({ children }: { children: ReactNode }) {
  const cookieStore = await cookies();
  const profile = JSON.parse(cookieStore.get("profile")?.value ?? "{}");

  return <AuthStoreProvider profile={profile}>{children}</AuthStoreProvider>;
}
