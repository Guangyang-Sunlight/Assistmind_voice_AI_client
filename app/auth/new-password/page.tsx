"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Eye, EyeOff } from "lucide-react";

import { AuthButton } from "@/components/auth";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { emailVerificationApi } from "@/lib/api/emailVerification";

interface ValidationErrors {
  password?: string;
  confirmPassword?: string;
  general?: string;
}

export default function NewPasswordPage() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [email, setEmail] = useState("");
  const [otpCode, setOtpCode] = useState("");

  useEffect(() => {
    // Get email and OTP code from localStorage
    const storedEmail = localStorage.getItem("passwordResetEmail");
    const storedOTP = localStorage.getItem("verifiedOTPCode");

    if (!storedEmail || !storedOTP) {
      // If no email or OTP found, redirect back to reset password
      router.push("/auth/reset-password");
      return;
    }

    setEmail(storedEmail);
    setOtpCode(storedOTP);
  }, [router]);

  // Validation functions
  const validatePassword = (password: string): string | undefined => {
    if (!password.trim()) {
      return "Password is required";
    }

    if (password.length < 8) {
      return "Password must be at least 8 characters long";
    }

    // Check for at least one uppercase letter
    if (!/[A-Z]/.test(password)) {
      return "Password must contain at least one uppercase letter";
    }

    // Check for at least one lowercase letter
    if (!/[a-z]/.test(password)) {
      return "Password must contain at least one lowercase letter";
    }

    // Check for at least one number
    if (!/\d/.test(password)) {
      return "Password must contain at least one number";
    }

    return undefined;
  };

  const validateConfirmPassword = (
    confirmPassword: string
  ): string | undefined => {
    if (!confirmPassword.trim()) {
      return "Please confirm your password";
    }

    if (password !== confirmPassword) {
      return "Passwords don't match";
    }

    return undefined;
  };

  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};

    const passwordError = validatePassword(password);
    if (passwordError) {
      newErrors.password = passwordError;
    }

    const confirmPasswordError = validateConfirmPassword(confirmPassword);
    if (confirmPasswordError) {
      newErrors.confirmPassword = confirmPasswordError;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    // Clear password error when user starts typing
    if (errors.password) {
      setErrors((prev) => ({ ...prev, password: undefined }));
    }
    // Clear confirm password error if passwords now match
    if (errors.confirmPassword && value === confirmPassword) {
      setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
    }
  };

  const handleConfirmPasswordChange = (value: string) => {
    setConfirmPassword(value);
    // Clear confirm password error when user starts typing
    if (errors.confirmPassword) {
      setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
    }
  };

  const handleResetPassword = async () => {
    // Clear previous errors
    setErrors({});

    // Validate form
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Call the set new password API
      const response = await emailVerificationApi.setNewPassword({
        token: otpCode, // Using OTP code as token
        new_password: password,
      });

      if (response.success) {
        // Clear localStorage data
        localStorage.removeItem("passwordResetEmail");
        localStorage.removeItem("verifiedOTPCode");

        // If successful, redirect to success page
        router.push("/auth/password-updated");
      } else {
        throw new Error(response.message || "Failed to reset password");
      }
    } catch (error: any) {
      console.error("Password reset error:", error);
      setErrors({
        general: error.message || "Password reset failed. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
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

          {/* Right Column - New Password Form */}
          <div className="w-full h-full p-4 pb-14 lg:w-1/2 sm:p-8 lg:p-12 overflow-y-auto">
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
                Choose a new password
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
              <div className="space-y-2">
                <Label
                  htmlFor="password"
                  className="text-base font-bold text-gray-900 mb-3 block font-manrope"
                >
                  Choose a new Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => handlePasswordChange(e.target.value)}
                    className={`w-full h-14 border rounded-xl pr-12 font-manrope font-semibold text-base placeholder:font-medium placeholder:text-base focus:border-2 ${
                      errors.password
                        ? "border-red-300 focus:border-red-500"
                        : "border-gray-300 focus:border-[#4A48FF]"
                    }`}
                    style={{ fontSize: "16px" }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-700 hover:text-gray-900"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-600 text-sm mt-2 font-manrope">
                    {errors.password}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="confirm-password"
                  className="text-base font-bold text-gray-900 mb-3 block font-manrope"
                >
                  Confirm Password
                </Label>
                <div className="relative">
                  <Input
                    id="confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="••••••••••••"
                    value={confirmPassword}
                    onChange={(e) =>
                      handleConfirmPasswordChange(e.target.value)
                    }
                    className={`w-full h-14 border rounded-xl pr-12 font-manrope font-semibold text-base placeholder:font-medium placeholder:text-base focus:border-2 ${
                      errors.confirmPassword
                        ? "border-red-300 focus:border-red-500"
                        : "border-gray-300 focus:border-[#4A48FF]"
                    }`}
                    style={{ fontSize: "16px" }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-700 hover:text-gray-900"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-red-600 text-sm mt-2 font-manrope">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              <AuthButton onClick={handleResetPassword} disabled={isSubmitting}>
                {isSubmitting ? "Resetting Password..." : "Reset Password"}
              </AuthButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
