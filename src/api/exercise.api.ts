import axios, { type AxiosInstance } from "axios";

import type {
  IExercise,
  ApiResponse,
  ApiErrorResponse,
} from "../types/index.types";
import { conf } from "../conf";
export class ExerciseApi {
  private api: AxiosInstance;
  constructor() {
    this.api = axios.create({
      baseURL: `${conf.backend_url}/exercise`,
      withCredentials: true,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  async getRandomExercises(
    targetMuscle: string,
  ): Promise<ApiResponse<IExercise[]>> {
    try {
      const response = await this.api.get<ApiResponse<IExercise[]>>(
        `/getRandomExercises?targetMuscle=${targetMuscle}`,
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        const backendError = error.response.data as ApiErrorResponse;
        throw new Error(backendError.message);
      }
      throw new Error("failed to connect to server");
    }
  }
}

const exerciseApi = new ExerciseApi();
export default exerciseApi;
