import type { ICustomizedDietPlan } from "@/types/index.types";

function CustomizedDietPlan(dietPlan: ICustomizedDietPlan) {
  const { targetMealsPerDay, meals } = dietPlan;
  return (
    <div
      className={`w-full h-135 overflow-y-auto grid grid-cols-2 bg-[#f7efd2] border-2 rounded-lg border-white p-4 gap-4 mt-2`}
    >
      {Object.keys(meals).map((mealType) => (
        <div
          key={mealType}
          className="flex flex-col gap-2 p-4 col-span-1 rounded-xl border-2 text-xs border-black "
        >
          <h1 className="w-fit p-2 font-bold text-2xl bg-white rounded-2xl border-black ">
            {mealType}
          </h1>
          <div>
            {meals[mealType].map((meal) => (
              <div key={meal._id}>
                <p className=" font-sans">{meal.foodId.name}</p>
                <p className="w-1/2 font-bold text-lg border-b-2 border-black ">
                  {meal.quantity}gms
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default CustomizedDietPlan;
