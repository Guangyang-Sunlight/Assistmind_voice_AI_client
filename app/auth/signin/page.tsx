"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { login, clearError, googleLogin } from "@/lib/store/slices/authSlice";
import { authApi } from "@/lib/store/services/authApi";
import {
  PasswordInput,
  GoogleSignInButton,
  RememberMeCheckbox,
  FormField,
  AuthButton,
} from "@/components/auth";

interface ValidationErrors {
  email?: string;
  password?: string;
  general?: string;
}

export default function SignInPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { isLoading, error, isAuthenticated } = useAppSelector(
    (state) => state.auth
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    console.log("Signin page useEffect triggered:", { isAuthenticated });
    if (isAuthenticated) {
      console.log("User is authenticated in signin page, redirecting to ai-agent");
      router.push("/ai-agent");
    }
  }, [isAuthenticated, router]);

  // Clear Redux error when component unmounts or when user starts typing
  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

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

  const validatePassword = (password: string): string | undefined => {
    if (!password.trim()) {
      return "Password is required";
    }

    if (password.length < 6) {
      return "Password must be at least 6 characters long";
    }

    return undefined;
  };

  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};

    const emailError = validateEmail(email);
    if (emailError) {
      newErrors.email = emailError;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      newErrors.password = passwordError;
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
    // Clear Redux error when user starts typing
    if (error) {
      dispatch(clearError());
    }
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    // Clear password error when user starts typing
    if (errors.password) {
      setErrors((prev) => ({ ...prev, password: undefined }));
    }
    // Clear Redux error when user starts typing
    if (error) {
      dispatch(clearError());
    }
  };

  const handleSignIn = async () => {
    // Clear previous errors
    setErrors({});
    dispatch(clearError());

    // Validate form
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Dispatch login action
      const result = await dispatch(login({ email, password })).unwrap();

      // If successful, the useEffect will handle redirect
      console.log("Login successful:", result);
    } catch (error: any) {
      // Error is already handled by Redux slice
      console.error("Login failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    setErrors({});
    dispatch(clearError());

    try {
      // Get Google OAuth URL from backend
      const { auth_url, state } = await authApi.getGoogleAuthUrl();

      // Store state for verification
      if (typeof window !== "undefined") {
        localStorage.setItem("google_oauth_state", state);
      }

      // Redirect to Google OAuth
      window.location.href = auth_url;
    } catch (error: any) {
      console.error("Google OAuth error:", error);
      setErrors({
        general: "Failed to initiate Google sign-in. Please try again.",
      });
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleForgotPassword = () => {
    router.push("/auth/reset-password");
  };

  const handleSignUp = () => {
    router.push("/signup/meet-agent");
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

          {/* Right Column - Signin Form */}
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
                Sign in to your Account
              </h1>
              <p className="text-gray-800 font-bold">Sign in to your account</p>
            </div>

            {/* General Error Message */}
            {(errors.general || error) && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                <p className="text-red-600 text-sm">
                  {errors.general || (error ? String(error) : "")}
                </p>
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

              <div>
                <PasswordInput
                  id="password"
                  label="Password"
                  value={password}
                  onChange={handlePasswordChange}
                />
                {errors.password && (
                  <p className="text-red-600 text-sm mt-2 font-manrope">
                    {errors.password}
                  </p>
                )}
              </div>

              <RememberMeCheckbox
                checked={rememberMe}
                onCheckedChange={setRememberMe}
                onForgotPassword={handleForgotPassword}
              />

              <AuthButton
                onClick={handleSignIn}
                disabled={isSubmitting || isLoading}
              >
                {isSubmitting || isLoading ? "Signing in..." : "Sign in"}
              </AuthButton>
            </div>

            <GoogleSignInButton
              onClick={handleGoogleSignIn}
              disabled={isGoogleLoading || isSubmitting || isLoading}
            />

            {/* Footer */}
            <div className="text-center mt-6 sm:mt-10">
              <span className="text-primary font-medium">
                Don't have an Account?{" "}
              </span>
              <button
                onClick={handleSignUp}
                className="text-[#ff6d5a] hover:text-red-500 font-bold"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
