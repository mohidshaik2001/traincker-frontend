import foodApi from "@/api/food.api";
import useDietPreferencesStore from "@/store/useDietPreferencesStore";
import { useSearchStore } from "@/store/useSearchStore";
import { useEffect, useState } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";

interface DietPreferencesProps {
  onSaveAndNext: () => void;
}

function DietPreferences(props: DietPreferencesProps) {
  const foods = useSearchStore((state) => state.foods);
  const setFoods = useSearchStore((state) => state.setFoods);

  const {
    dietPreferences,
    addAcceptedFood,
    addRejectedFood,
    removePreference,
  } = useDietPreferencesStore();

  const acceptedFoodIds = dietPreferences?.acceptedFoods.map(
    (food) => food.foodId,
  );
  const rejectedFoodIds = dietPreferences?.allergies;

  const acceptedFoodList = foods?.filter((food) =>
    acceptedFoodIds.includes(food._id),
  );
  const rejectedFoodList = foods?.filter((food) =>
    rejectedFoodIds.includes(food._id),
  );
  const unselectedFoods = foods?.filter(
    (food) =>
      !dietPreferences?.acceptedFoods.some(
        (acceptedFood) => acceptedFood.foodId === food._id,
      ) && !dietPreferences?.allergies.some((allergy) => allergy === food._id),
  );
  useEffect(() => {
    try {
      getGlobalFoods();
    } catch (error) {}
  }, []);

  const getGlobalFoods = async () => {
    try {
      const response = await foodApi.getAllFoods();
      if (response.success) {
        setFoods(response.data);
      }
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      }
    }
  };

  const handleClick = () => {
    props.onSaveAndNext();
  };

  return (
    <div className="w-full h-155 flex flex-col gap-4">
      <div className="layout-container">
        {/* 3/4 left window */}
        <div className="w-full h-160 left-container">
          <h3 className="text-lg font-bold mb-4 border-b pb-2 sticky  top-0">
            Global Database || per 100g
          </h3>
          <div className="left-container-div">
            {unselectedFoods?.map((food) => (
              <Card className="card" key={food._id}>
                <CardHeader className="p-4 pb-2">
                  <CardTitle className="text-base truncate">
                    {food.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0 ">
                  <p className="text-xs text-slate-500 ">
                    {food.calories} Kcal | {food.protein}g Protien
                  </p>
                  <p className="text-xs text-slate-500 mb-3">
                    {food.carbs}g Carbs | {food.fats}g Fats
                  </p>

                  <div>
                    <Button
                      className="accept-btn"
                      onClick={() => addAcceptedFood(food._id)}
                    >
                      Accept
                    </Button>
                    <Button
                      className="reject-btn"
                      onClick={() => addRejectedFood(food._id)}
                    >
                      Reject
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* 1/4 right window */}
        <div className="w-full h-160 right-container">
          {/* top accepted window */}
          <div className="right-tb-container">
            <h3 className=" w-fit font-semibold text-green-700 mb-3 sticky top-0 bg-white/80 backdrop-blur px-4 py-1 rounded-2xl text-center">
              Accepted
            </h3>
            <ul className="space-y-2 ">
              {acceptedFoodList?.map((food) => (
                <li key={food._id} className="accepted-list">
                  <span className="truncate pr-2">{food.name} </span>
                  <button
                    className="accepted-list-btn"
                    onClick={() => removePreference(food._id)}
                  >
                    &times;
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* bottom rejected window */}
          <div className="right-tb-container">
            <h3 className="w-fit font-semibold text-red-700 mb-3 sticky top-0 bg-white/80 backdrop-blur px-4 py-1 rounded-2xl text-center">
              Rejected
            </h3>
            <ul className="space-y-2 ">
              {rejectedFoodList?.map((food) => (
                <li key={food._id} className="rejected-list">
                  <span className="truncate pr-2">{food.name} </span>
                  <button
                    className="rejected-list-btn"
                    onClick={() => removePreference(food._id)}
                  >
                    &times;
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="pt-2 flex justify-end ">
            {/* <Button
              size="lg"
              className="btn-brand"
              onClick={() => props.onSaveAndNext}
            >
              Save Preferences & Calculate Baseline
            </Button> */}
            <button className="btn-grad" onClick={handleClick}>
              Save & Calculate Baseline
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DietPreferences;
