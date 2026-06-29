import type { ICustomizedSupplementPlan } from "@/types/index.types";

function CustomizedSupplementPlan(supplementPlan: ICustomizedSupplementPlan) {
  const { schedule } = supplementPlan;
  return (
    <div className=" w-full h-full flex flex-col gap-4 pt-4">
      <div className="w-fit ml-auto p-4 text-center text-2xl bg-[#f7efd2] rounded-2xl">
        CustomizedSupplementPlan
      </div>
      <div className="grid grid-cols-3 gap-4 bg-[#f7efd2] p-2 rounded-2xl border-2 border-white">
        {Object.keys(schedule).map((slot) => (
          <div
            key={slot}
            className="w-full h-110 bg-gray-100 p-2 gap-2 flex flex-col border-2 rounded-lg border-black  overflow-auto divide-y-4 divide-black"
          >
            <div className="p-2  ">{slot}</div>
            {schedule[slot].map((supplement) => (
              <div key={supplement._id} className="divide-y  rounded-xl">
                <div className="p-2">{supplement.supplementId.name}</div>
                <div className="p-2">{supplement.quantity}- sets</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CustomizedSupplementPlan;
