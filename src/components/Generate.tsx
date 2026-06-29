import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";

import { zodResolver } from "@hookform/resolvers/zod";
import { useBiometricsStore } from "@/store/useBiometricsStore";
import { Field } from "./ui/field";
import { useAuthStore } from "@/store/UseAuthStore";
import userAssessmentApi from "@/api/userAssessment.api";
import useCustomizedPlanStore from "@/store/useCustomizedPlanStore";
import { useNavigate } from "react-router-dom";

const formSchema = z.object({
  targetWeight: z.number(),
  targetFatPercentage: z.number(),
});

type VisualMatrixImage = {
  id: string;
  src: string;
  fileName: string;
  metrics: {
    prefix: string;
    height: string;
    weight: string;
    fat: string;
  };
};

const imageModules = import.meta.glob("../assets/VisualMatrix/*.png", {
  eager: true,
  import: "default",
}) as Record<string, string>;

function Generate() {
  const biometrics = useBiometricsStore((state) => state.biometrics);

  // //   demo biometrics data
  // const biometricData = {
  //   age: 25,
  //   gender: "male",
  //   measurements: {
  //     height: 175,
  //     weight: 70,
  //     waist: 85,
  //     neck: 38,
  //     hips: 95,
  //     thighs: 60,
  //   },
  //   baseLineCapacity: {
  //     weights: {
  //       waterJugRPE: 8,
  //       estimated1RM: 80,
  //     },
  //     cardio: {
  //       testMetrics: "1.5 Mile Run",
  //       result: 12,
  //     },
  //   },
  //   currentFatPercentage: 16.9,
  //   currentTdee: 2594,
  // };

  // const biometrics = biometricData;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      targetWeight: 0,
      targetFatPercentage: 0,
    },
  });

  const [selector, setSelector] = useState("matrix");
  const [imageAddresses, setImageAddresses] = useState<VisualMatrixImage[]>([]);
  const [selectedImageAddress, setSelectedImageAddress] = useState<string>("");
  const [selectedImageMetrics, setSelectedImageMetrics] = useState<
    VisualMatrixImage["metrics"] | null
  >(null);
  const userAssessment = useAuthStore((state) => state.userAssessment);
  const navigate = useNavigate();

  const setCustomizedPlan = useCustomizedPlanStore(
    (state) => state.setCustomizedPlan,
  );

  useEffect(() => {
    const gender = biometrics?.gender?.trim().toUpperCase();
    const prefix = gender?.startsWith("F")
      ? "F"
      : gender?.startsWith("M")
        ? "M"
        : "";

    const filteredImages = Object.entries(imageModules)
      .filter(([imagePath]) => {
        const fileName = imagePath.split("/").pop()?.replace(".png", "") ?? "";
        return prefix ? fileName.startsWith(prefix) : true;
      })
      .map(([imagePath, src]) => {
        const fileName = imagePath.split("/").pop()?.replace(".png", "") ?? "";
        const [filePrefix, height, weight, fat] = fileName.split("_");

        return {
          id: fileName,
          src,
          fileName,
          metrics: {
            prefix: filePrefix,
            height,
            weight,
            fat,
          },
        };
      });

    setImageAddresses(filteredImages);
  }, [biometrics?.gender]);

  const handleSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      if (!userAssessment) {
        alert("User assessment not found");
        return;
      }

      const response = await userAssessmentApi.buildCustomizedPlan({
        assessmentId: userAssessment?._id,
        biometricsId: userAssessment?.biometricsId,
        dietPreferenceId: userAssessment?.dietPreferenceId,
        reverseEngineeredMetrics: {
          fatPercentage: values.targetFatPercentage,
          weight: values.targetWeight,
        },
      });

      if (!response.success) {
        alert(response.message);
        return;
      }

      setCustomizedPlan(response.data);

      navigate("/customizedPlan");
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      }
    }
  };

  const handleImageClick = (image: VisualMatrixImage) => {
    setSelectedImageAddress(image.src);
    setSelectedImageMetrics(image.metrics);
  };

  const handleReset = () => {
    setSelectedImageAddress("");
    setSelectedImageMetrics(null);
  };

  return (
    <div className="w-full h-160 border-2 border-[#7f8080] rounded-lg">
      {/* main contianer to hold display ,selector ,generate button */}
      <div className="w-full h-full flex flex-col p-4 ">
        {/* display container */}
        <div className="grid grid-cols-2 p-4 text-lg font-bold divide-x-2  border-2 border-black rounded-2xl ">
          <div className="">
            <h3>Your Fat Percentage : {biometrics?.currentFatPercentage}%</h3>
          </div>
          <div className="px-6">
            <h3>Your TDEE : {biometrics?.currentTdee} Kcal</h3>
          </div>
        </div>
        {/* selector container */}
        <div className="w-full h-full relative">
          <div className=" p-4">
            <select
              value={selector}
              onChange={(e) => {
                if (e.target.value === "text-input") {
                  handleReset();
                }
                setSelector(e.target.value);
              }}
              className="border-2 border-black rounded-2xl p-2 w-full"
            >
              <option value="matrix">Visual Matrix</option>
              <option value="text-input">Text Input</option>
            </select>
          </div>
          {selector === "matrix" && (
            <div className="w-3/4 h-75 absolute grid grid-cols-2 gap-4 md:grid-cols-3">
              {imageAddresses.map((image) => (
                <button
                  key={image.id}
                  type="button"
                  onClick={() => handleImageClick(image)}
                  className="relative w-full rounded border p-2 text-left "
                >
                  <img
                    src={image.src}
                    alt={image.fileName}
                    className="h-auto w-full"
                  />
                  <p className="absolute right-5 top-2 mt-2 text-sm">
                    Height: {image.metrics.height} cm <br />
                    Weight: {image.metrics.weight} kg <br />
                    Fat: {image.metrics.fat} %
                  </p>
                </button>
              ))}
            </div>
          )}
          {selector === "text-input" && (
            <div className="w-3/4 h-75 absolute p-10">
              <form
                onSubmit={form.handleSubmit(handleSubmit)}
                className="w-full  p-4 rounded-2xl grid grid-cols-2 gap-4 divide-y-2 divide-x-2 divide-black"
              >
                <Controller
                  name="targetWeight"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field className="col-span-1  ">
                      <label htmlFor="targetWeight" className="text-lg">
                        Target Weight
                      </label>
                      <input
                        type="number"
                        {...field}
                        onChange={(e) => {
                          const value =
                            e.target.value === ""
                              ? 0
                              : parseInt(e.target.value);
                          field.onChange(value);
                        }}
                      />
                      {fieldState.error && (
                        <span>{fieldState.error.message}</span>
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="targetFatPercentage"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field className="col-span-1">
                      <label htmlFor="targetFatPercentage">
                        Target Fat Percentage
                      </label>
                      <input
                        type="number"
                        {...field}
                        onChange={(e) => {
                          const value =
                            e.target.value === ""
                              ? 0
                              : parseInt(e.target.value);
                          field.onChange(value);
                        }}
                      />
                      {fieldState.error && (
                        <span>{fieldState.error.message}</span>
                      )}
                    </Field>
                  )}
                />
                <button type="submit" className="col-span-2 btn-grad-b  ">
                  Generate Plan
                </button>
              </form>
            </div>
          )}

          {selectedImageAddress && selectedImageMetrics && (
            <div className=" absolute flex flex-col top-20 bg-mauve-400 right-2 w-75  rounded-3xl border gap-4 p-4">
              <p className="mb-2 overflow-clip">
                <strong>Selected image address:</strong> {selectedImageAddress}
              </p>
              <p>
                <strong>Parsed values:</strong> prefix=
                {selectedImageMetrics.prefix}, height=
                {selectedImageMetrics.height} cms, weight=
                {selectedImageMetrics.weight} kgs, fat=
                {selectedImageMetrics.fat} %
              </p>
              <button
                type="button"
                onClick={() =>
                  handleSubmit({
                    targetWeight: parseInt(selectedImageMetrics.weight),
                    targetFatPercentage: parseInt(selectedImageMetrics.fat),
                  })
                }
                className="accept-btn mt-2 w-full rounded-lg border p-2 text-sm font-medium text-green-600 hover:bg-green-50"
              >
                Generate Plan
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Generate;
