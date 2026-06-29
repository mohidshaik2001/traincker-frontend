import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import userApi from "@/api/user.api";
import { Card, CardHeader, CardContent, CardTitle } from "./ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "./ui/field";
import { useAuthStore } from "@/store/UseAuthStore";
const loginSchema = z.object({
  email: z.string().email("Please Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

function Login() {
  const navigate = useNavigate();

  const setUser = useAuthStore((state) => state.setUser);

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const handleLogin = async (data: z.infer<typeof loginSchema>) => {
    try {
      const response = await userApi.loginUser(data);

      if (response) {
        setUser(response.data);

        navigate("/");
      }
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      }
    }
  };
  return (
    <Card className="w-full sm:max-w-md mx-auto h-150 bg-[#4a565d] border-2 border-[#eee8e6] rounded-xl  ">
      <CardHeader>
        <CardTitle className="text-4xl text-center text-[#eee8e6]">
          Welcome Back !
        </CardTitle>
      </CardHeader>
      <CardContent className=" items-center justify-center">
        <form
          id="login-form"
          onSubmit={form.handleSubmit(handleLogin)}
          className="w-full  grid-rows-6  gap-10 items-center justify-center"
        >
          <FieldGroup className="text-xl text-center row-span-4 ">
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
                    placeholder="name@exapmle.com"
                    className="field-input"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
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
          <div className="flex items-center justify-center mt-40 ">
            <button type="submit" className="btn-grad w-full">
              Login
            </button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

export default Login;
