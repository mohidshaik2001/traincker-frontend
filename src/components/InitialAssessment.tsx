import React, { useState } from "react";
import Biometric from "./Biometrics";
import DietPreferences from "./DietPreferences";
import userAssessmentApi from "@/api/userAssessment.api";
import { useAuthStore } from "@/store/UseAuthStore";
import { useBiometricsStore } from "@/store/useBiometricsStore";
import useDietPreferencesStore from "@/store/useDietPreferencesStore";
import { useNavigate } from "react-router-dom";
function InitialAssessment() {
  const [show, setShow] = useState(false);
  const user = useAuthStore((state) => state.user);
  const biometrics = useBiometricsStore((state) => state.biometrics);
  const dietPreferences = useDietPreferencesStore(
    (state) => state.dietPreferences,
  );

  const setUserAssessment = useAuthStore((state) => state.setUserAssessment);

  const setBiometrics = useBiometricsStore((state) => state.setBiometrics);

  const onNext = () => setShow(true);
  const navigate = useNavigate();

  const onSaveAndNext = async () => {
    try {
      console.log("onSaveAndNext called");
      if (!user || !biometrics || !dietPreferences) {
        alert("Please fill all the fields");
      } else {
        const response = await userAssessmentApi.setUserAssessment({
          userId: user?._id,
          biometrics,
          dietPreferences,
        });
        if (response.success) {
          console.log(response.data);
          setUserAssessment(response.data.userAssessment);
          setBiometrics(response.data.biometrics);
          navigate("/generatePlan");
        }
      }
    } catch (error) {}
  };

  return show === false ? (
    <Biometric onNext={onNext} />
  ) : (
    <DietPreferences onSaveAndNext={onSaveAndNext} />
  );
}

export default InitialAssessment;
