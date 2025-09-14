"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { CheckIcon, LockIcon, ShieldIcon } from "lucide-react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SignupProgress } from "@/components/signup-progress";
import { useSignup } from "@/hooks/useSignup";
import { useAuth } from "@/hooks/useAuth";

// Load Stripe (replace with your publishable key)
const stripeKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "pk_test_51RldlyE3Tg51ibWBd6uvHcMTY0lZH0Ltu2tndBCiLc9GHxldci470AhnPriHUYj3rlKz0OBGUkKw6igFOh30ZDM500KtqZSzh3";

const stripePromise = loadStripe(stripeKey);

// Payment form component
function PaymentForm({
  planId,
  onSuccess,
}: {
  planId: string;
  onSuccess: () => void;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const {
    createStripeSubscription,
    isLoading,
    error,
    clearErrorState,
    getAuthToken,
  } = useSignup();

  const [cardholderName, setCardholderName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    if (!cardholderName.trim()) {
      console.error("Please enter the cardholder name");
      return;
    }

    setIsSubmitting(true);

    try {
      // Create payment method
      const { error: paymentMethodError, paymentMethod } =
        await stripe.createPaymentMethod({
          type: "card",
          card: elements.getElement(CardElement)!,
          billing_details: {
            name: cardholderName,
          },
        });

      if (paymentMethodError) {
        throw new Error(paymentMethodError.message);
      }

      // Get auth token
      const authToken = getAuthToken();
      console.log("PaymentForm: Auth token retrieved:", {
        authToken,
        hasToken: !!authToken,
      });

      if (!authToken) {
        console.error("PaymentForm: No auth token found");
        throw new Error(
          "User not authenticated. Please complete signup first."
        );
      }

      console.log(
        "PaymentForm: Creating subscription with planId:",
        planId,
        "and paymentMethodId:",
        paymentMethod.id
      );
      // Create subscription with auth token
      const result = await createStripeSubscription(planId, paymentMethod.id);

      if (result.success) {
        onSuccess();
      } else {
        throw new Error(result.error || "Payment failed");
      }
    } catch (error) {
      console.error("Payment failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCardholderNameChange = (value: string) => {
    setCardholderName(value);
    if (error) {
      clearErrorState();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Card Element */}
      <div>
        <Label htmlFor="card-element" className="text-sm font-medium">
          Card Information
        </Label>
        <div className="mt-2 p-3 border border-gray-300 rounded-md">
          <CardElement
            id="card-element"
            options={{
              style: {
                base: {
                  fontSize: "16px",
                  color: "#424770",
                  "::placeholder": {
                    color: "#aab7c4",
                  },
                },
                invalid: {
                  color: "#9e2146",
                },
              },
            }}
          />
        </div>
      </div>

      {/* Cardholder Name */}
      <div>
        <Label htmlFor="cardholder-name" className="text-sm font-medium">
          Cardholder Name
        </Label>
        <Input
          id="cardholder-name"
          placeholder="John Doe"
          value={cardholderName}
          onChange={(e) => handleCardholderNameChange(e.target.value)}
          className="mt-2"
        />
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={isSubmitting || isLoading || !stripe}
        className="w-full bg-[#4A48FF] hover:bg-[#4A48FF] text-white font-bold py-3 rounded-xl"
      >
        {isSubmitting || isLoading
          ? "Processing Payment..."
          : "Start Free Trial"}
      </Button>
    </form>
  );
}

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const planId = searchParams.get("plan");

  const {
    selectedPlan,
    isLoading,
    error,
    clearErrorState,
    canProceedToCheckout,
    isAuthenticated: signupIsAuthenticated,
  } = useSignup();

  const { isAuthenticated, isLoading: authLoading } = useAuth();

  // Check authentication and redirect if not authenticated
  useEffect(() => {
    // Wait for auth loading to complete
    if (authLoading) {
      return;
    }

    // Check if we have auth data in localStorage but Redux state is not yet initialized
    // This handles the race condition where localStorage has data but Redux hasn't loaded it yet
    const hasStoredAuth = typeof window !== "undefined" && (
      localStorage.getItem("access_token") || localStorage.getItem("authToken")
    );

    // If we have stored auth but Redux says not authenticated, wait a bit for initialization
    if (hasStoredAuth && !isAuthenticated) {
      console.log("Auth data found in localStorage but Redux not initialized yet, waiting...");
      return;
    }

    // Check if user is authenticated using Redux auth store
    if (!isAuthenticated) {
      console.log("User is not authenticated, redirecting to signin");
      router.push("/auth/signin");
      return;
    }

    // If user is authenticated, they should be allowed to proceed to checkout
    // regardless of Redux signup state, as the signup process is complete
    if (isAuthenticated) {
      console.log("User is authenticated, allowing access to checkout");
      // Don't redirect - allow user to proceed with checkout
      return;
    }

    // If user is not authenticated and missing signup data, redirect to meet-agent
    if (!canProceedToCheckout && !isAuthenticated) {
      console.log("User is not authenticated and missing signup data, redirecting to meet-agent");
      router.push("/signup/meet-agent");
    }
  }, [canProceedToCheckout, router, isAuthenticated, authLoading]);

  // Get plan details based on planId
  const getPlanDetails = () => {
    const plans = {
      essential: { name: "Essential", price: "$99", period: "per month" },
      plus: { name: "Plus", price: "$299", period: "per month" },
      elite: { name: "Elite", price: "$499", period: "per month" },
    };
    return plans[planId as keyof typeof plans] || plans.plus;
  };

  const planDetails = getPlanDetails();

  const handlePaymentSuccess = () => {
    // Redirect to dashboard after successful payment
    router.push("/dashboard");
  };

  // Note: Authentication check is now handled in the useEffect above

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full mx-auto">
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
          <SignupProgress currentStep={5} />
        </div>

        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 font-manrope">
            Complete Your Setup
          </h1>
          <p className="text-gray-600 text-lg font-medium max-w-2xl mx-auto">
            Start your 7-day free trial. No charges until your trial ends.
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Payment Form */}
          <div>
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-bold">
                  Payment Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Elements stripe={stripePromise}>
                  <PaymentForm
                    planId={planId || "plus"}
                    onSuccess={handlePaymentSuccess}
                  />
                </Elements>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-bold">
                  Order Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Plan Details */}
                <div className="border-b pb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold">
                      {planDetails.name} Plan
                    </span>
                    <span className="text-2xl font-bold text-[#4A48FF]">
                      {planDetails.price}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm">{planDetails.period}</p>
                </div>

                {/* Trial Information */}
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <CheckIcon className="w-5 h-5 text-blue-600" />
                    <span className="font-semibold text-blue-900">
                      7-Day Free Trial
                    </span>
                  </div>
                  <p className="text-blue-700 text-sm">
                    Start using all features immediately. No charges until your
                    trial ends.
                  </p>
                </div>

                {/* Security Features */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <LockIcon className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-gray-600">
                      256-bit SSL encryption
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <ShieldIcon className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-gray-600">
                      PCI DSS compliant
                    </span>
                  </div>
                </div>

                {/* Total */}
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">Total</span>
                    <span className="text-xl font-bold text-[#4A48FF]">
                      $0.00
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm">Free for 7 days</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-8 mb-8">
          <p className="text-gray-600 text-sm">
            By clicking "Start Free Trial", you agree to our Terms of Service
            and Privacy Policy. You can cancel anytime during your trial period.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="w-full max-w-4xl">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-spin">
                <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full"></div>
              </div>
              <h2 className="text-xl font-semibold mb-2">Loading...</h2>
              <p className="text-gray-600">
                Please wait while we process your request.
              </p>
            </div>
          </div>
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
