import { Profile } from "@/types/auth";
import { create } from "zustand";

type AuthStore = {
  profile: Profile | null;
  setProfile: (profile: Profile) => void;
};

export const useAuthStore = create<AuthStore>((set) => ({
  profile: null,
  setProfile: (profile) => set({ profile }),
}));
