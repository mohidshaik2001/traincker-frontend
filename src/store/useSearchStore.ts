import { create } from "zustand";
import type { IFood, IExercise, ISupplement } from "@/types/index.types";
import { devtools } from "zustand/middleware";

interface SearchStore {
  foods: IFood[] | null;
  exercises: IExercise[] | null;
  supplements: ISupplement[] | null;

  setFoods: (foods: IFood[] | null) => void;
  setExercises: (exercises: IExercise[] | null) => void;
  setSupplements: (supplements: ISupplement[] | null) => void;
}

export const useSearchStore = create<SearchStore>()(
  devtools((set) => ({
    foods: null,
    exercises: null,
    supplements: null,

    setFoods: (foods: IFood[] | null) => set({ foods }),
    setExercises: (exercises: IExercise[] | null) => set({ exercises }),
    setSupplements: (supplements: ISupplement[] | null) => set({ supplements }),
  })),
);
