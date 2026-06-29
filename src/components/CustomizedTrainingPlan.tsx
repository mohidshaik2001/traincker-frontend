import type { ICustomizedTrainingPlan } from "@/types/index.types";

function CustomizedTrainingPlan(trainingPlan: ICustomizedTrainingPlan) {
  const { splitName, trainingDaysPerWeek, schedule } = trainingPlan;

  return (
    <div className=" w-full h-full flex flex-col gap-4 pt-4 bg-">
      <div className="w-fit ml-auto p-4 text-center text-2xl bg-[#f7efd2] rounded-2xl">
        CustomizedTrainingPlan --- {splitName}
      </div>
      <div className="grid grid-cols-7 gap-4 bg-[#f7efd2] p-2 rounded-2xl border-2 border-white">
        {Object.keys(schedule).map((day) => (
          <div
            key={day}
            className="w-full h-110 bg-gray-100 p-2 gap-2 flex flex-col border-2 rounded-lg border-black  overflow-auto divide-y-4 divide-black"
          >
            <div className="p-2  ">{day}</div>
            {schedule[day].map((exercise) => (
              <div key={exercise._id} className="divide-y  rounded-lg">
                <div className="p-2">{exercise.exerciseId.name}</div>
                <div className="p-2">{exercise.sets}- sets</div>
                <div className="p-2">{exercise.reps}- reps</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CustomizedTrainingPlan;
