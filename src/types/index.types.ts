interface IMongooseDocument {
  _id: string;
  createdAt?: string;
  updatedAt?: string;
}
//api call response types
export interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
  success: boolean;
}

export interface ApiErrorResponse {
  stack: any;
  status: number;
  message: string;
  success: boolean;
}

//User Types

export interface IUser extends IMongooseDocument {
  fullName: string;
  userName?: string;
  email: string;
  password: string;
}

//userAssessment Types

export interface IBiometrics extends IMongooseDocument {
  age: number;
  gender: string;
  measurements: {
    height: number;
    weight: number;
    waist: number;
    neck: number;
    hips?: number;
    thighs?: number;
  };
  baseLineCapacity: {
    weights: {
      waterJugRPE: number;
      estimated1RM: number;
    };
    cardio: {
      testMetrics: string;
      result: number;
    };
  };
  currentFatPercentage?: number;
  currentTdee?: number;
}

type acceptedFood = {
  foodId: string;
};
export interface IDietPreference extends IMongooseDocument {
  acceptedFoods: acceptedFood[];
  allergies: string[];
}

export interface IUserAssessmentPayload {
  userId: string;
  biometrics: IBiometrics;
  dietPreferences: Omit<IDietPreference, "_id">;
}

export interface IUserAssessmentResponseData {
  userAssessment: IUserAssessment;
  biometrics: IBiometrics;
}
export interface IUserAssessment extends IMongooseDocument {
  userId: string;
  biometricsId: string;
  dietPreferenceId: string;
  customizedPlanId?: string;
  isAssessmentCompleted: boolean;
}

export interface reverseEngineeredMetrics {
  fatPercentage: number;
  weight: number;
  macros?: {
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
  };
  time?: Date;
}
export interface IBuildCustomizedPlanPayload {
  assessmentId: string;
  biometricsId: string;
  dietPreferenceId: string;
  reverseEngineeredMetrics: reverseEngineeredMetrics;
}

export interface ICustomizedPlan extends IMongooseDocument {
  assessmentId: string;
  customizedDietPlanId: string;
  customizedTrainingPlanId: string;
  customizedSupplementPlanId: string;
  calculatedTargets: {
    macros: {
      calories: number;
      protein: number;
      carbs: number;
      fat: number;
    };
  };
  projectedTimeline: Date;
}

//food types

export interface IFood extends IMongooseDocument {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  fiber: number;
  micros: Record<string, string>;
  tags: string[];
  baseServingAmount: number;
  baseServingUnit: string;
  servingAmount: number;
  servingUnit: string;
}

//exercise types

export interface IExercise extends IMongooseDocument {
  name: string;
  type: string;
  targetMuscle: string;
  equipment: string;
  mechanic: string;
  caloriesBurnRate: number;
}

//supplement types

export type optimalTiming =
  | "before-breakfast"
  | "after-breakfast"
  | "before-lunch"
  | "after-lunch"
  | "before-dinner"
  | "after-dinner"
  | "pre-workout"
  | "post-workout"
  | "before-sleep";

export interface ISupplement extends IMongooseDocument {
  name: string;
  category: string;
  standardDosage: string;
  optimalTiming: optimalTiming;
}

//customized plan types

interface meal {
  foodId: Pick<
    IFood,
    | "name"
    | "calories"
    | "protein"
    | "carbs"
    | "fats"
    | "servingAmount"
    | "servingUnit"
    | "_id"
  >;
  quantity: number;
  _id: string;
}
export interface ICustomizedDietPlan extends IMongooseDocument {
  targetMealsPerDay: number;
  meals: Record<string, meal[]>;
}

export interface ITrainingExercise {
  exerciseId: Pick<IExercise, "name" | "targetMuscle" | "mechanic" | "_id">;
  sets: number;
  reps: number;
  _id: string;
}
export interface ICustomizedTrainingPlan extends IMongooseDocument {
  splitName: string;
  trainingDaysPerWeek: number;
  schedule: Record<string, ITrainingExercise[]>;
}

export interface ISupplementItem {
  supplementId: Pick<ISupplement, "name">;
  quantity: number;
  timing: string;
  _id: string;
}
export interface ICustomizedSupplementPlan extends IMongooseDocument {
  schedule: Record<string, ISupplementItem[]>;
}

export interface IPopulatedCustomizedPlan extends IMongooseDocument {
  dietPlan: ICustomizedDietPlan;
  trainingPlan: ICustomizedTrainingPlan;
  supplementPlan: ICustomizedSupplementPlan;
  calculatedTargets: {
    macros: {
      calories: number;
      protein: number;
      carbs: number;
      fats: number;
    };
  };
}

export interface IDataObject {
  userAssessment?: IUserAssessment | null;
  biometrics?: IBiometrics | null;
  dietPreferences?: IDietPreference | null;

  populatedCustomizedPlan?: IPopulatedCustomizedPlan | null;
}
