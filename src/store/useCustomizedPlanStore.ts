import { create } from "zustand";
import type {
  ICustomizedPlan,
  IPopulatedCustomizedPlan,
} from "@/types/index.types";
import { devtools } from "zustand/middleware";

interface ICustomizedPlanStore {
  customizedPlan: ICustomizedPlan | null;

  populatedCustomizedPlan: IPopulatedCustomizedPlan | null;
  setCustomizedPlan: (customizedPlan: any) => void;
  setPopulatedCustomizedPlan: (populatedCustomizedPlan: any) => void;
}

const useCustomizedPlanStore = create<ICustomizedPlanStore>()(
  devtools(
    (set) => ({
      customizedPlan: null,
      populatedCustomizedPlan: null,
      setCustomizedPlan: (customizedPlan: any) => set({ customizedPlan }),
      setPopulatedCustomizedPlan: (populatedCustomizedPlan: any) =>
        set({ populatedCustomizedPlan }),
    }),
    {
      name: "customizedPlan Store",
    },
  ),
);

export default useCustomizedPlanStore;
