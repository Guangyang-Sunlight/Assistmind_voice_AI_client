// Centralized API exports
export { api, apiClient } from "./client";
export { emailVerificationApi } from "./emailVerification";
export { authApi } from "../store/services/authApi";
export { signupApi, signupApiService } from "../store/services/signupApi";

// Re-export types
export type { ApiResponse, ApiError } from "./client";
export type {
  VerifyEmailRequest,
  VerifyEmailResponse,
  SendVerificationRequest,
  SendVerificationResponse,
  VerifyPasswordResetOtpRequest,
  VerifyPasswordResetOtpResponse,
  ResetPasswordOtpRequest,
  ResetPasswordOtpResponse,
  SetNewPasswordRequest,
  SetNewPasswordResponse,
} from "./emailVerification";
