import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import signupApi from "../services/signupApi";

// Types
export interface SignupStep1Data {
  agent_name: string;
  voice_tone: string;
  business_name_lookup: string;
}

export interface SignupStep3Data {
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  password: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  currency: string;
  interval: string;
  features: string[];
  trial_days: number;
  max_agents: number;
  max_calls_per_month: number;
}

export interface SignupState {
  step1: SignupStep1Data | null;
  step3: SignupStep3Data | null;
  plans: SubscriptionPlan[];
  selectedPlan: SubscriptionPlan | null;
  isLoading: boolean;
  error: string | null;
  isCompleted: boolean;
}

// Initial state
const initialState: SignupState = {
  step1: null,
  step3: null,
  plans: [],
  selectedPlan: null,
  isLoading: false,
  error: null,
  isCompleted: false,
};

// Async thunks
export const saveStep1 = createAsyncThunk(
  "signup/saveStep1",
  async (step1Data: SignupStep1Data, { rejectWithValue }) => {
    try {
      const response = await signupApi.saveStep1(step1Data);
      return response;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.detail || "Failed to save step 1"
      );
    }
  }
);

export const saveStep3 = createAsyncThunk(
  "signup/saveStep3",
  async (
    { step3Data, sessionId }: { step3Data: SignupStep3Data; sessionId: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await signupApi.saveStep3(step3Data, sessionId);
      return response;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.detail || "Failed to save step 3"
      );
    }
  }
);

export const completeSignup = createAsyncThunk(
  "signup/completeSignup",
  async (sessionId: string, { rejectWithValue }) => {
    try {
      console.log("Redux completeSignup: Starting with sessionId:", sessionId);
      const response = await signupApi.completeSignup(sessionId);
      console.log("Redux completeSignup: API response:", response);
      return response;
    } catch (error: any) {
      console.error("Redux completeSignup: Error:", error);
      return rejectWithValue(
        error.response?.data?.detail || "Failed to complete signup"
      );
    }
  }
);

export const getSubscriptionPlans = createAsyncThunk(
  "signup/getSubscriptionPlans",
  async (_, { rejectWithValue }) => {
    try {
      const response = await signupApi.getSubscriptionPlans();
      return response;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.detail || "Failed to get plans"
      );
    }
  }
);

// Slice
const signupSlice = createSlice({
  name: "signup",
  initialState,
  reducers: {
    setStep1Data: (state, action: PayloadAction<SignupStep1Data>) => {
      state.step1 = action.payload;
      state.error = null;
    },
    setStep3Data: (state, action: PayloadAction<SignupStep3Data>) => {
      state.step3 = action.payload;
      state.error = null;
    },
    selectPlan: (state, action: PayloadAction<SubscriptionPlan>) => {
      state.selectedPlan = action.payload;
      state.error = null;
    },
    clearSignupData: (state) => {
      state.step1 = null;
      state.step3 = null;
      state.selectedPlan = null;
      state.error = null;
      state.isCompleted = false;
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
    // Save Step 1
    builder
      .addCase(saveStep1.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(saveStep1.fulfilled, (state) => {
        state.isLoading = false;
        state.error = null;
      })
      .addCase(saveStep1.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload
          ? String(action.payload)
          : "An error occurred";
      });

    // Save Step 3
    builder
      .addCase(saveStep3.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(saveStep3.fulfilled, (state) => {
        state.isLoading = false;
        state.error = null;
      })
      .addCase(saveStep3.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload
          ? String(action.payload)
          : "An error occurred";
      });

    // Complete Signup
    builder
      .addCase(completeSignup.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(completeSignup.fulfilled, (state) => {
        state.isLoading = false;
        state.error = null;
        state.isCompleted = true;
      })
      .addCase(completeSignup.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload
          ? String(action.payload)
          : "An error occurred";
      });

    // Get Subscription Plans
    builder
      .addCase(getSubscriptionPlans.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getSubscriptionPlans.fulfilled, (state, action) => {
        state.isLoading = false;
        state.plans = action.payload;
        state.error = null;
      })
      .addCase(getSubscriptionPlans.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload
          ? String(action.payload)
          : "An error occurred";
      });
  },
});

export const {
  setStep1Data,
  setStep3Data,
  selectPlan,
  clearSignupData,
  setError,
  clearError,
  setLoading,
} = signupSlice.actions;

export default signupSlice.reducer;
