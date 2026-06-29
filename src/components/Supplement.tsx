import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import supplementApi from "@/api/supplement.api";
import type { ISupplement } from "@/types/index.types";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
const searchSchema = z.object({
  optimalTiming: z.string(),
});

function Supplement() {
  const [supplements, setSupplements] = useState<ISupplement[]>([]);
  const form = useForm<z.infer<typeof searchSchema>>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      optimalTiming: "",
    },
  });

  const handleSubmit = async (data: z.infer<typeof searchSchema>) => {
    try {
      const searchParamenter =
        data.optimalTiming.charAt(0).toUpperCase() +
        data.optimalTiming.slice(1).toLowerCase();
      const response =
        await supplementApi.getRandomSupplements(searchParamenter);
      if (response.success) {
        setSupplements(response.data);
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
            {...form.register("optimalTiming")}
            type="text"
            placeholder="Search by Optimal Timing"
            className="w-1/2 rounded-md border border-gray-300 bg-[#999B9B] px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          />
          <button type="submit" className="btn-grad">
            Search
          </button>
        </form>
      </div>
      <div className="row-span-8 flex flex-wrap items-center justify-center  gap-4">
        {supplements.map((supplement) => (
          <Card
            key={supplement._id}
            size="sm"
            className="w-full max-w-sm bg-[#f7efd2] shadow-lg text-center flex flex-col gap-2"
          >
            <CardHeader>
              <CardTitle>{supplement.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col gap-2 text-sm">
                <li>category: {supplement.category}</li>
                <li>standardDoseage:{supplement.standardDosage}</li>
                <li>optimalTiming: {supplement.optimalTiming}</li>
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Supplement;
