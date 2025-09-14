"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { SignupProgress } from "@/components/signup-progress";
import {
  SignupFormField,
  SignupPasswordInput,
  TermsCheckbox,
  SignupActionButtons,
  SignupGoogleButton,
} from "@/components/signup";
import { useSignup } from "@/hooks/useSignup";

interface ValidationErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string;
  password?: string;
  terms?: string;
  general?: string;
}

export default function CreateAccountPage() {
  const router = useRouter();
  const { savePersonalInfo, isLoading, error, clearErrorState } = useSignup();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validation functions
  const validateFirstName = (firstName: string): string | undefined => {
    if (!firstName.trim()) {
      return "First name is required";
    }

    if (firstName.length < 2) {
      return "First name must be at least 2 characters long";
    }

    if (!/^[a-zA-Z\s'-]+$/.test(firstName)) {
      return "First name can only contain letters, spaces, hyphens, and apostrophes";
    }

    return undefined;
  };

  const validateLastName = (lastName: string): string | undefined => {
    if (!lastName.trim()) {
      return "Last name is required";
    }

    if (lastName.length < 2) {
      return "Last name must be at least 2 characters long";
    }

    if (!/^[a-zA-Z\s'-]+$/.test(lastName)) {
      return "Last name can only contain letters, spaces, hyphens, and apostrophes";
    }

    return undefined;
  };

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

  const validatePhoneNumber = (phoneNumber: string): string | undefined => {
    if (!phoneNumber.trim()) {
      return undefined; // Phone is optional
    }

    // Remove all non-digit characters for validation
    const cleanPhone = phoneNumber.replace(/\D/g, "");

    if (cleanPhone.length < 10) {
      return "Phone number must be at least 10 digits";
    }

    if (cleanPhone.length > 15) {
      return "Phone number cannot exceed 15 digits";
    }

    return undefined;
  };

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

  const validateTerms = (agreeToTerms: boolean): string | undefined => {
    if (!agreeToTerms) {
      return "You must agree to the terms and conditions";
    }

    return undefined;
  };

  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};

    const firstNameError = validateFirstName(firstName);
    if (firstNameError) {
      newErrors.firstName = firstNameError;
    }

    const lastNameError = validateLastName(lastName);
    if (lastNameError) {
      newErrors.lastName = lastNameError;
    }

    const emailError = validateEmail(email);
    if (emailError) {
      newErrors.email = emailError;
    }

    const phoneNumberError = validatePhoneNumber(phoneNumber);
    if (phoneNumberError) {
      newErrors.phoneNumber = phoneNumberError;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      newErrors.password = passwordError;
    }

    const termsError = validateTerms(agreeToTerms);
    if (termsError) {
      newErrors.terms = termsError;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFirstNameChange = (value: string) => {
    setFirstName(value);
    if (errors.firstName) {
      setErrors((prev) => ({ ...prev, firstName: undefined }));
    }
    // Clear Redux error when user starts typing
    if (error) {
      clearErrorState();
    }
  };

  const handleLastNameChange = (value: string) => {
    setLastName(value);
    if (errors.lastName) {
      setErrors((prev) => ({ ...prev, lastName: undefined }));
    }
    // Clear Redux error when user starts typing
    if (error) {
      clearErrorState();
    }
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: undefined }));
    }
    // Clear Redux error when user starts typing
    if (error) {
      clearErrorState();
    }
  };

  const handlePhoneNumberChange = (value: string) => {
    setPhoneNumber(value);
    if (errors.phoneNumber) {
      setErrors((prev) => ({ ...prev, phoneNumber: undefined }));
    }
    // Clear Redux error when user starts typing
    if (error) {
      clearErrorState();
    }
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    if (errors.password) {
      setErrors((prev) => ({ ...prev, password: undefined }));
    }
    // Clear Redux error when user starts typing
    if (error) {
      clearErrorState();
    }
  };

  const handleTermsChange = (checked: boolean) => {
    setAgreeToTerms(checked);
    if (errors.terms) {
      setErrors((prev) => ({ ...prev, terms: undefined }));
    }
    // Clear Redux error when user starts typing
    if (error) {
      clearErrorState();
    }
  };

  const handleNext = async () => {
    // Clear previous errors
    setErrors({});

    // Validate form
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Save personal information data to Redux
      const result = await savePersonalInfo({
        first_name: firstName,
        last_name: lastName,
        email: email,
        phone_number: phoneNumber,
        password: password,
      });

      if (result.success) {
        // Check if email verification is required
        console.log("Requires verification:", result.requires_verification);
        if (result.requires_verification) {
          // Redirect to email verification page
          router.push(
            `/signup/verify-email?email=${encodeURIComponent(email)}`
          );
        } else {
          // If no verification needed, redirect to activate-plan page
          router.push("/signup/activate-plan");
        }
      } else {
        setErrors({
          general: result.error || "Account creation failed. Please try again.",
        });
      }
    } catch (error) {
      setErrors({ general: "Account creation failed. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    router.back();
  };

  const handleGoogleSignIn = () => {
    // Handle Google sign in
    console.log("Google sign in");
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

          {/* Right Column - Create Account Form */}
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

            {/* Progress Indicator */}
            <div className="my-20">
              <SignupProgress currentStep={3} />
            </div>

            {/* Header */}
            <div className="mb-10 text-center lg:text-left">
              <h1 className="text-2xl font-extrabold text-gray-900 mb-3 sm:text-3xl">
                Create Your Account
              </h1>
              <p className="text-gray-800 font-bold">
                Almost done! Let's set up your login details.
              </p>
            </div>

            {/* General Error Message */}
            {(errors.general || error) && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                <p className="text-red-600 text-sm">
                  {errors.general || (error ? String(error) : "")}
                </p>
              </div>
            )}

            {/* Form Fields */}
            <div className="space-y-6">
              {/* Name Fields - Stack on mobile, side by side on desktop */}
              <div className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-6">
                <div>
                  <SignupFormField
                    id="first-name"
                    label="First Name"
                    placeholder="First name"
                    value={firstName}
                    onChange={handleFirstNameChange}
                    required
                  />
                  {errors.firstName && (
                    <p className="text-red-600 text-sm mt-2 font-manrope">
                      {errors.firstName}
                    </p>
                  )}
                </div>
                <div>
                  <SignupFormField
                    id="last-name"
                    label="Last Name"
                    placeholder="Last name"
                    value={lastName}
                    onChange={handleLastNameChange}
                    required
                  />
                  {errors.lastName && (
                    <p className="text-red-600 text-sm mt-2 font-manrope">
                      {errors.lastName}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <SignupFormField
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
                <SignupFormField
                  id="phone"
                  label="Phone number"
                  placeholder="Phone number"
                  value={phoneNumber}
                  onChange={handlePhoneNumberChange}
                />
                {errors.phoneNumber && (
                  <p className="text-red-600 text-sm mt-2 font-manrope">
                    {errors.phoneNumber}
                  </p>
                )}
              </div>

              <div>
                <SignupPasswordInput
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

              <div>
                <TermsCheckbox
                  checked={agreeToTerms}
                  onCheckedChange={handleTermsChange}
                />
                {errors.terms && (
                  <p className="text-red-600 text-sm mt-2 font-manrope">
                    {errors.terms}
                  </p>
                )}
              </div>

              <SignupActionButtons
                onNext={handleNext}
                onBack={handleBack}
                nextText={
                  isSubmitting || isLoading
                    ? "Creating Account..."
                    : "Create Account"
                }
                nextDisabled={
                  isSubmitting ||
                  isLoading ||
                  !firstName ||
                  !lastName ||
                  !email ||
                  !password ||
                  !agreeToTerms
                }
              />

              {/* Google Sign In Button */}
              <div className="flex justify-center items-center w-full pt-4 pb-20 sm:pb-0">
                <SignupGoogleButton onClick={handleGoogleSignIn} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
