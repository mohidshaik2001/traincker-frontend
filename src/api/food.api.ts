import axios, { type AxiosInstance } from "axios";
import { conf } from "../conf";
import type {
  ApiResponse,
  IFood,
  ApiErrorResponse,
} from "../types/index.types";

export class FoodApi {
  private api: AxiosInstance;
  constructor() {
    this.api = axios.create({
      baseURL: `${conf.backend_url}/food`,
      withCredentials: true,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  async getRandomFoods(tag: string): Promise<ApiResponse<IFood[]>> {
    try {
      const response = await this.api.get<ApiResponse<IFood[]>>(
        `/getRandomFoods?tag=${tag}`,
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
  async getAllFoods(): Promise<ApiResponse<IFood[]>> {
    try {
      const response = await this.api.get<ApiResponse<IFood[]>>("/getAllFoods");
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

const foodApi = new FoodApi();
export default foodApi;
