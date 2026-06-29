import axios, { type AxiosInstance } from "axios";
import { conf } from "../conf";

import type {
  ApiResponse,
  ApiErrorResponse,
  IPopulatedCustomizedPlan,
} from "../types/index.types";

export class CustomizedPlanApi {
  private api: AxiosInstance;
  constructor() {
    this.api = axios.create({
      baseURL: `${conf.backend_url}/customizedPlan`,
      withCredentials: true,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  async getCustomizedPlan(
    customizedPlanId: string,
  ): Promise<ApiResponse<IPopulatedCustomizedPlan>> {
    try {
      const response = await this.api.post<
        ApiResponse<IPopulatedCustomizedPlan>
      >("/getCustomizedPlan", { customizedPlanId });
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

const customizedPlanApi = new CustomizedPlanApi();
export default customizedPlanApi;
