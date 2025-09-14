"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { CircleCheck, CircleX } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { SignupProgress } from "@/components/signup-progress";
import { useSignup } from "@/hooks/useSignup";
import { useAuth } from "@/hooks/useAuth";
import { useAppDispatch } from "@/lib/store/hooks";
import { initializeAuth } from "@/lib/store/slices/authSlice";

const plans = [
  {
    id: "essential",
    name: "Essential",
    price: "$99",
    period: "per month",
    popular: false,
    background: "bg-white",
    textColor: "text-[#1C1C1E]",
    textColor2: "text-[#535862]",
    buttonVariant: "default",
    buttonText: "Try Free",
    keyFeatures: [
      { text: "Minutes included 250", included: true },
      { text: "Price per extra Minute $0.40", included: true },
    ],
    otherFeatures: [
      { text: "AI Agent trained on your business", included: true },
      { text: "Email & SMS call alerts", included: true },
      { text: "Choose voice & tone", included: true },
      { text: "Appointment Booking", included: true },
      { text: "Call Transfer to Human", included: true },
      { text: "Simultaneous call handling", included: false },
      { text: "Upload Training Docs", included: false },
      { text: "Campaigns", included: false },
      { text: "Dedicated Account Manager", included: false },
    ],
  },
  {
    id: "plus",
    name: "Plus",
    price: "$299",
    period: "per month",
    popular: true,
    background: "bg-[#1614A0]",
    textColor: "text-white",
    textColor2: "text-white",
    buttonVariant: "outline",
    buttonText: "Try Free",
    buttonTextSelected: "Selected",
    keyFeatures: [
      { text: "Minutes included 750", included: true },
      { text: "Price per extra Minute $0.35", included: true },
    ],
    otherFeatures: [
      { text: "AI Agent trained on your business", included: true },
      { text: "Email & SMS call alerts", included: true },
      { text: "Choose voice & tone", included: true },
      { text: "Appointment Booking", included: true },
      { text: "Call Transfer to Human", included: true },
      { text: "Simultaneous call handling", included: true },
      { text: "Upload Training Docs", included: true },
      { text: "Campaigns", included: true },
      { text: "Dedicated Account Manager", included: false },
    ],
  },
  {
    id: "elite",
    name: "Elite",
    price: "$499",
    period: "per month",
    popular: false,
    background: "bg-white",
    textColor: "text-[#1C1C1E]",
    textColor2: "text-[#535862]",
    buttonVariant: "default",
    buttonText: "Try Free",
    keyFeatures: [
      { text: "Minutes included 1250", included: true },
      { text: "Price per extra Minute $0.30", included: true },
    ],
    otherFeatures: [
      { text: "AI Agent trained on your business", included: true },
      { text: "Email & SMS call alerts", included: true },
      { text: "Choose voice & tone", included: true },
      { text: "Appointment Booking", included: true },
      { text: "Call Transfer to Human", included: true },
      { text: "Simultaneous call handling", included: true },
      { text: "Upload Training Docs", included: true },
      { text: "Campaigns", included: true },
      { text: "Dedicated Account Manager", included: true },
    ],
  },
];

export default function ActivatePlanPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const {
    finishSignup,
    selectedPlan,
    isLoading,
    error,
    clearErrorState,
    canProceedToCheckout,
    clearSignupSession,
    isAuthenticated: signupIsAuthenticated,
  } = useSignup();

  // Debug logging to see when this page loads
  console.log("DEBUG: ActivatePlanPage loaded", {
    timestamp: new Date().toISOString(),
    referrer: typeof window !== "undefined" ? document.referrer : "SSR",
    url: typeof window !== "undefined" ? window.location.href : "SSR",
    pathname: typeof window !== "undefined" ? window.location.pathname : "SSR"
  });

  const { isAuthenticated, isLoading: authLoading, getAuthToken } = useAuth();

  const [selectedPlanId, setSelectedPlanId] = useState("plus");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [authInitialized, setAuthInitialized] = useState(false);
  const [hasMadeRedirectDecision, setHasMadeRedirectDecision] = useState(false);

  // Initialize auth state with a small delay to handle race conditions
  useEffect(() => {
    const timer = setTimeout(() => {
      setAuthInitialized(true);
    }, 1000); // Small delay to ensure auth state is loaded

    return () => clearTimeout(timer);
  }, []);

  // Force re-initialization of auth state when component mounts
  useEffect(() => {
    // Check if we have auth data in localStorage but Redux state is not loaded
    const hasStoredAuth = typeof window !== "undefined" && (
      localStorage.getItem("access_token") || localStorage.getItem("authToken")
    );

    console.log("DEBUG: Force re-initialization check", {
      hasStoredAuth,
      isAuthenticated,
      willForceInit: hasStoredAuth && !isAuthenticated
    });

    if (hasStoredAuth && !isAuthenticated) {
      console.log("DEBUG: Found stored auth but Redux not loaded, forcing auth initialization...");
      // Force the Redux state to re-initialize
      dispatch(initializeAuth());
    }
  }, [dispatch, isAuthenticated]);

  // Check authentication and redirect if not authenticated
  useEffect(() => {
    console.log("DEBUG: ActivatePlanPage useEffect triggered", {
      authInitialized,
      authLoading,
      isAuthenticated,
      canProceedToCheckout,
      hasMadeRedirectDecision,
      timestamp: new Date().toISOString(),
      localStorage: {
        access_token: typeof window !== "undefined" ? localStorage.getItem("access_token") : "SSR",
        authToken: typeof window !== "undefined" ? localStorage.getItem("authToken") : "SSR",
        user: typeof window !== "undefined" ? localStorage.getItem("user") : "SSR"
      }
    });

    // Prevent multiple redirect decisions
    if (hasMadeRedirectDecision) {
      console.log("DEBUG: Already made redirect decision, skipping...");
      return;
    }

    // Wait for auth initialization
    if (!authInitialized) {
      console.log("DEBUG: Auth not initialized yet, waiting...");
      return;
    }

    // Wait for auth loading to complete
    if (authLoading) {
      console.log("DEBUG: Auth is still loading, waiting...");
      return;
    }

    // Check if we have auth data in localStorage but Redux state is not yet initialized
    // This handles the race condition where localStorage has data but Redux hasn't loaded it yet
    const hasStoredAuth = typeof window !== "undefined" && (
      localStorage.getItem("access_token") || localStorage.getItem("authToken")
    );

    // If we have stored auth but Redux says not authenticated, wait a bit for initialization
    if (hasStoredAuth && !isAuthenticated) {
      console.log("DEBUG: Auth data found in localStorage but Redux not initialized yet, waiting...");
      return;
    }

    // Mark that we're about to make a redirect decision
    setHasMadeRedirectDecision(true);

    // Check if user is authenticated using Redux auth store
    // Also check localStorage as a fallback in case Redux state is not properly updated
    console.log("DEBUG: Authentication check", {
      isAuthenticated,
      hasStoredAuth,
      willRedirectToSignin: !isAuthenticated && !hasStoredAuth,
      willWaitForRedux: !isAuthenticated && hasStoredAuth
    });

    if (!isAuthenticated && !hasStoredAuth) {
      console.log("DEBUG: User is not authenticated (Redux and localStorage), redirecting to signin");
      router.push("/auth/signin");
      return;
    }

    if (!isAuthenticated && hasStoredAuth) {
      console.log("DEBUG: User has stored auth but Redux not authenticated, waiting for Redux to catch up...");
      // Don't redirect, let the component re-render when Redux state updates
      return;
    }

    // If user is authenticated but missing signup data,
    // they might have completed signup but Redux state was reset
    // OR they came from email verification and need to complete the signup flow
    console.log("DEBUG: Signup data check", {
      canProceedToCheckout,
      isAuthenticated,
      willAllowPlanSelection: !canProceedToCheckout && isAuthenticated,
      willRedirectToMeetAgent: !canProceedToCheckout && !isAuthenticated
    });

    if (!canProceedToCheckout && isAuthenticated) {
      console.log(
        "User is authenticated but missing signup data in Redux. Allowing access to plan selection."
      );
      // Don't redirect - allow user to proceed with plan selection
      // The handleGetStarted function will handle the proper redirect based on the situation
      return;
    }

    if (!canProceedToCheckout && !isAuthenticated) {
      console.log("DEBUG: User not authenticated and missing signup data, redirecting to meet-agent");
      // Only redirect to meet-agent if user is not authenticated
      router.push("/signup/meet-agent");
    }
  }, [canProceedToCheckout, router, isAuthenticated, authLoading, authInitialized, hasMadeRedirectDecision]);

  // Note: Email verification check removed to prevent redirect loops
  // Users should only reach this page after completing email verification
  // The verification is handled at the signup completion stage

  const handlePlanSelect = (planId: string) => {
    setSelectedPlanId(planId);
    // Clear any errors when user selects a plan
    if (error) {
      clearErrorState();
    }
  };

  const handleGetStarted = async (planId: string) => {
    setSelectedPlanId(planId);
    setIsSubmitting(true);
    try {
      console.log("DEBUG: handleGetStarted called", {
        planId,
        canProceedToCheckout,
        isAuthenticated,
        authLoading
      });

      // Check if user has completed the signup flow (has signup data)
      if (canProceedToCheckout) {
        // User has completed signup flow, go directly to checkout
        console.log("User has completed signup flow, redirecting to checkout");
        router.push(`/signup/checkout?plan=${planId}`);
      } else if (isAuthenticated) {
        // User is authenticated but missing signup data (came from email verification)
        // Since they're authenticated, allow them to proceed to checkout directly
        console.log("User is authenticated but missing signup data, allowing checkout");
        router.push(`/signup/checkout?plan=${planId}`);
      } else {
        // User is not authenticated, try to complete signup
        console.log("User not authenticated, trying to complete signup");
        const result = await finishSignup();
        if (result.success) {
          // After successful signup, redirect to checkout
          console.log("Signup completed successfully, redirecting to checkout");
          router.push(`/signup/checkout?plan=${planId}`);
        } else {
          console.error("Failed to complete signup:", result.error);
          // Clear the signup session on error
          clearSignupSession();
        }
      }
    } catch (error) {
      console.error("Error in handleGetStarted:", error);
      // Clear the signup session on error
      clearSignupSession();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-7xl w-full mx-auto">
        {/* Mobile Logo */}
        <div className="flex items-center justify-center mt-8 mb-8 lg:hidden">
          <Image
            src="/images/logo2.svg"
            alt="logo"
            width={263}
            height={42}
            className="w-[263px] h-[42px]"
          />
        </div>

        {/* Progress Indicator */}
        <div className="my-12">
          <SignupProgress currentStep={4} />
        </div>

        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 font-manrope">
            Choose Your Plan
          </h1>
          <p className="text-gray-600 text-lg font-medium max-w-2xl mx-auto">
            Select the perfect plan for your business needs and start automating
            your customer interactions today.
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md max-w-2xl mx-auto">
            <p className="text-red-600 text-sm text-center">
              {error ? String(error) : ""}
            </p>
          </div>
        )}

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative transition-all duration-300 hover:shadow-xl cursor-pointer ${
                plan.background === "bg-[#1614A0]"
                  ? "bg-[#1614A0] border-none"
                  : "bg-white border border-gray-200"
              } ${selectedPlanId === plan.id ? "ring-2 ring-blue-500" : ""}`}
              onClick={() => handlePlanSelect(plan.id)}
            >
              {/* Plan Header */}
              <CardHeader className="text-left p-6 flex flex-col gap-6">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <h3
                      className={`text-xl font-semibold font-manrope ${plan.textColor}`}
                    >
                      {plan.name}
                    </h3>
                    {/* Popular Badge */}
                    {plan.popular && (
                      <span className="bg-[#F9F5FF] text-[#6941C6] border border-[#E9D7FE] px-3 py-1 rounded-full text-sm font-medium">
                        Popular
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline justify-start gap-2">
                    <span
                      className={`text-4xl font-extrabold font-manrope ${plan.textColor}`}
                    >
                      {plan.price}
                    </span>
                    <span
                      className={`font-bold font-manrope ${plan.textColor2}`}
                    >
                      {plan.period}
                    </span>
                  </div>
                  <h4
                    className={`font-bold text-lg font-manrope ${plan.textColor}`}
                  >
                    Key Features
                  </h4>
                  <div className="flex flex-col gap-2">
                    <ul className="text-sm font-medium font-manrope flex flex-col gap-3">
                      {plan.keyFeatures.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="flex items-center space-x-3"
                        >
                          <CircleCheck
                            className={`w-4 h-4 flex-shrink-0 ${
                              plan.background === "bg-[#1614A0]"
                                ? "text-white"
                                : "text-[#4A48FF]"
                            }`}
                          />
                          <span className={plan.textColor}>{feature.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA Button */}
                <Button
                  variant={
                    plan.buttonVariant === "outline" ? "outline" : "default"
                  }
                  className={`w-full font-bold h-12 rounded-xl text-base font-manrope ${
                    plan.background === "bg-[#1614A0]"
                      ? "bg-white text-[#414651] hover:bg-gray-100"
                      : "bg-[#4A48FF] hover:bg-[#4A48FF] text-white"
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleGetStarted(plan.id);
                  }}
                  disabled={isSubmitting || isLoading}
                >
                  {isSubmitting || isLoading
                    ? "Processing..."
                    : plan.buttonText}
                </Button>
              </CardHeader>

              {/* Other Features */}
              <CardContent className="flex flex-col gap-4 p-6 pt-0">
                <div className="flex flex-col gap-4">
                  <h4
                    className={`font-bold text-lg font-manrope ${plan.textColor}`}
                  >
                    OTHER FEATURES
                  </h4>
                  <ul className="text-sm font-medium font-manrope flex flex-col gap-3">
                    {plan.otherFeatures.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-center space-x-3"
                      >
                        {feature.included ? (
                          <CircleCheck
                            className={`w-4 h-4 flex-shrink-0 ${
                              plan.background === "bg-[#1614A0]"
                                ? "text-[#EDEDEE]"
                                : "text-[#4A48FF]"
                            }`}
                          />
                        ) : (
                          <CircleX
                            className={`w-4 h-4 flex-shrink-0 ${
                              plan.background === "bg-[#1614A0]"
                                ? "text-[#EDEDEE]"
                                : "text-[#535862]"
                            }`}
                          />
                        )}
                        <span
                          className={`text-sm font-medium font-manrope ${plan.textColor}`}
                        >
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Continue to Checkout Button */}
        {/* {selectedPlanId && (
          <div className="text-center mb-8">
            <Button
              onClick={handleContinueToCheckout}
              disabled={isSubmitting || isLoading}
              className="bg-[#4A48FF] hover:bg-[#4A48FF] text-white font-bold px-8 py-3 rounded-xl text-lg"
            >
              {isSubmitting || isLoading
                ? "Processing..."
                : "Continue to Checkout"}
            </Button>
          </div>
        )} */}

        {/* Footer Note */}
        <div className="text-center mb-8">
          <p className="text-[#38383C] text-base font-medium font-manrope">
            * All prices are in CAD and exclude applicable taxes.
          </p>
        </div>
      </div>
    </div>
  );
}
