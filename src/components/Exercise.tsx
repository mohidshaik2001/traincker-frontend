import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import exerciseApi from "@/api/exercise.api";
import type { IExercise } from "@/types/index.types";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const searchSchema = z.object({
  targetMuscle: z.string(),
});

function Exercise() {
  const [exercises, setExercises] = useState<IExercise[]>([]);
  const form = useForm<z.infer<typeof searchSchema>>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      targetMuscle: "",
    },
  });
  const handleSubmit = async (data: z.infer<typeof searchSchema>) => {
    try {
      const searchParamenter =
        data.targetMuscle.charAt(0).toUpperCase() +
        data.targetMuscle.slice(1).toLowerCase();
      const response = await exerciseApi.getRandomExercises(searchParamenter);
      if (response.success) {
        setExercises(response.data);
      }
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      }
    }
  };

  return (
    <div className="w-full grid grid-rows-10 gap-6 ">
      <div className="row-span-2 w-full px-20 ">
        <form
          className=" flex flex-row gap-100 mx-auto items-center justify-center py-6"
          onSubmit={form.handleSubmit(handleSubmit)}
        >
          <input
            {...form.register("targetMuscle")}
            type="text"
            placeholder="Search by targetMuscle"
            className="w-1/2 rounded-md border border-gray-300 bg-[#999B9B] px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          />
          <button type="submit" className="btn-grad">
            Search
          </button>
        </form>
      </div>
      <div className="row-span-8 flex flex-wrap items-center justify-center  gap-4">
        {exercises.map((exercise) => (
          <Card
            key={exercise._id}
            size="sm"
            className="w-full max-w-sm bg-[#f7efd2] shadow-lg text-center flex flex-col gap-2"
          >
            <CardHeader>
              <CardTitle>{exercise.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col gap-2 text-sm">
                <li>name: {exercise.name}</li>
                <li>type: {exercise.type}</li>
                <li>mechanics: {exercise.mechanic}</li>
                <li>CalariesBurnRate: {exercise.caloriesBurnRate}</li>
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
export default Exercise;
