import axios, { type AxiosInstance } from "axios";
import { conf } from "../conf";

import type {
  ISupplement,
  ApiResponse,
  ApiErrorResponse,
} from "../types/index.types";

export class SupplementApi {
  private api: AxiosInstance;
  constructor() {
    this.api = axios.create({
      baseURL: `${conf.backend_url}/supplement`,
      withCredentials: true,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
  async getRandomSupplements(
    optimalTiming: string,
  ): Promise<ApiResponse<ISupplement[]>> {
    try {
      const response = await this.api.get<ApiResponse<ISupplement[]>>(
        `/getRandomSupplements?optimalTiming=${optimalTiming}`,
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

const supplementApi = new SupplementApi();
export default supplementApi;
