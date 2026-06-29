import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { Outlet } from "react-router-dom";
import { useAuthStore } from "./store/UseAuthStore";
import { useEffect, useState } from "react";
import Container from "./components/containers/Container";
import userApi from "./api/user.api";
import { useBiometricsStore } from "./store/useBiometricsStore";
import useDietPreferencesStore from "./store/useDietPreferencesStore";
import useCustomizedPlanStore from "./store/useCustomizedPlanStore";
function App() {
  const [isloading, setIsLoading] = useState(true);
  const authStatus = useAuthStore((state) => state.authStatus);
  const setUser = useAuthStore((state) => state.setUser);
  const logout = useAuthStore((state) => state.logout);
  const setUserAssessment = useAuthStore((state) => state.setUserAssessment);
  const setBiometrics = useBiometricsStore((state) => state.setBiometrics);
  const setDietPreferences = useDietPreferencesStore(
    (state) => state.setDietPreferences,
  );
  const setPopulatedCustomizedPlan = useCustomizedPlanStore(
    (state) => state.setPopulatedCustomizedPlan,
  );

  useEffect(() => {
    userApi
      .currentUser()
      .then((res) => {
        if (res.success) {
          setUser(res.data);
        } else {
          logout();
        }
        console.log(res.data._id);
        return res.data._id;
      })
      .then((_id) => {
        console.log(_id);
        userApi.getInitialData(_id).then((res) => {
          if (res.success) {
            if (res.data.userAssessment) {
              setUserAssessment(res.data.userAssessment);
            }
            if (res.data.biometrics) {
              setBiometrics(res.data.biometrics);
            }
            if (res.data.dietPreferences) {
              setDietPreferences(res.data.dietPreferences);
            }
            if (res.data.populatedCustomizedPlan) {
              setPopulatedCustomizedPlan(res.data.populatedCustomizedPlan);
            }
          }
        });
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  return !isloading ? (
    <div className="min-h-screen flex flex-wrap content-between bg-[#c1b09f]">
      <div className="w-full h-screen block ">
        <Header />
        <main className="w-full h-175">
          {/* <SignUp/> */}
          {/* <Login /> */}
          {/* <Food /> */}
          {/* <Exercise /> */}
          {/* <Supplement /> */}
          <Container>
            {/* <Biometrics /> */}
            {/* <DietPreferences /> */}
            {/* <Generate /> */}
            {/* <PlanDashboard /> */}
            <Outlet />
          </Container>
        </main>
        <Footer />
      </div>
    </div>
  ) : (
    <div className="flex items-center justify-center h-screen">
      <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-gray-900"></div>
    </div>
  );
}

export default App;
