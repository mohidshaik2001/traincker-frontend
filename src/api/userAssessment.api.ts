import { conf } from "../conf";
import axios, { type AxiosInstance } from "axios";
import type {
  ApiResponse,
  IUserAssessment,
  ApiErrorResponse,
  IUserAssessmentPayload,
  IBuildCustomizedPlanPayload,
  ICustomizedPlan,
  IUserAssessmentResponseData,
} from "../types/index.types";

export class UserAssessmentApi {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: `${conf.backend_url}/userAssessment`,
      withCredentials: true,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  async setUserAssessment(
    userAssessmentPayload: IUserAssessmentPayload,
  ): Promise<ApiResponse<IUserAssessmentResponseData>> {
    try {
      const response = await this.api.post<
        ApiResponse<IUserAssessmentResponseData>
      >("/setUserAssessment", userAssessmentPayload);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        const backendError = error.response.data as ApiErrorResponse;
        throw new Error(backendError.message);
      }
      throw new Error("failed to connect to server");
    }
  }

  async buildCustomizedPlan(
    buildCustomizedPlan: IBuildCustomizedPlanPayload,
  ): Promise<ApiResponse<ICustomizedPlan>> {
    try {
      const response = await this.api.post<ApiResponse<ICustomizedPlan>>(
        "/buildCustomizedPlan",
        buildCustomizedPlan,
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

  async getUserAssessment(
    userId: string,
  ): Promise<ApiResponse<IUserAssessment>> {
    try {
      const response = await this.api.post<ApiResponse<IUserAssessment>>(
        "/getUserAssessment",
        { userId },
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

const userAssessmentApi = new UserAssessmentApi();
export default userAssessmentApi;
