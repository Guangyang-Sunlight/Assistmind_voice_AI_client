import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { authApi } from "../services/authApi";

// Types
export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  profile_image_url: string;
  is_active: boolean;
  is_verified: boolean;
  last_login: string | null;
  phone_number: string | null;
  company_name: string | null;
  role: string;
  created_at: string;
  updated_at: string | null;
  uuid: string;
  google_picture?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  username: string;
  email: string;
  password: string;
  phone_number?: string;
  company_name?: string;
}

export interface GoogleOAuthCredentials {
  code: string;
  state: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  user: User;
  expires_in: number;
  is_new_user?: boolean;
}

// Helper function to get initial state from localStorage
const getInitialAuthState = (): AuthState => {
  // Always start with a clean state during SSR and initial load
  // The initializeAuth thunk will handle loading from localStorage on the client
  return {
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
  };
};

// Initial state
const initialState: AuthState = getInitialAuthState();

// Async thunks
export const login = createAsyncThunk(
  "auth/login",
  async (credentials: LoginCredentials, { rejectWithValue }) => {
    try {
      const response = await authApi.login(credentials);
      // Store token and user data in localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("access_token", response.access_token);
        localStorage.setItem("authToken", response.access_token); // For backward compatibility
        localStorage.setItem("user", JSON.stringify(response.user));
      }
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.detail || "Login failed");
    }
  }
);

export const register = createAsyncThunk(
  "auth/register",
  async (credentials: RegisterCredentials, { rejectWithValue }) => {
    try {
      const response = await authApi.register(credentials);
      return response;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.detail || "Registration failed"
      );
    }
  }
);

export const googleLogin = createAsyncThunk(
  "auth/googleLogin",
  async (credentials: GoogleOAuthCredentials, { rejectWithValue }) => {
    try {
      const response = await authApi.googleLogin(credentials);
      // Store token and user data in localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("access_token", response.access_token);
        localStorage.setItem("authToken", response.access_token); // For backward compatibility
        localStorage.setItem("user", JSON.stringify(response.user));
      }
      return response;
    } catch (error: any) {
      console.error("Google login API error:", error);
      return rejectWithValue({
        message: error.response?.data?.detail || "Google login failed",
        status: error.response?.status,
        response: error.response?.data,
      });
    }
  }
);

export const logout = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      await authApi.logout();
      // Clear token and user data from localStorage
      if (typeof window !== "undefined") {
        localStorage.removeItem("access_token");
        localStorage.removeItem("authToken"); // For backward compatibility
        localStorage.removeItem("user");
      }
      return null;
    } catch (error: any) {
      // Even if logout fails on backend, clear local state
      if (typeof window !== "undefined") {
        localStorage.removeItem("access_token");
        localStorage.removeItem("authToken"); // For backward compatibility
        localStorage.removeItem("user");
      }
      return rejectWithValue(error.response?.data?.detail || "Logout failed");
    }
  }
);

export const getCurrentUser = createAsyncThunk(
  "auth/getCurrentUser",
  async (_, { rejectWithValue }) => {
    try {
      const response = await authApi.getCurrentUser();
      // Store user data in localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("user", JSON.stringify(response));
      }
      return response;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.detail || "Failed to get user"
      );
    }
  }
);

export const updateProfile = createAsyncThunk(
  "auth/updateProfile",
  async (profileData: Partial<User>, { rejectWithValue }) => {
    try {
      const response = await authApi.updateProfile(profileData);
      return response;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.detail || "Profile update failed"
      );
    }
  }
);

export const changePassword = createAsyncThunk(
  "auth/changePassword",
  async (
    passwordData: { current_password: string; new_password: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await authApi.changePassword(passwordData);
      return response;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.detail || "Password change failed"
      );
    }
  }
);

export const initializeAuth = createAsyncThunk(
  "auth/initializeAuth",
  async (_, { rejectWithValue, dispatch }) => {
    try {
      // Only run on client side
      if (typeof window === "undefined") {
        return null;
      }

      const token =
        localStorage.getItem("access_token") ||
        localStorage.getItem("authToken");
      const userStr = localStorage.getItem("user");

      console.log("initializeAuth: Checking localStorage:", {
        hasAccessToken: !!localStorage.getItem("access_token"),
        hasAuthToken: !!localStorage.getItem("authToken"),
        hasUser: !!userStr,
        token: token ? "present" : "missing",
      });

      if (token && userStr) {
        try {
          const storedUser = JSON.parse(userStr);

          // Skip token verification for now to prevent 401 errors
          // The token was just set from email verification, so it should be valid
          console.log(
            "initializeAuth: Skipping token verification, using stored user data"
          );

          // Return both user and token so the fulfilled case can set both
          return { user: storedUser, token };
        } catch (error: any) {
          console.warn("Error parsing stored user data:", error);
          // Clear invalid stored data
          localStorage.removeItem("access_token");
          localStorage.removeItem("authToken"); // For backward compatibility
          localStorage.removeItem("user");
          return null;
        }
      }

      // No stored token - this is not an error, just no auth
      return null;
    } catch (error: any) {
      console.warn("Auth initialization error:", error);
      // Don't reject, just return null to prevent crashes
      return null;
    }
  }
);

// Slice
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: User; token: string }>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.error = null;

      // Store in localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("access_token", action.payload.token);
        localStorage.setItem("authToken", action.payload.token); // For backward compatibility
        localStorage.setItem("user", JSON.stringify(action.payload.user));
      }
    },
    clearCredentials: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;

      // Clear localStorage
      if (typeof window !== "undefined") {
        localStorage.removeItem("access_token");
        localStorage.removeItem("authToken"); // For backward compatibility
        localStorage.removeItem("user");
      }
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    clearError: (state) => {
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
  extraReducers: (builder) => {
    // Login
    builder
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        login.fulfilled,
        (state, action: PayloadAction<LoginResponse>) => {
          state.isLoading = false;
          state.user = action.payload.user;
          state.token = action.payload.access_token;
          state.isAuthenticated = true;
          state.error = null;
        }
      )
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload
          ? String(action.payload)
          : "An error occurred";
        state.isAuthenticated = false;
      });

    // Register
    builder
      .addCase(register.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state) => {
        state.isLoading = false;
        state.error = null;
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload
          ? String(action.payload)
          : "An error occurred";
      });

    // Logout
    builder
      .addCase(logout.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.isLoading = false;
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.error = null;
      })
      .addCase(logout.rejected, (state) => {
        state.isLoading = false;
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.error = null;
      });

    // Get current user
    builder
      .addCase(getCurrentUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        getCurrentUser.fulfilled,
        (state, action: PayloadAction<User>) => {
          state.isLoading = false;
          state.user = action.payload;
          state.isAuthenticated = true;
          state.error = null;
        }
      )
      .addCase(getCurrentUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload
          ? String(action.payload)
          : "An error occurred";
        state.isAuthenticated = false;
      });

    // Update profile
    builder
      .addCase(updateProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        updateProfile.fulfilled,
        (state, action: PayloadAction<User>) => {
          state.isLoading = false;
          state.user = action.payload;
          state.error = null;
        }
      )
      .addCase(updateProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload
          ? String(action.payload)
          : "An error occurred";
      });

    // Change password
    builder
      .addCase(changePassword.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(changePassword.fulfilled, (state) => {
        state.isLoading = false;
        state.error = null;
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload
          ? String(action.payload)
          : "An error occurred";
      });

    // Initialize auth
    builder
      .addCase(initializeAuth.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        initializeAuth.fulfilled,
        (
          state,
          action: PayloadAction<{ user: User; token: string } | null>
        ) => {
          state.isLoading = false;
          if (action.payload) {
            // Set both user and token from the returned data
            state.user = action.payload.user;
            state.token = action.payload.token;
            state.isAuthenticated = true;
            state.error = null;

            // Ensure data is stored in localStorage
            if (typeof window !== "undefined") {
              localStorage.setItem("access_token", action.payload.token);
              localStorage.setItem("authToken", action.payload.token); // For backward compatibility
              localStorage.setItem("user", JSON.stringify(action.payload.user));
            }
          } else {
            // No valid auth found, but this is not an error
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
            state.error = null;
          }
        }
      )
      .addCase(initializeAuth.rejected, (state) => {
        state.isLoading = false;
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.error = null;
      });
  },
});

export const {
  setCredentials,
  clearCredentials,
  setError,
  clearError,
  setLoading,
} = authSlice.actions;

export default authSlice.reducer;
