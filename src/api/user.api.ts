import axios, { type AxiosInstance } from "axios";
import { conf } from "../conf";
import type {
  IUser,
  ApiResponse,
  ApiErrorResponse,
  IDataObject,
} from "../types/index.types";

export class UserApi {
  private api: AxiosInstance;
  constructor() {
    this.api = axios.create({
      baseURL: `${conf.backend_url}/user`,
      withCredentials: true,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  async registerUser(
    user: Partial<IUser>,
  ): Promise<ApiResponse<Omit<IUser, "password">>> {
    try {
      const response = await this.api.post<
        ApiResponse<Omit<IUser, "password">>
      >("/register", user);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        const backendError = error.response.data as ApiErrorResponse;
        throw new Error(backendError.message);
      }
      throw new Error("failed to conenct to server");
    }
  }

  async loginUser(
    user: Partial<IUser>,
  ): Promise<ApiResponse<Omit<IUser, "password">>> {
    try {
      const response = await this.api.post<
        ApiResponse<Omit<IUser, "password">>
      >("/login", user);

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        const backendError = error.response.data as ApiErrorResponse;
        throw new Error(backendError.message);
      }
      throw new Error("failed to conenct to server");
    }
  }

  async logoutUser() {
    try {
      const response = await this.api.post<ApiResponse<{}>>("/logout");
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        const backendError = error.response.data as ApiErrorResponse;
        throw new Error(backendError.message);
      }
      throw new Error("failed to conenct to server");
    }
  }

  async currentUser(): Promise<ApiResponse<Omit<IUser, "password">>> {
    try {
      const response =
        await this.api.get<ApiResponse<Omit<IUser, "password">>>(
          "/currentUser",
        );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        const backendError = error.response.data as ApiErrorResponse;
        throw new Error(backendError.message);
      }
      throw new Error("failed to conenct to server");
    }
  }

  async getInitialData(userId: string): Promise<ApiResponse<IDataObject>> {
    try {
      const response = await this.api.post<ApiResponse<IDataObject>>(
        "/getInitialData",
        {
          userId,
        },
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        const backendError = error.response.data as ApiErrorResponse;
        throw new Error(backendError.message);
      }
      throw new Error("failed to conenct to server");
    }
  }
}

const userApi = new UserApi();
export default userApi;
