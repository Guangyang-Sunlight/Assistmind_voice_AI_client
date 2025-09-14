"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

import { FormField, AuthButton } from "@/components/auth";
import { emailVerificationApi } from "@/lib/api/emailVerification";

interface ValidationErrors {
  email?: string;
  general?: string;
}

export default function ResetPasswordPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validation functions
  const validateEmail = (email: string): string | undefined => {
    if (!email.trim()) {
      return "Email is required";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return "Please enter a valid email address";
    }

    return undefined;
  };

  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};

    const emailError = validateEmail(email);
    if (emailError) {
      newErrors.email = emailError;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    // Clear email error when user starts typing
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: undefined }));
    }
  };

  const handleSendLink = async () => {
    // Clear previous errors
    setErrors({});

    // Validate form
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Call the password reset OTP API
      const response = await emailVerificationApi.sendPasswordResetOtp({
        email: email,
      });

      if (response.success) {
        // Store email in localStorage for the next step
        localStorage.setItem("passwordResetEmail", email);

        // If successful, redirect to verify email page
        router.push("/auth/verify-email");
      } else {
        throw new Error(response.message || "Failed to send OTP");
      }
    } catch (error: any) {
      console.error("Password reset error:", error);
      setErrors({
        general:
          error.message || "Failed to send reset link. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-0 sm:p-4">
      <div className="w-full max-w-[1280px] h-[880px] bg-white rounded-none shadow-none overflow-hidden sm:rounded-2xl sm:shadow-2xl">
        <div className="flex h-full pb-14">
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

          {/* Right Column - Reset Password Form */}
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
                Reset Your Password
              </h1>
              <p className="text-gray-800 font-medium">
                Don't worry, we'll help you get back in.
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
              <div>
                <FormField
                  id="email"
                  label="Email Address"
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={handleEmailChange}
                  required
                />
                {errors.email && (
                  <p className="text-red-600 text-sm mt-2 font-manrope">
                    {errors.email}
                  </p>
                )}
              </div>

              <AuthButton onClick={handleSendLink} disabled={isSubmitting}>
                {isSubmitting ? "Sending Link..." : "Send Link"}
              </AuthButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
