import { api } from "../../api/client";
import {
  LoginCredentials,
  RegisterCredentials,
  LoginResponse,
  User,
} from "../slices/authSlice";

// Auth API methods
export const authApi = {
  // Login
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    const response = await api.post("/auth/login", credentials);
    return response.data;
  },

  // Register
  register: async (credentials: RegisterCredentials): Promise<User> => {
    const response = await api.post("/auth/register", credentials);
    return response.data;
  },

  // Google OAuth Login
  googleLogin: async (credentials: {
    code: string;
    state: string;
  }): Promise<LoginResponse> => {
    const response = await api.post("/auth/google/callback", credentials, {
      timeout: 60000, // 60 second timeout for Google OAuth processing
    });
    return response.data;
  },

  // Get Google OAuth URL
  getGoogleAuthUrl: async (): Promise<{ auth_url: string; state: string }> => {
    const response = await api.get("/auth/google/login");
    return response.data;
  },

  // Logout
  logout: async (): Promise<{ message: string }> => {
    const response = await api.post("/auth/logout");
    return response.data;
  },

  // Get current user
  getCurrentUser: async (): Promise<User> => {
    const response = await api.get("/auth/me");
    return response.data;
  },

  // Update profile
  updateProfile: async (profileData: Partial<User>): Promise<User> => {
    const response = await api.patch("/auth/profile", profileData);
    return response.data;
  },

  // Change password
  changePassword: async (passwordData: {
    current_password: string;
    new_password: string;
  }): Promise<{ message: string }> => {
    const response = await api.post("/auth/change-password", passwordData);
    return response.data;
  },

  // Forgot password
  forgotPassword: async (email: string): Promise<{ message: string }> => {
    const response = await api.post("/auth/forgot-password", { email });
    return response.data;
  },

  // Reset password
  resetPassword: async (resetData: {
    token: string;
    new_password: string;
  }): Promise<{ message: string }> => {
    const response = await api.post("/auth/reset-password", resetData);
    return response.data;
  },

  // Refresh token
  refreshToken: async (): Promise<{
    access_token: string;
    token_type: string;
  }> => {
    const response = await api.post("/auth/refresh");
    return response.data;
  },
};

export default authApi;
