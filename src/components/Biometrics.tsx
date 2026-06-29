import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { IBiometrics } from "@/types/index.types";
import { useBiometricsStore } from "@/store/useBiometricsStore";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "./ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const InfoTooltip = ({ text }: { text: string }) => (
  <span className="relative group inline-flex items-center ml-2 cursor-help">
    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-red-500 text-white text-xs font-bold shadow-sm">
      ?
    </span>
    <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 w-56 p-3 bg-[#5e503f] text-[#f7efd2] font-sans text-sm font-normal rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 pointer-events-none">
      {/* Small CSS triangle for the tooltip pointer */}
      <div className="absolute top-1/2 -left-2 -translate-y-1/2 border-t-8 border-t-transparent border-r-8 border-r-[#5e503f] border-b-8 border-b-transparent"></div>
      {text}
    </div>
  </span>
);

const biometricsSchema = z.object({
  age: z.number().min(16).max(100),
  gender: z.string().min(1, "Gender is required"),
  measurements: z.object({
    height: z.number().min(100, "Height is required"),
    weight: z.number().min(30, "Weight is required"),
    waist: z.number().min(30, "Waist is required"),
    neck: z.number().min(10, "Neck is required"),
  }),
  baseLineCapacity: z.object({
    weights: z.object({
      waterJugRPE: z.number().min(1, "Water Jug RPE is required"),
      estimated1RM: z.number().min(1, "Estimated 1RM is required"),
    }),
    cardio: z.object({
      testMetrics: z.string(),
      result: z.number().min(1, "Result is required"),
    }),
  }),
});
interface BiometricsProps {
  onNext: () => void;
}
function Biometrics(props: BiometricsProps) {
  const biometrics = useBiometricsStore((state) => state.biometrics);
  const setBiometrics = useBiometricsStore((state) => state.setBiometrics);

  const form = useForm<z.infer<typeof biometricsSchema>>({
    resolver: zodResolver(biometricsSchema),
    defaultValues: {
      age: biometrics?.age || 0,
      gender: biometrics?.gender || "",
      measurements: {
        height: biometrics?.measurements.height || 0,
        weight: biometrics?.measurements.weight || 0,
        waist: biometrics?.measurements.waist || 0,
        neck: biometrics?.measurements.neck || 0,
      },
      baseLineCapacity: {
        weights: {
          waterJugRPE: biometrics?.baseLineCapacity.weights.waterJugRPE || 0,
          estimated1RM: biometrics?.baseLineCapacity.weights.estimated1RM || 0,
        },
        cardio: {
          testMetrics: "",
          result: biometrics?.baseLineCapacity.cardio.result || 0,
        },
      },
    },
  });

  const handleBiometricsSubmit = async (
    data: z.infer<typeof biometricsSchema>,
  ) => {
    setBiometrics(data as IBiometrics);
    props.onNext();
  };

  return (
    <Card className="w-full  mx-auto h-fit flex flex-wrap bg-[#f7efd2] border-2 border-white rounded-2xl">
      <CardHeader className="w-full  ">
        <CardTitle className="text-center text-4xl font-serif text-[#5e503f]">
          Biometrics
        </CardTitle>
      </CardHeader>
      <CardContent className="w-full ">
        <form
          id="biometrics-form"
          onSubmit={form.handleSubmit(handleBiometricsSubmit)}
          className="w-full flex flex-col h-full gap-4 px-4 py-4"
        >
          <FieldGroup className="grid grid-cols-2 gap-4 ">
            {/* Age Controller */}
            <Controller
              name="age"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="field-b">
                  <FieldLabel htmlFor="age" className="fieldlabel-b">
                    Age
                  </FieldLabel>
                  <input
                    {...field}
                    id="age"
                    type="number"
                    placeholder="Age"
                    aria-invalid={fieldState.invalid}
                    onChange={(e) => {
                      const val = e.target.value;
                      field.onChange(val === "" ? "" : Number(val));
                    }}
                    className="fieldinput-b"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            {/* Gender Controller */}

            <Controller
              name="gender"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  className="items-center justify-center h-full   p-2 text-xl font-sans font-bold "
                >
                  {/* <FieldLabel className="fieldlabel-b">Gender</FieldLabel> */}
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <SelectTrigger
                      aria-invalid={fieldState.invalid}
                      className=""
                    >
                      <SelectValue placeholder="Select Gender" />
                    </SelectTrigger>
                    <SelectContent className="align-bottom ">
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
              )}
            />
          </FieldGroup>
          <FieldGroup className="grid grid-cols-2 gap-4 ">
            {/* Height Controller */}
            <Controller
              name="measurements.height"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="field-b">
                  <FieldLabel htmlFor="height" className="fieldlabel-b">
                    Height(cm)
                  </FieldLabel>
                  <input
                    {...field}
                    id="height"
                    type="number"
                    placeholder="Height"
                    aria-invalid={fieldState.invalid}
                    onChange={(e) => {
                      const val = e.target.value;
                      field.onChange(val === "" ? "" : Number(val));
                    }}
                    className="fieldinput-b"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            {/* Weight Controller */}
            <Controller
              name="measurements.weight"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="field-b">
                  <FieldLabel htmlFor="weight" className="fieldlabel-b">
                    Weight(kg)
                  </FieldLabel>
                  <input
                    {...field}
                    id="weight"
                    type="number"
                    placeholder="Weight"
                    aria-invalid={fieldState.invalid}
                    onChange={(e) => {
                      const val = e.target.value;
                      field.onChange(val === "" ? "" : Number(val));
                    }}
                    className="fieldinput-b"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            {/* Waist Controller */}

            <Controller
              name="measurements.waist"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="field-b">
                  <FieldLabel htmlFor="waist" className="fieldlabel-b">
                    Waist(cm)
                  </FieldLabel>
                  <input
                    {...field}
                    id="waist"
                    type="number"
                    placeholder="Waist"
                    aria-invalid={fieldState.invalid}
                    onChange={(e) => {
                      const val = e.target.value;
                      field.onChange(val === "" ? "" : Number(val));
                    }}
                    className="fieldinput-b"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            {/* Neck Controller */}

            <Controller
              name="measurements.neck"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="field-b">
                  <FieldLabel htmlFor="neck" className="fieldlabel-b">
                    Neck(cm)
                  </FieldLabel>
                  <input
                    {...field}
                    id="neck"
                    type="number"
                    placeholder="Neck"
                    aria-invalid={fieldState.invalid}
                    onChange={(e) => {
                      const val = e.target.value;
                      field.onChange(val === "" ? "" : Number(val));
                    }}
                    className="fieldinput-b"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          <FieldGroup className="grid grid-cols-2 gap-4">
            {/* Water Jug RPE Controller */}
            <Controller
              name="baseLineCapacity.weights.waterJugRPE"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="field-b ">
                  <FieldLabel htmlFor="waterJugRPE" className="fieldlabel-b">
                    Water Jug RPE
                  </FieldLabel>

                  <input
                    {...field}
                    id="waterJugRPE"
                    type="number"
                    placeholder="Water Jug RPE"
                    aria-invalid={fieldState.invalid}
                    onChange={(e) => {
                      const val = e.target.value;
                      field.onChange(val === "" ? "" : Number(val));
                    }}
                    className="fieldinput-b"
                  />
                  <InfoTooltip text="Rate of Perceived Exertion. On a scale of 1-10, how difficult was the baseline water jug test? 1 = Effortless, 10 = Maximum effort." />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            {/* Estimated 1RM Controller */}
            <Controller
              name="baseLineCapacity.weights.estimated1RM"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="field-b">
                  <FieldLabel htmlFor="estimated1RM" className="fieldlabel-b">
                    Estimated 1RM
                  </FieldLabel>
                  <input
                    {...field}
                    id="estimated1RM"
                    type="number"
                    placeholder="Estimated 1RM"
                    aria-invalid={fieldState.invalid}
                    onChange={(e) => {
                      const val = e.target.value;
                      field.onChange(val === "" ? "" : Number(val));
                    }}
                    className="fieldinput-b"
                  />
                  <InfoTooltip text="One Rep Max. Enter your heaviest estimated 1-rep weight in kg for your primary lifts." />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="baseLineCapacity.cardio.testMetrics"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="field-b">
                  <FieldLabel htmlFor="testMetrics" className="fieldlabel-b">
                    Test Metrics
                  </FieldLabel>
                  <input
                    disabled
                    {...field}
                    value="1.5 miles run"
                    id="testMetrics"
                    aria-invalid={fieldState.invalid}
                    className="fieldinput-b"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="baseLineCapacity.cardio.result"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="field-b">
                  <FieldLabel htmlFor="result" className="fieldlabel-b">
                    Result
                  </FieldLabel>
                  <input
                    {...field}
                    id="result"
                    type="number"
                    placeholder="Result"
                    aria-invalid={fieldState.invalid}
                    onChange={(e) => {
                      const val = e.target.value;
                      field.onChange(val === "" ? "" : Number(val));
                    }}
                    className="fieldinput-b"
                  />
                  <InfoTooltip text="Enter the total time in minutes it took you to complete the 1.5 miles run." />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          <div className="w-full flex justify-center">
            <button type="submit" className="btn-grad-b w-full">
              Save and Continue
            </button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

export default Biometrics;
