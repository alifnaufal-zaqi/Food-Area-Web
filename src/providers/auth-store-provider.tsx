"use client";

import { useAuthStore } from "@/stores/auth-store";
import { Profile } from "@/types/auth";
import { ReactNode, useEffect } from "react";

export function AuthStoreProvider({ children, profile }: { children: ReactNode; profile: Profile }) {
  const setProfile = useAuthStore((state) => state.setProfile);

  useEffect(() => {
    setProfile(profile);
  }, [profile]);

  return <>{children}</>;
}
