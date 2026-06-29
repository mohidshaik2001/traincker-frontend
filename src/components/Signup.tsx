import * as z from "zod";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "./ui/field";
import userApi from "@/api/user.api";
import { useNavigate, Link } from "react-router-dom";

const SignUpSchema = z.object({
  email: z.string().email("Please Enter a valid email address"),
  fullName: z
    .string()
    .min(4, "name must be at least 6 characters")
    .max(30, "name cannot be more than 30 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

function SignUp() {
  const navigate = useNavigate();
  const form = useForm<z.infer<typeof SignUpSchema>>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      email: "",
      fullName: "",
      password: "",
    },
  });

  const handleSignUp = async (data: z.infer<typeof SignUpSchema>) => {
    try {
      const response = await userApi.registerUser(data);
      if (response.success) {
        navigate("/login");
      }
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      }
    }
  };

  return (
    <Card className="w-full sm:max-w-md mx-auto h-150 bg-[#4a565d] border-2 border-[#eee8e6] rounded-xl">
      <CardHeader>
        <CardTitle className="text-4xl text-center text-[#eee8e6]">
          Create an account
        </CardTitle>
      </CardHeader>
      <CardContent className=" items-center justify-center">
        <div className=" flex flex-row m-5 items-center justify-center">
          <h3>Already have an account ?</h3>
          <Link to="/login">
            <h4 className="text-blue-600 hover:underline">Login</h4>
          </Link>
        </div>
        <form
          id="signup-form"
          onSubmit={form.handleSubmit(handleSignUp)}
          className="w-full  grid-rows-6  gap-10 items-center justify-center"
        >
          <FieldGroup className="text-xl text-center row-span-4 ">
            {/*Email Controller*/}
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="field">
                  <FieldLabel htmlFor="email" className="field-label">
                    Email
                  </FieldLabel>
                  <input
                    {...field}
                    id="email"
                    type="email"
                    aria-invalid={fieldState.invalid}
                    placeholder="name@example.com"
                    className="field-input"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="fullName"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="field">
                  <FieldLabel htmlFor="fullName" className="field-label">
                    Full name
                  </FieldLabel>
                  <input
                    {...field}
                    id="fullName"
                    type="text"
                    aria-invalid={fieldState.invalid}
                    placeholder="johnDoe"
                    className="field-input"
                  />
                </Field>
              )}
            />
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="field">
                  <FieldLabel htmlFor="password" className="field-label">
                    Password
                  </FieldLabel>
                  <input
                    {...field}
                    id="password"
                    type="password"
                    aria-invalid={fieldState.invalid}
                    className="field-input"
                    placeholder="Enter your password"
                  />
                </Field>
              )}
            />
          </FieldGroup>
          <div className="flex items-center justify-center mt-20">
            <button
              type="submit"
              form="signup-form"
              className="btn-grad w-full"
            >
              SignUp
            </button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

export default SignUp;
