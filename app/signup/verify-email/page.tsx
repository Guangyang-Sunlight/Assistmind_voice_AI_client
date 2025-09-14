"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, CheckCircle, RefreshCw, XCircle } from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";
import { useAppDispatch } from "@/lib/store/hooks";
import { setCredentials } from "@/lib/store/slices/authSlice";
import { emailVerificationApi } from "@/lib/api/emailVerification";

function VerifyEmailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const email = searchParams.get("email");
  const token = searchParams.get("token");
  const [isResending, setIsResending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState<
    "pending" | "success" | "error" | "waiting"
  >("waiting");
  const [errorMessage, setErrorMessage] = useState("");

  // Handle email verification when token is present
  useEffect(() => {
    if (token && email) {
      handleEmailVerification();
    }
  }, [token, email]);

  const handleEmailVerification = async () => {
    if (!token || !email) {
      setVerificationStatus("error");
      setErrorMessage("Invalid verification link. Missing token or email.");
      return;
    }

    setIsVerifying(true);
    setVerificationStatus("pending");
    try {
      const response = await emailVerificationApi.verifyEmail({
        token: token,
      });

      if (response.success) {
        setVerificationStatus("success");
        toast.success("Email verified successfully!");

        // If authentication token is provided, set the user as authenticated
        if (response.data?.access_token && response.data?.user) {
          console.log("Email verification: Setting user as authenticated", {
            user: response.data.user,
            token: response.data.access_token?.substring(0, 20) + "..."
          });

          // Store in localStorage first
          localStorage.setItem("access_token", response.data.access_token);
          localStorage.setItem("authToken", response.data.access_token);
          localStorage.setItem("user", JSON.stringify(response.data.user));

          // Update Redux auth state
          dispatch(
            setCredentials({
              user: response.data.user,
              token: response.data.access_token,
            })
          );

          // Force a small delay to ensure Redux state is updated
          setTimeout(() => {
            console.log("Email verification: Redux state should be updated now");
          }, 100);

          console.log("Email verification: Auth state updated, redirecting to activate-plan in 2 seconds");
        } else {
          console.log("Email verification: No auth token provided in response");
        }

        // Check if user already has auth tokens in localStorage
        const hasExistingAuth = typeof window !== "undefined" && (
          localStorage.getItem("access_token") || localStorage.getItem("authToken")
        );

        if (hasExistingAuth) {
          console.log("Email verification: User already has auth tokens, redirecting to activate-plan");
          // User already has auth tokens, go directly to activate-plan
          setTimeout(() => {
            console.log("DEBUG: Email verification redirecting to activate-plan");
            router.push("/signup/activate-plan");
          }, 2000);
        } else {
          console.log("Email verification: No existing auth tokens, redirecting to meet-agent");
          // No auth tokens, go to meet-agent to start signup flow
          setTimeout(() => {
            console.log("DEBUG: Email verification redirecting to meet-agent");
            router.push("/signup/meet-agent");
          }, 2000);
        }
      } else {
        setVerificationStatus("error");
        setErrorMessage(response.message || "Failed to verify email");
        toast.error(response.message || "Failed to verify email");
      }
    } catch (error) {
      setVerificationStatus("error");
      setErrorMessage("An error occurred while verifying your email");
      toast.error("An error occurred while verifying your email");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResendVerification = async () => {
    if (!email) {
      toast.error("No email address found");
      return;
    }

    setIsResending(true);
    try {
      const response = await emailVerificationApi.sendVerification({
        email: email,
      });

      if (response.success) {
        toast.success("Verification email sent successfully!");
      } else {
        toast.error(response.message || "Failed to resend verification email");
      }
    } catch (error) {
      toast.error("An error occurred while resending the verification email");
    } finally {
      setIsResending(false);
    }
  };

  const handleGoToSignin = () => {
    router.push("/auth/signin");
  };

  const handleGoToActivatePlan = () => {
    router.push("/signup/activate-plan");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="flex items-center justify-center mb-8">
          <Image
            src="/images/logo2.svg"
            alt="AssistMind AI"
            width={263}
            height={42}
            className="w-[263px] h-[42px]"
          />
        </div>

        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              {verificationStatus === "waiting" && (
                <Mail className="h-8 w-8 text-blue-600" />
              )}
              {verificationStatus === "pending" && (
                <RefreshCw className="h-8 w-8 text-blue-600 animate-spin" />
              )}
              {verificationStatus === "success" && (
                <CheckCircle className="h-8 w-8 text-green-600" />
              )}
              {verificationStatus === "error" && (
                <XCircle className="h-8 w-8 text-red-600" />
              )}
            </div>
            <CardTitle className="text-2xl font-bold">
              {verificationStatus === "waiting" && "Check Your Email"}
              {verificationStatus === "pending" && "Verifying Your Email"}
              {verificationStatus === "success" && "Email Verified!"}
              {verificationStatus === "error" && "Verification Failed"}
            </CardTitle>
            <p className="text-gray-600 mt-2">
              {verificationStatus === "waiting" &&
                "We've sent a verification link to your email address"}
              {verificationStatus === "pending" &&
                "Please wait while we verify your email address..."}
              {verificationStatus === "success" &&
                "Your email has been successfully verified!"}
              {verificationStatus === "error" &&
                "We couldn't verify your email address"}
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {email && (
              <div className="text-center">
                <p className="text-sm text-gray-500">
                  Verification email sent to:
                </p>
                <p className="font-medium text-gray-900">{email}</p>
              </div>
            )}

            {verificationStatus === "waiting" && (
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Check your inbox
                    </p>
                    <p className="text-sm text-gray-500">
                      Look for an email from AssistMind AI with the subject
                      "Verify Your Email Address"
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Click the verification link
                    </p>
                    <p className="text-sm text-gray-500">
                      This will verify your email and redirect you to continue
                      with your plan selection
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Check your spam folder
                    </p>
                    <p className="text-sm text-gray-500">
                      If you don't see the email, check your spam or junk folder
                    </p>
                  </div>
                </div>
              </div>
            )}

            {verificationStatus === "success" && (
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Email verified successfully
                    </p>
                    <p className="text-sm text-gray-500">
                      You can now proceed to set up your AI agent
                    </p>
                  </div>
                </div>
              </div>
            )}

            {verificationStatus === "error" && (
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <XCircle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Verification failed
                    </p>
                    <p className="text-sm text-gray-500">{errorMessage}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-3">
              {verificationStatus === "success" && (
                <Button onClick={handleGoToActivatePlan} className="w-full">
                  Continue to Set Up Agent
                </Button>
              )}

              {(verificationStatus === "waiting" ||
                verificationStatus === "error") && (
                <>
                  <Button
                    onClick={handleResendVerification}
                    variant="outline"
                    className="w-full"
                    disabled={isResending}
                  >
                    {isResending ? (
                      <>
                        <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Mail className="mr-2 h-4 w-4" />
                        Resend Verification Email
                      </>
                    )}
                  </Button>

                  <Button
                    onClick={handleGoToSignin}
                    variant="ghost"
                    className="w-full"
                  >
                    Back to Sign In
                  </Button>
                </>
              )}

              {verificationStatus === "pending" && (
                <Button
                  onClick={handleGoToSignin}
                  variant="ghost"
                  className="w-full"
                >
                  Back to Sign In
                </Button>
              )}
            </div>

            <div className="text-center">
              <p className="text-xs text-gray-500">
                {verificationStatus === "error" &&
                  "If you continue to have issues, please contact support."}
                {verificationStatus === "success" &&
                  "Redirecting you to set up your AI agent..."}
                {verificationStatus === "pending" &&
                  "This may take a few moments..."}
                {verificationStatus === "waiting" &&
                  "Didn't receive the email? Check your spam folder or contact support."}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="w-full max-w-md">
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-spin">
                    <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full"></div>
                  </div>
                  <h2 className="text-xl font-semibold mb-2">Loading...</h2>
                  <p className="text-gray-600">
                    Please wait while we process your request.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      }
    >
      <VerifyEmailContent />
    </Suspense>
  );
}
