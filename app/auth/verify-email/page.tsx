"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { AuthButton } from "@/components/auth";
import { emailVerificationApi } from "@/lib/api/emailVerification";

interface ValidationErrors {
  code?: string;
  general?: string;
}

export default function VerifyEmailPage() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
    // Get email from localStorage
    const storedEmail = localStorage.getItem("passwordResetEmail");
    if (!storedEmail) {
      // If no email found, redirect back to reset password
      router.push("/auth/reset-password");
      return;
    }
    setEmail(storedEmail);
  }, [router]);

  const handleVerify = async () => {
    if (code.length !== 6) {
      setErrors({ code: "Please enter a 6-digit code" });
      return;
    }

    setErrors({});
    setIsVerifying(true);

    try {
      // Call the verify OTP API
      const response = await emailVerificationApi.verifyPasswordResetOtp({
        email: email,
        otp_code: code,
        purpose: "password_reset",
      });

      if (response.success) {
        // Store the verified OTP code for the next step
        localStorage.setItem("verifiedOTPCode", code);

        // If successful, redirect to new password page
        router.push("/auth/new-password");
      } else {
        setErrors({ general: response.message || "Invalid OTP code" });
      }
    } catch (error: any) {
      console.error("OTP verification error:", error);
      setErrors({
        general: error.message || "Invalid OTP code. Please try again.",
      });
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResendCode = async () => {
    setIsResending(true);
    setErrors({});

    try {
      // Call the resend OTP API
      const response = await emailVerificationApi.sendPasswordResetOtp({
        email: email,
      });

      if (response.success) {
        // Clear the current code
        setCode("");

        // Show success message (you could add a toast notification here)
        console.log("OTP resent successfully");
      } else {
        throw new Error(response.message || "Failed to resend OTP");
      }
    } catch (error: any) {
      console.error("Resend OTP error:", error);
      setErrors({
        general: error.message || "Failed to resend code. Please try again.",
      });
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-0 sm:p-4">
      <div className="w-full max-w-[1280px] h-[880px] bg-white rounded-none shadow-none overflow-hidden sm:rounded-2xl sm:shadow-2xl">
        <div className="flex h-full">
          {/* Left Column - Video Background */}
          <div className="hidden rounded-2xl lg:flex lg:w-1/2 h-full relative overflow-hidden">
            {/* Video Background */}
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src="/images/bg-video.mp4" type="video/mp4" />
            </video>

            {/* Content Overlay */}
            <div className="relative z-10 p-12 flex flex-col w-full">
              {/* Logo */}
              <div className="flex items-center mb-24">
                <Image
                  src="/images/AssistMind AI Logo.svg"
                  alt="logo"
                  width={100}
                  height={100}
                  className="w-auto h-12"
                />
              </div>

              {/* Slogan */}
              <div className="flex flex-col justify-center mb-10 items-center text-start text-white h-full">
                <p className="text-[46px] font-bold leading-tight mb-4">
                  Never Miss a Call. Never Lose a Lead. Powered <br />
                  by AI.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Verify Email Form */}
          <div className="w-full h-full p-4 lg:w-1/2 sm:p-8 lg:p-12 overflow-y-auto">
            {/* Mobile Logo */}
            <div className="flex items-center justify-center mt-20 mb-11 lg:hidden">
              <div className="flex items-center">
                <div>
                  <Image
                    src="/images/logo2.svg"
                    alt="logo"
                    width={100}
                    height={100}
                    className="w-[263px] h-[42px]"
                  />
                </div>
              </div>
            </div>

            {/* Header */}
            <div className="mb-10 text-center lg:text-left">
              <h1 className="text-2xl font-extrabold text-gray-900 mb-3 sm:text-3xl">
                Verify your Email
              </h1>
              <p className="text-gray-800 font-bold">
                We've sent a 6-digit verification code to {email}. <br />
                Please enter the code below to continue.
              </p>
            </div>

            {/* General Error Message */}
            {errors.general && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                <p className="text-red-600 text-sm">{errors.general}</p>
              </div>
            )}

            {/* Form */}
            <div className="space-y-6 sm:space-y-9">
              <div className="flex justify-center">
                <InputOTP maxLength={6} value={code} onChange={setCode}>
                  <InputOTPGroup className="flex gap-4">
                    <InputOTPSlot
                      index={0}
                      className="w-11 h-11 text-lg border border-gray-300 rounded-xl sm:w-16 sm:h-16"
                    />
                    <InputOTPSlot
                      index={1}
                      className="w-11 h-11 text-lg border border-gray-300 rounded-xl sm:w-16 sm:h-16"
                    />
                    <InputOTPSlot
                      index={2}
                      className="w-11 h-11 text-lg border border-gray-300 rounded-xl sm:w-16 sm:h-16"
                    />
                    <InputOTPSlot
                      index={3}
                      className="w-11 h-11 text-lg border border-gray-300 rounded-xl sm:w-16 sm:h-16"
                    />
                    <InputOTPSlot
                      index={4}
                      className="w-11 h-11 text-lg border border-gray-300 rounded-xl sm:w-16 sm:h-16"
                    />
                    <InputOTPSlot
                      index={5}
                      className="w-11 h-11 text-lg border border-gray-300 rounded-xl sm:w-16 sm:h-16"
                    />
                  </InputOTPGroup>
                </InputOTP>
              </div>

              {errors.code && (
                <p className="text-red-600 text-sm text-center font-manrope">
                  {errors.code}
                </p>
              )}

              <div className="text-base">
                <span className="text-gray-800 font-medium">
                  Didn't receive your code?{" "}
                </span>
                <button
                  onClick={handleResendCode}
                  disabled={isResending}
                  className="pl-2 text-[#4A48FF] text-base font-medium disabled:text-gray-400 disabled:cursor-not-allowed"
                >
                  {isResending ? "Sending..." : "Resend code"}
                </button>
              </div>

              <AuthButton
                onClick={handleVerify}
                disabled={code.length !== 6 || isVerifying}
              >
                {isVerifying ? "Verifying..." : "Verify & Continue"}
              </AuthButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
