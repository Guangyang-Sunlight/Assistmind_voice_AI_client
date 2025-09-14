import { api } from "./client";

// Types for email verification
export interface VerifyEmailRequest {
  token: string;
}

export interface VerifyEmailResponse {
  success: boolean;
  message: string;
  data?: {
    access_token?: string;
    user?: any;
  };
}

export interface SendVerificationRequest {
  email: string;
}

export interface SendVerificationResponse {
  success: boolean;
  message: string;
}

export interface VerifyPasswordResetOtpRequest {
  email: string;
  otp_code: string;
  purpose: "password_reset";
}

export interface VerifyPasswordResetOtpResponse {
  success: boolean;
  message: string;
}

export interface ResetPasswordOtpRequest {
  email: string;
}

export interface ResetPasswordOtpResponse {
  success: boolean;
  message: string;
}

export interface SetNewPasswordRequest {
  token: string;
  new_password: string;
}

export interface SetNewPasswordResponse {
  success: boolean;
  message: string;
}

// Email verification API methods
export const emailVerificationApi = {
  /**
   * Verify email with token
   */
  verifyEmail: async (
    data: VerifyEmailRequest
  ): Promise<VerifyEmailResponse> => {
    const response = await api.post<VerifyEmailResponse>(
      "/auth/email/verify",
      data
    );
    return response.data;
  },

  /**
   * Send verification email
   */
  sendVerification: async (
    data: SendVerificationRequest
  ): Promise<SendVerificationResponse> => {
    const response = await api.post<SendVerificationResponse>(
      "/auth/email/send-verification",
      data
    );
    return response.data;
  },

  /**
   * Verify password reset OTP
   */
  verifyPasswordResetOtp: async (
    data: VerifyPasswordResetOtpRequest
  ): Promise<VerifyPasswordResetOtpResponse> => {
    const response = await api.post<VerifyPasswordResetOtpResponse>(
      "/auth/email/verify-password-reset-otp",
      data
    );
    return response.data;
  },

  /**
   * Send password reset OTP
   */
  sendPasswordResetOtp: async (
    data: ResetPasswordOtpRequest
  ): Promise<ResetPasswordOtpResponse> => {
    const response = await api.post<ResetPasswordOtpResponse>(
      "/auth/email/reset-password-otp",
      data
    );
    return response.data;
  },

  /**
   * Set new password
   */
  setNewPassword: async (
    data: SetNewPasswordRequest
  ): Promise<SetNewPasswordResponse> => {
    const response = await api.post<SetNewPasswordResponse>(
      "/auth/email/set-new-password",
      data
    );
    return response.data;
  },
};

export default emailVerificationApi;
