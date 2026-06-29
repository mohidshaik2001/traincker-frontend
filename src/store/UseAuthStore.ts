import { create } from "zustand";
import type { IUser, IUserAssessment } from "@/types/index.types";
import { devtools } from "zustand/middleware";

interface AuthState {
  user: Omit<IUser, "password"> | null;
  authStatus: boolean;
  isLoading: boolean;

  userAssessment: IUserAssessment | null;

  setUser: (user: Omit<IUser, "password"> | null) => void;

  setIsLoading: (isLoading: boolean) => void;
  logout: () => void;

  setUserAssessment: (userAssessment: IUserAssessment | null) => void;
}

export const useAuthStore = create<AuthState>()(
  devtools(
    (set) => ({
      user: null,
      authStatus: false,
      isLoading: false,

      userAssessment: null,
      setUser: (user) => {
        set({ user, authStatus: true });
      },
      setIsLoading: (isLoading) => {
        set({ isLoading });
      },
      logout: () => set({ user: null, authStatus: false }),

      setUserAssessment: (userAssessment) => {
        set({ userAssessment });
      },
    }),
    { name: "AuthStore" },
  ),
);
