import React, { useEffect, useState } from "react";
import CustomizedDietPlan from "./CustomizedDietPlan";
import CustomizedTrainingPlan from "./CustomizedTrainingPlan";
import CustomizedSupplementPlan from "./CustomizedSupplementPlan";
import useCustomizedPlanStore from "@/store/useCustomizedPlanStore";
import customizedPlanApi from "@/api/customizedPlan.api";

function PlanDashboard() {
  const [mounted, setmounted] = useState<"Diet" | "Training" | "Supplement">(
    "Diet",
  );
  const customizedPlan = useCustomizedPlanStore(
    (state) => state.customizedPlan,
  );

  const populatedCustomizedPlan = useCustomizedPlanStore(
    (state) => state.populatedCustomizedPlan,
  );
  const setPopulatedCustomizedPlan = useCustomizedPlanStore(
    (state) => state.setPopulatedCustomizedPlan,
  );

  const getPopulatedCustomizedPlan = async (customizedPlanId: string) => {
    try {
      const response =
        await customizedPlanApi.getCustomizedPlan(customizedPlanId);
      setPopulatedCustomizedPlan(response.data);
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      }
    }
  };

  useEffect(() => {
    try {
      if (!customizedPlan) return;

      getPopulatedCustomizedPlan(customizedPlan._id);
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      }
    }
  }, []);

  const handleNewPlan = () => {
    try {
      if (!customizedPlan) {
        console.log("no customized plan");
      }
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      }
    }
  };

  const handleTryAgain = () => {
    console.log("try again");
  };

  return (
    <div className="w-full h-fullgrid grid-cols-10">
      <div className="w-full h-25 flex flex-row  col-span-2 border-b-2  border-black">
        <div className="h-15 flex flex-row flex-3 gap-2 p-2  text-center  ">
          <button
            className={`${mounted === "Diet" ? "dashboard-btn-active" : "dashboard-btn"}`}
            onClick={() => setmounted("Diet")}
          >
            Diet
          </button>
          <button
            className={`${mounted === "Training" ? "dashboard-btn-active" : "dashboard-btn"}`}
            onClick={() => setmounted("Training")}
          >
            Training
          </button>
          <button
            className={`${mounted === "Supplement" ? "dashboard-btn-active" : "dashboard-btn"}`}
            onClick={() => setmounted("Supplement")}
          >
            Supplement
          </button>
        </div>

        {populatedCustomizedPlan?.calculatedTargets && (
          <div className="h-20 flex flex-2 gap-2 p-2  space-x-2 space-y-6 bg-mauve-500 divide-x border-2 rounded-xl ">
            <div className="text-xl text-center px-4">
              Calories:{" "}
              {populatedCustomizedPlan.calculatedTargets.macros.calories} Kcal
            </div>
            <div className="text-xl text-center px-4">
              Protein:{" "}
              {populatedCustomizedPlan.calculatedTargets.macros.protein}gms
            </div>
            <div className="text-xl text-center px-4">
              Carbs: {populatedCustomizedPlan.calculatedTargets.macros.carbs}gms
            </div>
            <div className="text-xl text-center px-4">
              Fat: {populatedCustomizedPlan.calculatedTargets.macros.fats}gms
            </div>
          </div>
        )}
      </div>

      {mounted === "Diet" && populatedCustomizedPlan && (
        <CustomizedDietPlan {...populatedCustomizedPlan?.dietPlan} />
      )}
      {mounted === "Training" && populatedCustomizedPlan?.trainingPlan && (
        <CustomizedTrainingPlan {...populatedCustomizedPlan?.trainingPlan} />
      )}
      {mounted === "Supplement" && populatedCustomizedPlan?.supplementPlan && (
        <CustomizedSupplementPlan
          {...populatedCustomizedPlan?.supplementPlan}
        />
      )}
      {!populatedCustomizedPlan && (
        <div>
          <h2>Plan not found...try again or create a new plan</h2>
          <div>
            <button onClick={handleNewPlan}>Create a new plan</button>
            <button onClick={handleTryAgain}>Try again</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default PlanDashboard;
