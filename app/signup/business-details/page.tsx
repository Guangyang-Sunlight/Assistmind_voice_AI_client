"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { SignupProgress } from "@/components/signup-progress";
import { SignupFormField, SignupActionButtons } from "@/components/signup";

interface ValidationErrors {
  businessName?: string;
  website?: string;
  phoneNumber?: string;
  general?: string;
}

export default function BusinessDetailsPage() {
  const router = useRouter();
  const [businessName, setBusinessName] = useState("");
  const [website, setWebsite] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validation functions
  const validateBusinessName = (businessName: string): string | undefined => {
    if (!businessName.trim()) {
      return "Business name is required";
    }

    if (businessName.length < 2) {
      return "Business name must be at least 2 characters long";
    }

    if (businessName.length > 100) {
      return "Business name cannot exceed 100 characters";
    }

    return undefined;
  };

  const validateWebsite = (website: string): string | undefined => {
    if (!website.trim()) {
      return undefined; // Website is optional
    }

    // Basic URL validation
    const urlRegex = /^https?:\/\/.+\..+/;
    if (!urlRegex.test(website)) {
      return "Please enter a valid website URL (e.g., https://example.com)";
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

  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};

    const businessNameError = validateBusinessName(businessName);
    if (businessNameError) {
      newErrors.businessName = businessNameError;
    }

    const websiteError = validateWebsite(website);
    if (websiteError) {
      newErrors.website = websiteError;
    }

    const phoneNumberError = validatePhoneNumber(phoneNumber);
    if (phoneNumberError) {
      newErrors.phoneNumber = phoneNumberError;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBusinessNameChange = (value: string) => {
    setBusinessName(value);
    if (errors.businessName) {
      setErrors((prev) => ({ ...prev, businessName: undefined }));
    }
  };

  const handleWebsiteChange = (value: string) => {
    setWebsite(value);
    if (errors.website) {
      setErrors((prev) => ({ ...prev, website: undefined }));
    }
  };

  const handlePhoneNumberChange = (value: string) => {
    setPhoneNumber(value);
    if (errors.phoneNumber) {
      setErrors((prev) => ({ ...prev, phoneNumber: undefined }));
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
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // If successful, redirect
      router.push("/signup/meet-agent");
    } catch (error) {
      setErrors({
        general: "Failed to save business details. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    router.back();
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

          {/* Right Column - Business Details Form */}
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

            {/* Progress Indicator */}
            <div className="mt-10 mb-16">
              <SignupProgress currentStep={1} />
            </div>

            {/* Header */}
            <div className="mb-10 text-center lg:text-left">
              <h1 className="text-2xl font-extrabold text-gray-900 mb-3 sm:text-3xl">
                Enter Your Business Details
              </h1>
              <p className="text-gray-800 font-bold">
                Let's manually set up your business details to connect your AI
                agent
              </p>
            </div>

            {/* General Error Message */}
            {errors.general && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                <p className="text-red-600 text-sm">{errors.general}</p>
              </div>
            )}

            {/* Form Fields */}
            <div className="space-y-6">
              <div>
                <SignupFormField
                  id="business-name"
                  label="Business Name"
                  placeholder="Business name"
                  value={businessName}
                  onChange={handleBusinessNameChange}
                  required
                />
                {errors.businessName && (
                  <p className="text-red-600 text-sm mt-2 font-manrope">
                    {errors.businessName}
                  </p>
                )}
              </div>

              <div>
                <SignupFormField
                  id="website"
                  label="Website"
                  placeholder="https://yourbusiness.com"
                  value={website}
                  onChange={handleWebsiteChange}
                />
                {errors.website && (
                  <p className="text-red-600 text-sm mt-2 font-manrope">
                    {errors.website}
                  </p>
                )}
              </div>

              <div>
                <SignupFormField
                  id="phone"
                  label="Business Phone number"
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

              <SignupActionButtons
                onNext={handleNext}
                onBack={handleBack}
                nextText="Next"
                backText="Back"
                nextDisabled={isSubmitting}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
