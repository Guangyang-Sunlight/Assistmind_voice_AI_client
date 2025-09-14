import { useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import {
  setStep1Data,
  setStep3Data,
  selectPlan,
  clearSignupData,
  setError,
  clearError,
  setLoading,
  getSubscriptionPlans,
  completeSignup,
} from "@/lib/store/slices/signupSlice";
import { setCredentials } from "@/lib/store/slices/authSlice";
import {
  SignupStep1Data,
  SignupStep3Data,
  SubscriptionPlan,
} from "@/lib/store/slices/signupSlice";
import { signupApiService } from "@/lib/store/services/signupApi";

export interface SignupCompleteResponse {
  message: string;
  user: any;
  access_token: string;
  token_type: string;
  requires_verification?: boolean;
  verification_sent?: boolean;
}

export const useSignup = () => {
  const dispatch = useAppDispatch();
  const { step1, step3, plans, selectedPlan, isLoading, error, isCompleted } =
    useAppSelector((state) => state.signup);
  const { token: reduxToken } = useAppSelector((state: any) => state.auth);

  // Store session ID for backend communication (persisted in localStorage)
  const [sessionId, setSessionId] = useState<string | null>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("signupSessionId");
    }
    return null;
  });
  // Store authentication token after signup completion
  const [authToken, setAuthToken] = useState<string | null>(() => {
    if (typeof window !== "undefined") {
      // Check both token keys for backward compatibility
      return (
        localStorage.getItem("access_token") ||
        localStorage.getItem("authToken")
      );
    }
    return null;
  });

  // Sync authToken state with localStorage
  useEffect(() => {
    // Check both token keys for backward compatibility
    const storedToken =
      localStorage.getItem("access_token") || localStorage.getItem("authToken");
    if (storedToken && storedToken !== authToken) {
      console.log("Syncing authToken state with localStorage:", storedToken);
      setAuthToken(storedToken);
    }
  }, [authToken]);

  const saveAgentSetup = async (data: SignupStep1Data) => {
    try {
      dispatch(setLoading(true));

      // Save to backend first
      const response = await signupApiService.saveStep1(data);

      console.log("response", response);

      if (response.session_id) {
        setSessionId(response.session_id);
        // Save session ID to localStorage for persistence
        localStorage.setItem("signupSessionId", response.session_id);
        console.log("Session ID saved to localStorage:", response.session_id);
      }

      // Then save to Redux for UI state
      dispatch(setStep1Data(data));

      return { success: true };
    } catch (error) {
      const errorMessage = error ? String(error) : "An error occurred";
      dispatch(setError(errorMessage));
      return { success: false, error: errorMessage };
    } finally {
      dispatch(setLoading(false));
    }
  };

  const savePersonalInfo = async (
    data: SignupStep3Data
  ): Promise<{
    success: boolean;
    error?: string;
    requires_verification?: boolean;
    verification_sent?: boolean;
  }> => {
    try {
      dispatch(setLoading(true));

      // Debug logging
      console.log("Current sessionId:", sessionId);
      console.log(
        "localStorage signupSessionId:",
        localStorage.getItem("signupSessionId")
      );

      if (!sessionId) {
        throw new Error("No active signup session. Please start over.");
      }

      // Save to backend first
      await signupApiService.saveStep3(data, sessionId);

      // Then save to Redux for UI state
      dispatch(setStep3Data(data));

      // Complete signup using Redux action
      const result = await dispatch(completeSignup(sessionId)).unwrap();

      // Store the authentication token in Redux auth store
      if (result.access_token) {
        console.log(
          "savePersonalInfo: Storing auth token in Redux:",
          result.access_token
        );
        // Update Redux auth state
        dispatch(
          setCredentials({
            user: result.user,
            token: result.access_token,
          })
        );
        // Also update local state for backward compatibility
        setAuthToken(result.access_token);
        localStorage.setItem("authToken", result.access_token);
        // Store with the key that Redux auth store expects
        localStorage.setItem("access_token", result.access_token);
      }

      // Clear session ID after successful signup
      setSessionId(null);
      localStorage.removeItem("signupSessionId");

      return {
        success: true,
        requires_verification: (result as any).requires_verification || false,
        verification_sent: (result as any).verification_sent || false,
      };
    } catch (error) {
      const errorMessage = error ? String(error) : "An error occurred";
      dispatch(setError(errorMessage));
      return { success: false, error: errorMessage };
    } finally {
      dispatch(setLoading(false));
    }
  };

  const finishSignup = async (): Promise<{
    success: boolean;
    data?: SignupCompleteResponse;
    error?: string;
    requires_verification?: boolean;
    verification_sent?: boolean;
  }> => {
    if (!step1 || !step3) {
      return { success: false, error: "Missing signup data" };
    }

    if (!sessionId) {
      return {
        success: false,
        error: "No active signup session. Please start over.",
      };
    }

    try {
      dispatch(setLoading(true));

      // Complete signup using Redux action
      const result = await dispatch(completeSignup(sessionId)).unwrap();

      // Store the authentication token in Redux auth store
      if (result.access_token) {
        console.log(
          "finishSignup: Storing auth token in Redux:",
          result.access_token
        );

        // Update Redux auth state
        dispatch(
          setCredentials({
            user: result.user,
            token: result.access_token,
          })
        );

        // Also update local state for backward compatibility
        setAuthToken(result.access_token);
        localStorage.setItem("authToken", result.access_token);
        // Store with the key that Redux auth store expects
        localStorage.setItem("access_token", result.access_token);

        console.log("finishSignup: Auth token stored successfully in Redux");
      } else {
        console.error(
          "finishSignup: No access token received from signup completion"
        );
      }

      // Clear session ID after successful signup
      setSessionId(null);
      localStorage.removeItem("signupSessionId");

      return {
        success: true,
        data: result,
        requires_verification: (result as any).requires_verification || false,
        verification_sent: (result as any).verification_sent || false,
      };
    } catch (error) {
      const errorMessage = error ? String(error) : "An error occurred";

      // If it's a session error, clear the session
      if (
        errorMessage.includes("session") ||
        errorMessage.includes("404") ||
        errorMessage.includes("500")
      ) {
        clearSignupSession();
      }

      dispatch(setError(errorMessage));
      return { success: false, error: errorMessage };
    } finally {
      dispatch(setLoading(false));
    }
  };

  const loadSubscriptionPlans = async () => {
    try {
      await dispatch(getSubscriptionPlans()).unwrap();
      return { success: true };
    } catch (error) {
      const errorMessage = error ? String(error) : "An error occurred";
      dispatch(setError(errorMessage));
      return { success: false, error: errorMessage };
    }
  };

  const selectSubscriptionPlan = (plan: SubscriptionPlan) => {
    dispatch(selectPlan(plan));
  };

  const createStripeSubscription = async (
    planId: string,
    paymentMethodId: string
  ) => {
    try {
      dispatch(setLoading(true));

      // Get token from Redux auth state (more reliable than local state)
      const tokenToUse = reduxToken || authToken;

      // Check if we have an auth token
      if (!tokenToUse) {
        throw new Error(
          "User not authenticated. Please complete signup first."
        );
      }

      console.log(
        "createStripeSubscription: Using token:",
        tokenToUse ? "present" : "missing"
      );

      const subscription = await signupApiService.createSubscription(
        {
          plan_id: planId,
          payment_method_id: paymentMethodId,
        },
        tokenToUse
      );

      return { success: true, subscription };
    } catch (error) {
      const errorMessage = error ? String(error) : "An error occurred";
      dispatch(setError(errorMessage));
      return { success: false, error: errorMessage };
    } finally {
      dispatch(setLoading(false));
    }
  };

  const clearSignup = () => {
    dispatch(clearSignupData());
    setSessionId(null);
    setAuthToken(null);
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    localStorage.removeItem("signupSessionId");
  };

  const clearSignupSession = () => {
    setSessionId(null);
    localStorage.removeItem("signupSessionId");
  };

  const clearErrorState = () => {
    dispatch(clearError());
  };

  const setLoadingState = (loading: boolean) => {
    dispatch(setLoading(loading));
  };

  const setErrorState = (errorMessage: string) => {
    dispatch(setError(errorMessage));
  };

  // Check if user is authenticated
  const isAuthenticated = () => {
    // Always check localStorage first, then fall back to state
    const localStorageToken = localStorage.getItem("authToken");
    const hasToken = !!localStorageToken || !!authToken;

    console.log("isAuthenticated called:", {
      authToken,
      localStorageToken,
      hasToken,
    });

    return hasToken;
  };

  // Get stored auth token
  const getAuthToken = () => {
    // Always check localStorage first, then fall back to state
    const localStorageToken = localStorage.getItem("authToken");
    const token = localStorageToken || authToken;

    console.log("getAuthToken called:", {
      authToken,
      localStorageToken,
      returnedToken: token,
    });

    return token;
  };

  return {
    // State
    step1,
    step3,
    plans,
    selectedPlan,
    isLoading,
    error,
    isCompleted,
    sessionId,
    authToken,

    // Actions
    saveAgentSetup,
    savePersonalInfo,
    finishSignup,
    loadSubscriptionPlans,
    selectSubscriptionPlan,
    createStripeSubscription,
    clearSignup,
    clearSignupSession,
    clearErrorState,
    setLoadingState,
    setErrorState,

    // Authentication helpers
    isAuthenticated,
    getAuthToken,

    // Computed values
    canProceedToAccount: !!step1,
    canProceedToCheckout: !!step1 && !!step3,
    isSignupComplete: isCompleted,
  };
};
