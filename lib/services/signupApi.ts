import { api } from "../api/client";
import { SignupStep1Data, SignupStep3Data } from "../store/slices/signupSlice";

// Types for API responses
interface StepResponse {
  message: string;
}

interface UserResponse {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  agent_name: string;
  voice_tone: string;
  business_name_lookup: string;
  subscription_status: string;
  trial_ends_at: string;
  created_at: string;
  updated_at: string;
}

interface PlanResponse {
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

export const signupApi = {
  /**
   * Save step 1 data (agent setup)
   */
  async saveStep1(data: SignupStep1Data): Promise<StepResponse> {
    const response = await api.post<StepResponse>("/signup/step1", data);
    return response.data;
  },

  /**
   * Save step 3 data (personal information)
   */
  async saveStep3(data: SignupStep3Data): Promise<StepResponse> {
    const response = await api.post<StepResponse>("/signup/step3", data);
    return response.data;
  },

  /**
   * Complete signup and create user account
   */
  async completeSignup(data: {
    step1: SignupStep1Data;
    step3: SignupStep3Data;
  }): Promise<UserResponse> {
    const response = await api.post<UserResponse>("/signup/complete", data);
    return response.data;
  },

  /**
   * Get available subscription plans
   */
  async getSubscriptionPlans(): Promise<PlanResponse[]> {
    const response = await api.get<PlanResponse[]>("/signup/plans");
    return response.data;
  },
};
