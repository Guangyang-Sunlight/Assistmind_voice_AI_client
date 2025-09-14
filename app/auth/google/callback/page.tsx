"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAppDispatch } from "@/lib/store/hooks";
import { googleLogin } from "@/lib/store/slices/authSlice";
import Image from "next/image";

function GoogleCallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleGoogleCallback = async () => {
      try {
        const code = searchParams.get("code");
        const state = searchParams.get("state");
        const error = searchParams.get("error");

        if (error) {
          setError("Google authentication was cancelled or failed");
          setIsLoading(false);
          return;
        }

        if (!code || !state) {
          setError("Invalid authentication response from Google");
          setIsLoading(false);
          return;
        }

        // Verify state parameter
        const storedState = localStorage.getItem("google_oauth_state");
        if (state !== storedState) {
          setError("Invalid state parameter");
          setIsLoading(false);
          return;
        }

        // Clear stored state
        localStorage.removeItem("google_oauth_state");

        // Dispatch Google login action
        const response = await dispatch(googleLogin({ code, state })).unwrap();

        // Redirect based on whether user is new
        if (response.is_new_user) {
          // New user - start from meet-agent but mark as Google OAuth user
          // so they can skip the create-account step later
          console.log("Setting isGoogleOAuthUser flag for new user");
          localStorage.setItem("isGoogleOAuthUser", "true");
          console.log("Redirecting to meet-agent page");
          router.push("/signup/meet-agent");
        } else {
          // Existing user - redirect to dashboard
          console.log("Existing user - redirecting to ai-agent");
          router.push("/ai-agent");
        }
      } catch (error: any) {
        console.error("Google OAuth callback error:", error);
        console.error("Error details:", {
          message: error.message,
          payload: error.payload,
          response: error.response?.data,
          status: error.response?.status,
        });

        // Get more specific error message
        let errorMessage = "Authentication failed. Please try again.";
        if (error.payload?.message) {
          errorMessage = error.payload.message;
        } else if (error.payload) {
          errorMessage = error.payload;
        } else if (error.response?.data?.detail) {
          errorMessage = error.response.data.detail;
        } else if (error.message) {
          errorMessage = error.message;
        }

        setError(errorMessage);
        setIsLoading(false);
      }
    };

    handleGoogleCallback();
  }, [searchParams, dispatch, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-0 sm:p-4">
        <div className="w-full max-w-[1280px] h-[880px] bg-white rounded-none shadow-none overflow-hidden sm:rounded-2xl sm:shadow-2xl">
          <div className="flex h-full">
            {/* Left Column - Video Background */}
            <div className="hidden rounded-2xl lg:flex lg:w-1/2 h-full relative overflow-hidden">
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

            {/* Right Column - Loading Content */}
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

              {/* Loading Content */}
              <div className="flex flex-col items-center justify-center pt-40">
                <div className="text-center max-w-md w-full">
                  <div className="mb-8">
                    <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-spin">
                      <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full"></div>
                    </div>

                    <h1 className="text-2xl font-extrabold text-gray-900 mb-5 sm:text-3xl">
                      Signing you in...
                    </h1>
                    <p className="text-gray-800 font-medium">
                      Please wait while we complete your Google authentication.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-0 sm:p-4">
        <div className="w-full max-w-[1280px] h-[880px] bg-white rounded-none shadow-none overflow-hidden sm:rounded-2xl sm:shadow-2xl">
          <div className="flex h-full">
            {/* Left Column - Video Background */}
            <div className="hidden rounded-2xl lg:flex lg:w-1/2 h-full relative overflow-hidden">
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

            {/* Right Column - Error Content */}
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

              {/* Error Content */}
              <div className="flex flex-col items-center justify-center pt-40">
                <div className="text-center max-w-md w-full">
                  <div className="mb-8">
                    <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg
                        className="w-8 h-8 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </div>

                    <h1 className="text-2xl font-extrabold text-gray-900 mb-5 sm:text-3xl">
                      Authentication Failed
                    </h1>
                    <p className="text-gray-800 font-medium mb-6">{error}</p>

                    <button
                      onClick={() => router.push("/auth/signin")}
                      className="w-full bg-[#4A48FF] text-white font-bold py-3 px-6 rounded-xl hover:bg-[#3A38E8] transition-colors"
                    >
                      Back to Sign In
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export default function GoogleCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center p-0 sm:p-4">
          <div className="w-full max-w-[1280px] h-[880px] bg-white rounded-none shadow-none overflow-hidden sm:rounded-2xl sm:shadow-2xl">
            <div className="flex h-full">
              {/* Left Column - Video Background */}
              <div className="hidden rounded-2xl lg:flex lg:w-1/2 h-full relative overflow-hidden">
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

              {/* Right Column - Loading Content */}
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

                {/* Loading Content */}
                <div className="flex flex-col items-center justify-center pt-40">
                  <div className="text-center max-w-md w-full">
                    <div className="mb-8">
                      <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-spin">
                        <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full"></div>
                      </div>

                      <h1 className="text-2xl font-extrabold text-gray-900 mb-5 sm:text-3xl">
                        Loading...
                      </h1>
                      <p className="text-gray-800 font-medium">
                        Please wait while we process your request.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    >
      <GoogleCallbackContent />
    </Suspense>
  );
}
