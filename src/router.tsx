import Home from "./pages/Home";
import Login from "./pages/Login";

import SignUp from "./pages/Signup";
import GlobalFoodSearch from "./pages/GlobalFoodSearch";
import GlobalSupplementSearch from "./pages/GlobalSupplementSearch";
import GlobalExerciseSearch from "./pages/GlobalExerciseSearch";
import GeneratePlan from "./pages/GeneratePlan";
import CustomizedPlan from "./pages/CustomizedPlan";
import Assessment from "./pages/Assessment";
import App from "./App";
import AuthLayout from "./components/containers/AuthLayout";
import { createBrowserRouter } from "react-router-dom";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/signup",
        element: <SignUp />,
      },
      {
        path: "/login",
        element: (
          <AuthLayout authentication={false}>
            <Login />
          </AuthLayout>
        ),
      },
      {
        path: "/global-food-search",
        element: <GlobalFoodSearch />,
      },
      {
        path: "/global-supplement-search",
        element: <GlobalSupplementSearch />,
      },
      {
        path: "/global-exercise-search",
        element: <GlobalExerciseSearch />,
      },
      {
        path: "/intialAssessment",
        element: (
          <AuthLayout authentication={true}>
            <Assessment />
          </AuthLayout>
        ),
      },
      {
        path: "/generatePlan",
        element: (
          <AuthLayout authentication={true}>
            <GeneratePlan />
          </AuthLayout>
        ),
      },
      {
        path: "/customizedPlan",
        element: (
          <AuthLayout authentication={true}>
            <CustomizedPlan />
          </AuthLayout>
        ),
      },
    ],
  },
]);
