import { api } from "../../api/client";
import {
  SignupStep1Data,
  SignupStep3Data,
} from "@/lib/store/slices/signupSlice";

export interface SignupStep1Response {
  message: string;
  session_id: string;
}

export interface SignupStep3Response {
  message: string;
}

export interface CompleteSignupResponse {
  message: string;
  user: any;
  access_token: string;
  token_type: string;
}

export interface CreateSubscriptionRequest {
  plan_id: string;
  payment_method_id: string;
}

export interface CreateSubscriptionResponse {
  subscription_id: string;
  customer_id: string;
  status: string;
  current_period_end: string;
  trial_end: string | null;
}

export const signupApiService = {
  // Save step 1 data (agent setup)
  saveStep1: async (data: SignupStep1Data): Promise<SignupStep1Response> => {
    const response = await api.post<SignupStep1Response>("/signup/step1", data);
    return response.data;
  },

  // Save step 3 data (personal info)
  saveStep3: async (
    data: SignupStep3Data,
    sessionId: string
  ): Promise<SignupStep3Response> => {
    const response = await api.post<SignupStep3Response>(
      "/signup/step3",
      data,
      {
        params: { session_id: sessionId },
      }
    );
    return response.data;
  },

  // Complete signup process
  completeSignup: async (
    sessionId: string
  ): Promise<CompleteSignupResponse> => {
    const response = await api.post<CompleteSignupResponse>(
      "/signup/complete",
      null,
      {
        params: { session_id: sessionId },
      }
    );
    return response.data;
  },

  // Get subscription plans
  getSubscriptionPlans: async () => {
    const response = await api.get("/signup/plans");
    return response.data;
  },

  // Create Stripe subscription (requires authentication)
  createSubscription: async (
    data: CreateSubscriptionRequest,
    authToken: string
  ): Promise<CreateSubscriptionResponse> => {
    const response = await api.post<CreateSubscriptionResponse>(
      "/signup/create-subscription",
      data,
      {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      }
    );
    return response.data;
  },
};

// Export individual functions for backward compatibility
export const {
  saveStep1,
  saveStep3,
  completeSignup,
  getSubscriptionPlans,
  createSubscription,
} = signupApiService;

// Export the default instance
export default signupApiService;
