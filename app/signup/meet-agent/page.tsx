"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Search, Star, Clock } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SignupProgress } from "@/components/signup-progress";
import { SignupFormField, SignupButton } from "@/components/signup";
import { useBelowBreakpoint } from "@/hooks/useBreakpoint";
import { useSignup } from "@/hooks/useSignup";

const businessResults = [
  {
    id: 1,
    name: "Canadian Renovator & Technical Services Inc.",
    address: " Thorncliffe Park Dr #307, Toronto, ON M4H 1L4",
    rating: 5,
    reviews: 201,
    status: "Closed",
    tags: ["Plumber", "Electrician", "+4 more"],
    image: "/images/signup/sample1.svg",
  },
  {
    id: 2,
    name: "Canadian Renovator & Technical Services Inc.",
    address: "Thorncliffe Park Dr #307, Toronto, ON M4H 1L4",
    rating: 5,
    reviews: 201,
    status: "Closed",
    tags: ["Plumber", "Electrician", "+4 more"],
    image: "/images/signup/sample2.svg",
  },
  {
    id: 3,
    name: "Canadian Renovator & Technical Services Inc.",
    address: "Thorncliffe Park Dr #307, Toronto, ON M4H 1L4",
    rating: 5,
    reviews: 201,
    status: "Closed",
    tags: ["Plumber", "Electrician", "+4 more"],
    image: "/images/signup/sample3.svg",
  },
];

export default function MeetAgentPage() {
  const router = useRouter();
  const isBelowLg = useBelowBreakpoint("lg");
  const { saveAgentSetup, isLoading, error, clearErrorState } = useSignup();

  const [agentName, setAgentName] = useState("");
  const [voiceTone, setVoiceTone] = useState("");
  const [businessSearch, setBusinessSearch] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [selectedBusiness, setSelectedBusiness] = useState<number | null>(null);
  const [errors, setErrors] = useState<{
    agentName?: string;
    general?: string;
    businessName?: string;
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validation functions
  const validateAgentName = (agentName: string): string | undefined => {
    if (!agentName.trim()) {
      return "Agent name is required";
    }

    if (agentName.length < 2) {
      return "Agent name must be at least 2 characters long";
    }

    if (agentName.length > 50) {
      return "Agent name cannot exceed 50 characters";
    }

    // Check for valid characters (letters, numbers, spaces, hyphens, underscores)
    if (!/^[a-zA-Z0-9\s\-_]+$/.test(agentName)) {
      return "Agent name can only contain letters, numbers, spaces, hyphens, and underscores";
    }

    return undefined;
  };

  const validateForm = (): boolean => {
    const newErrors: { agentName?: string; businessName?: string } = {};

    const agentNameError = validateAgentName(agentName);
    if (agentNameError) {
      newErrors.agentName = agentNameError;
    }

    const businessNameError = validateBusinessName(businessSearch);
    if (businessNameError) {
      newErrors.businessName = businessNameError;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateBusinessName = (businessName: string): string | undefined => {
    if (!businessName.trim()) {
      return "Business name is required";
    }

    if (businessName.length < 2) {
      return "Business name must be at least 2 characters long";
    }

    return undefined;
  };

  const handleAgentNameChange = (value: string) => {
    setAgentName(value);
    if (errors.agentName) {
      setErrors((prev) => ({ ...prev, agentName: undefined }));
    }
    // Clear Redux error when user starts typing
    if (error) {
      clearErrorState();
    }
  };

  const handleBusinessSearch = (value: string) => {
    setBusinessSearch(value);
    setShowResults(value.length > 2);
    if (errors.businessName) {
      setErrors((prev) => ({ ...prev, businessName: undefined }));
    }
    // Clear Redux error when user starts typing
    if (error) {
      clearErrorState();
    }
  };

  const handleBusinessSelect = (businessId: number) => {
    setSelectedBusiness(businessId);
    const business = businessResults.find((b) => b.id === businessId);
    if (business) {
      setBusinessSearch(business.name);
      setShowResults(false);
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
      // Save agent setup data to Redux
      const result = await saveAgentSetup({
        agent_name: agentName,
        voice_tone: voiceTone,
        business_name_lookup: businessSearch,
      });

      if (result.success) {
        // If successful, redirect to hear-agent page
        router.push("/signup/hear-agent");
      } else {
        setErrors({
          general:
            result.error || "Failed to save agent details. Please try again.",
        });
      }
    } catch (error) {
      setErrors({ general: "Failed to save agent details. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleManualEntry = () => {
    router.push("/signup/business-details");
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

          {/* Right Column - Meet Agent Form */}
          <div className="w-full h-full p-4 lg:w-1/2 pb-14 sm:p-8 lg:p-12 overflow-y-auto">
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
              <SignupProgress currentStep={1} />
            </div>

            {/* Header */}
            <div className="mb-10 text-center lg:text-left">
              <h1 className="text-2xl font-extrabold text-gray-900 mb-3 sm:text-3xl">
                Meet Your AI Agent
              </h1>
              <p className="text-gray-800 font-bold">
                Pick a name, voice and connect your business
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
            <div className="space-y-6 font-manrope font-medium text-base">
              {/* Agent Name Field */}
              <div>
                <SignupFormField
                  id="agent-name"
                  label="Agent Name"
                  placeholder="Agent name"
                  value={agentName}
                  onChange={handleAgentNameChange}
                  required
                />
                {errors.agentName && (
                  <p className="text-red-600 text-sm mt-2 font-manrope">
                    {errors.agentName}
                  </p>
                )}
              </div>

              {/* Voice & Tone Field */}
              <div className="flex flex-col gap-3">
                <Label
                  htmlFor="voice-tone"
                  className="text-base font-bold text-gray-900 block font-manrope"
                >
                  Voice & Tone <span className="text-red-500">*</span>
                </Label>
                <Select value={voiceTone} onValueChange={setVoiceTone}>
                  <SelectTrigger className="w-full h-14 border border-gray-300 lg:border-gray-300 rounded-xl font-manrope text-base font-medium placeholder:font-medium placeholder:text-base placeholder:font-manrope focus:border-2 focus:border-[#4A48FF]">
                    <SelectValue placeholder="Female - Calm & Professional" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="female-calm">
                      Female - Calm & Professional
                    </SelectItem>
                    <SelectItem value="female-energetic">
                      Female - Energetic & Friendly
                    </SelectItem>
                    <SelectItem value="male-professional">
                      Male - Professional & Confident
                    </SelectItem>
                    <SelectItem value="male-warm">
                      Male - Warm & Approachable
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Business Search Field */}
              <div className="relative flex flex-col gap-3">
                <Label
                  htmlFor="business-search"
                  className="text-base font-bold text-gray-900 block font-manrope"
                >
                  Business Name Lookup <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="business-search"
                  placeholder="Start typing to find your business"
                  value={businessSearch}
                  onChange={(e) => handleBusinessSearch(e.target.value)}
                  className={`w-full h-14 border rounded-xl pr-10 font-manrope font-semibold text-base placeholder:font-medium placeholder:text-base placeholder:font-manrope focus:border-2 ${
                    errors.businessName
                      ? "border-red-300 focus:border-red-500"
                      : "border-gray-300 focus:border-[#4A48FF]"
                  }`}
                  style={{ fontSize: "16px" }}
                />
                {errors.businessName && (
                  <p className="text-red-600 text-sm mt-2 font-manrope">
                    {errors.businessName}
                  </p>
                )}

                {/* Search Results */}
                {showResults && (
                  <div className="mt-4 lg:absolute lg:z-10 lg:w-full lg:mt-1 bg-white border border-gray-200 rounded-xl lg:shadow-lg max-h-80 overflow-y-auto font-bold">
                    {businessResults.map((business) => (
                      <div
                        key={business.id}
                        className="bg-white border border-gray-200 lg:border-b lg:border-gray-100 lg:last:border-b-0 rounded-lg lg:rounded-none p-4 lg:p-4 hover:bg-gray-50 cursor-pointer font-bold"
                        onClick={() => handleBusinessSelect(business.id)}
                      >
                        <div className="flex items-start space-x-3  ">
                          <div className="flex h-full">
                            <img
                              src={business.image || "/placeholder.svg"}
                              alt={business.name}
                              className="w-full h-full rounded-lg object-cover border"
                            />
                          </div>
                          <div className="flex flex-col h-full ">
                            <h3 className=" text-gray-900 text-base mb-1 lg:mb-0 lg:mt-0 font-manrope font-bold">
                              {business.name}
                            </h3>
                            <p className="text-xs text-gray-500 mb-2 lg:mb-1 lg:mt-1 font-manrope font-semibold">
                              {business.address}
                            </p>
                            <div className="flex flex-wrap gap-1 lg:mt-2 ">
                              {business.tags.map((tag, index) => (
                                <span
                                  key={index}
                                  className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded font-manrope"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <div className="flex items-center space-x-4 mb-2 lg:mb-0 lg:mt-2">
                              <div className="flex items-center">
                                <Star className="w-3 h-3 text-yellow-400 fill-current" />
                                <span className="text-xs text-gray-600 ml-1 font-manrope">
                                  {business.rating}({business.reviews})
                                </span>
                              </div>
                              <div className="flex items-center">
                                <Clock className="w-3 h-3 text-red-500" />
                                <span className="text-xs text-red-600 ml-1 font-manrope">
                                  {business.status}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Manual Entry Link */}
            <div className="text-start pt-3 text-base font-semibold font-manrope lg:pt-3">
              <span className="text-black">Can't find your business? </span>
              <span
                onClick={handleManualEntry}
                className="text-[#4A48FF] cursor-pointer"
              >
                Enter it manually instead
              </span>
            </div>

            {/* Action Button */}
            <div className="flex justify-center items-center w-full pt-10">
              <SignupButton
                onClick={handleNext}
                fullWidth={isBelowLg}
                disabled={
                  isSubmitting ||
                  isLoading ||
                  !agentName ||
                  !businessSearch ||
                  !voiceTone
                }
              >
                {isSubmitting || isLoading ? "Saving..." : "Next"}
              </SignupButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
