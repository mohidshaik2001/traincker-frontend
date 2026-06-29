import { create } from "zustand";

import type { IBiometrics } from "@/types/index.types";
import { devtools } from "zustand/middleware";

interface IBiometricsStore {
  biometrics: IBiometrics | null;

  setBiometrics: (biometrics: IBiometrics) => void;
}

export const useBiometricsStore = create<IBiometricsStore>()(
  devtools(
    (set) => ({
      biometrics: null,
      setBiometrics: (biometrics: IBiometrics | null) => set({ biometrics }),
    }),
    {
      name: "biometrics",
    },
  ),
);
