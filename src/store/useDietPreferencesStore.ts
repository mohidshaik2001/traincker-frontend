import { create } from "zustand";
import type { IDietPreference } from "@/types/index.types";
import { devtools } from "zustand/middleware";

interface DietPreferencesState {
  dietPreferences: {
    acceptedFoods: { foodId: string }[];
    allergies: string[];
  };

  addAcceptedFood: (foodId: string) => void;
  addRejectedFood: (foodId: string) => void;
  removePreference: (foodId: string) => void;
  setDietPreferences: (dietPreferences: IDietPreference) => void;
}

const useDietPreferencesStore = create<DietPreferencesState>()(
  devtools(
    (set) => ({
      dietPreferences: {
        acceptedFoods: [],
        allergies: [],
      },
      addAcceptedFood: (id) =>
        set((state) => {
          if (!state.dietPreferences) return state;

          return {
            dietPreferences: {
              ...state.dietPreferences,
              acceptedFoods: [
                ...state.dietPreferences.acceptedFoods,
                { foodId: id },
              ],
            },
          };
        }),
      addRejectedFood: (id) =>
        set((state) => {
          if (!state.dietPreferences) return state;

          return {
            dietPreferences: {
              ...state.dietPreferences,
              allergies: [...state.dietPreferences.allergies, id],
            },
          };
        }),
      removePreference: (id) =>
        set((state) => {
          if (!state.dietPreferences) return state;

          return {
            dietPreferences: {
              ...state.dietPreferences,
              acceptedFoods: state.dietPreferences.acceptedFoods.filter(
                (food) => food.foodId !== id,
              ),
              allergies: state.dietPreferences.allergies.filter(
                (food) => food !== id,
              ),
            },
          };
        }),
      setDietPreferences: (dietPreferences) => set({ dietPreferences }),
    }),
    {
      name: "DietPreferencesStore",
    },
  ),
);

export default useDietPreferencesStore;
