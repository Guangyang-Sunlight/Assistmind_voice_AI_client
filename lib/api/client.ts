import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
import { config } from "../config";

// API Response types
export interface ApiResponse<T = any> {
  data: T;
  message?: string;
  success?: boolean;
  status: number;
}

export interface ApiError {
  message: string;
  status: number;
  details?: any;
}

// Create axios instance with base configuration
const createApiClient = (): AxiosInstance => {
  const apiClient = axios.create({
    baseURL: config.api.baseURL,
    timeout: config.api.timeout,
    headers: {
      "Content-Type": "application/json",
    },
    withCredentials: true, // Important for cookies (refresh tokens)
  });

  // Request interceptor to add auth token
  apiClient.interceptors.request.use(
    (config) => {
      const token =
        typeof window !== "undefined"
          ? localStorage.getItem("access_token")
          : null;

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // Response interceptor to handle token refresh and errors
  apiClient.interceptors.response.use(
    (response: AxiosResponse) => response,
    async (error) => {
      const originalRequest = error.config;

      // Handle 401 errors (unauthorized)
      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;

        try {
          // Try to refresh the token
          const refreshResponse = await apiClient.post("/auth/refresh");
          const { access_token } = refreshResponse.data;

          // Store the new token
          if (typeof window !== "undefined") {
            localStorage.setItem("access_token", access_token);
          }

          // Update the original request with new token
          originalRequest.headers.Authorization = `Bearer ${access_token}`;

          // Retry the original request
          return apiClient(originalRequest);
        } catch (refreshError) {
          // If refresh fails, clear tokens
          if (typeof window !== "undefined") {
            localStorage.removeItem("access_token");
            localStorage.removeItem("refresh_token");
            localStorage.removeItem("user");
          }

          // Redirect to login or handle as needed
          if (typeof window !== "undefined") {
            window.location.href = "/auth/signin";
          }

          return Promise.reject(refreshError);
        }
      }

      // Handle other errors
      const apiError: ApiError = {
        message:
          error.response?.data?.detail || error.message || "An error occurred",
        status: error.response?.status || 500,
        details: error.response?.data,
      };

      return Promise.reject(apiError);
    }
  );

  return apiClient;
};

// Export the configured API client
export const apiClient = createApiClient();

// Generic API methods
export const api = {
  get: <T = any>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> =>
    apiClient.get(url, config).then((response) => ({
      data: response.data,
      status: response.status,
    })),

  post: <T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> =>
    apiClient.post(url, data, config).then((response) => ({
      data: response.data,
      status: response.status,
    })),

  put: <T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> =>
    apiClient.put(url, data, config).then((response) => ({
      data: response.data,
      status: response.status,
    })),

  patch: <T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> =>
    apiClient.patch(url, data, config).then((response) => ({
      data: response.data,
      status: response.status,
    })),

  delete: <T = any>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> =>
    apiClient.delete(url, config).then((response) => ({
      data: response.data,
      status: response.status,
    })),
};

export default api;
