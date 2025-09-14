"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Play, Pause } from "lucide-react";
import { SignupProgress } from "@/components/signup-progress";
import { SignupActionButtons } from "@/components/signup";
import { useSignup } from "@/hooks/useSignup";
import { useAuth } from "@/hooks/useAuth";
import { useAppDispatch } from "@/lib/store/hooks";
import { setStep3Data } from "@/lib/store/slices/signupSlice";

export default function HearAgentPage() {
  const router = useRouter();
  const [isPlaying, setIsPlaying] = useState(false);
  const { savePersonalInfo } = useSignup();
  const { user } = useAuth();
  const dispatch = useAppDispatch();

  // Check if user is a Google OAuth user and auto-populate their data
  useEffect(() => {
    const isGoogleOAuthUser = localStorage.getItem("isGoogleOAuthUser");
    console.log("Hear Agent - isGoogleOAuthUser:", isGoogleOAuthUser);
    console.log("Hear Agent - user:", user);

    if (isGoogleOAuthUser === "true" && user) {
      console.log("Auto-populating Google OAuth user data");
      // Auto-populate Step 3 data from Google OAuth user data
      const googleUserData = {
        first_name: user.name?.split(" ")[0] || "",
        last_name: user.name?.split(" ").slice(1).join(" ") || "",
        email: user.email || "",
        phone_number: "", // Google OAuth doesn't provide phone number
        password: "", // No password for OAuth users
      };

      console.log("Google user data:", googleUserData);

      // Save the Google OAuth user data as Step 3 data directly to Redux
      dispatch(setStep3Data(googleUserData));
      console.log("Google OAuth user data saved to Redux successfully");
    }
  }, [user, dispatch]);

  const handleNext = () => {
    const isGoogleOAuthUser = localStorage.getItem("isGoogleOAuthUser");
    console.log("HandleNext - isGoogleOAuthUser:", isGoogleOAuthUser);

    if (isGoogleOAuthUser === "true") {
      console.log("Skipping create-account step for Google OAuth user");
      // Clear the Google OAuth flag
      localStorage.removeItem("isGoogleOAuthUser");
      // Skip create-account step for Google OAuth users
      router.push("/signup/activate-plan");
    } else {
      console.log("Regular flow - going to create-account");
      // Regular flow - go to create-account
      router.push("/signup/create-account");
    }
  };

  const handleBack = () => {
    router.back();
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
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

          {/* Right Column - Hear Agent Form */}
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
              <SignupProgress currentStep={2} />
            </div>

            {/* Header */}
            <div className="mb-10 text-center lg:text-left">
              <h1 className="text-2xl font-extrabold text-gray-900 mb-3 sm:text-3xl">
                Hear Your AI Agent
              </h1>
              <p className="text-gray-800 font-bold">
                Listen to how your AI agent sounds. You can customize voice and
                tone anytime
              </p>
            </div>

            {/* Audio Player Section */}
            <div className="bg-white rounded-xl p-6 mb-8 shadow-md border border-[#E0E1E4] w-full lg:max-w-none lg:w-full lg:p-5 lg:mb-0">
              <h3 className="text-lg text-gray-900 mb-4 font-manrope font-bold lg:text-xl lg:mb-5">
                Agent Intro Sample
              </h3>

              <div className="flex items-center space-x-3 px-4 py-2 rounded-xl border border-gray-200 shadow-md">
                <button
                  onClick={togglePlay}
                  className="m-1 w-8 h-8 lg:w-9 lg:h-9 bg-[#4A48FF] hover:bg-[#3A38EF] rounded-full flex items-center justify-center text-white flex-shrink-0 transition-colors"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4" fill="white" />
                  ) : (
                    <Play className="w-4 h-4 ml-0.5" fill="white" />
                  )}
                </button>

                <div className="w-full flex flex-row justify-between items-center gap-3 space-y-0">
                  {/* Progress Track */}
                  <div className="w-full flex bg-gray-300 rounded-full h-1.5 relative">
                    {/* Progress Fill */}
                    <div
                      className="bg-[#9DA3A8] h-1.5 rounded-full transition-all duration-300"
                      style={{ width: "65%" }}
                    />
                    {/* Draggable Knob */}
                    <div
                      className="absolute w-4 h-4 bg-gray-200 border-4 border-gray-400 rounded-full shadow-md -top-1 transition-all duration-300"
                      style={{ left: "calc(65% - 6px)" }}
                    />
                  </div>
                  <div className="flex justify-end items-center h-full text-sm text-gray-600">
                    <span className="truncate font-manrope font-medium">
                      1m 12s
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <SignupActionButtons
              className="pt-6"
              onNext={handleNext}
              onBack={handleBack}
              nextText="Next"
              backText="Back"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
