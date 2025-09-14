"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

import {
  AIAgentLayout,
  AIAgentHeader,
  AIAgentNavigation,
  AgentProfileStep,
  BusinessDetailsStep,
  BookingSetupStep,
  CallTransferStep,
  AgentAvailabilityStep,
  AgentBehaviorStep,
} from "@/components/ai-agent";

interface DailyHours {
  enabled: boolean;
  startTime: string;
  endTime: string;
}

export default function AIAgentPage() {
  const router = useRouter();
  const mainContentRef = useRef<HTMLDivElement>(null);

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showLoading, setShowLoading] = useState(false);
  const [currentLoadingStep, setCurrentLoadingStep] = useState(0);
  const [agentName, setAgentName] = useState("Luna");
  const [roles, setRoles] = useState(["Receptionist", "Appointment Booker"]);
  const [welcomeMessage, setWelcomeMessage] = useState(
    "Hi, I'm {{agent_name}} from {{company_name}}. How can I help you today?"
  );
  const [selectedVoice, setSelectedVoice] = useState("female-calm");
  const [language, setLanguage] = useState("English");
  const [agentprofileStep, setAgentProfileStep] = React.useState(1);
  const [avatarImage, setAvatarImage] = useState<string | null>(null);
  const [agentInstructions, setAgentInstructions] = useState("");

  // Business Details State
  const [businessName, setBusinessName] = useState("GreenTech Services");
  const [businessPhone, setBusinessPhone] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [businessAddress, setBusinessAddress] = useState(
    "123 King Street W, Toronto"
  );

  // Booking Setup State
  const [calendarPlatform, setCalendarPlatform] = useState("");
  const [isAlternativeLinkEnabled, setIsAlternativeLinkEnabled] =
    useState(false);
  const [alternativeLink, setAlternativeLink] = useState("");
  const [isCalendarDropdownOpen, setIsCalendarDropdownOpen] = useState(false);
  const [connectedPlatforms, setConnectedPlatforms] = useState<string[]>([]);

  // Call Transfer State
  const [callTransferNumber, setCallTransferNumber] = useState("+1 (647) 444-");
  const [selectedServices, setSelectedServices] = useState([
    "AC Repair",
    "Electrician",
    "Carpenter",
  ]);
  const [availableServices] = useState([
    "AC Repair",
    "Electrician",
    "Carpenter",
    "Plumber",
    "HVAC",
    "Roofing",
  ]);
  const [newService, setNewService] = useState("");

  // Core Services State
  const [coreServices, setCoreServices] = useState([
    "AC Repair",
    "Electrician",
    "Carpenter",
  ]);
  const [availableCoreServices] = useState([
    "AC Repair",
    "Electrician",
    "Carpenter",
    "Plumber",
    "HVAC",
    "Roofing",
    "Painting",
    "Cleaning",
    "Landscaping",
  ]);
  const [newCoreService, setNewCoreService] = useState("");
  const [isCoreServicesDropdownOpen, setIsCoreServicesDropdownOpen] =
    useState(false);

  // Clarifying Questions State
  const [clarifyingQuestions, setClarifyingQuestions] = useState([
    "What kind of repair do you need?",
    "What kind of repair do you need?",
    "What kind of repair do you need?",
  ]);
  const [newQuestion, setNewQuestion] = useState("");

  // Agent Availability State
  const [is247Available, setIs247Available] = useState(true);
  const [customHours, setCustomHours] = useState(true);

  // Custom Hours State
  const [dailyHours, setDailyHours] = useState({
    monday: { enabled: true, startTime: "09:00", endTime: "22:00" },
    tuesday: { enabled: true, startTime: "09:00", endTime: "22:00" },
    wednesday: { enabled: true, startTime: "09:00", endTime: "22:00" },
    thursday: { enabled: true, startTime: "09:00", endTime: "22:00" },
    friday: { enabled: true, startTime: "09:00", endTime: "22:00" },
    saturday: { enabled: true, startTime: "09:00", endTime: "22:00" },
    sunday: { enabled: true, startTime: "09:00", endTime: "22:00" },
  });

  // Check if agent is already set up and redirect if needed
  useEffect(() => {
    // Check if agent is already configured (you can modify this logic based on your needs)
    const isAgentSetup =
      localStorage.getItem("agentSetup") === "true" ||
      sessionStorage.getItem("agentSetup") === "true";

    if (isAgentSetup) {
      router.push("/ai-agent/agentdetail");
    }
  }, [router]);

  // Scroll to top when step changes
  useLayoutEffect(() => {
    const main = document.querySelector("main.flex-1.overflow-auto");
    if (main) {
      (main as HTMLElement).scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [agentprofileStep]);

  // Handle body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add("mobile-menu-open");
    } else {
      document.body.classList.remove("mobile-menu-open");
    }

    return () => {
      document.body.classList.remove("mobile-menu-open");
    };
  }, [isMobileMenuOpen]);

  // Handle click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (isCalendarDropdownOpen && !target.closest(".calendar-dropdown")) {
        setIsCalendarDropdownOpen(false);
      }
      if (
        isCoreServicesDropdownOpen &&
        !target.closest(".core-services-dropdown")
      ) {
        setIsCoreServicesDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isCalendarDropdownOpen, isCoreServicesDropdownOpen]);

  const handleNext = () => {
    setAgentProfileStep(agentprofileStep + 1);
  };

  const handleBack = () => {
    setAgentProfileStep(agentprofileStep - 1);
  };

  const handleLaunch = () => {
    setShowLoading(true);
    setCurrentLoadingStep(0);

    // Simulate step-by-step loading
    const steps = [
      "Loading your business details and preferences...",
      "Customizing call flow and conversation logic...",
      "Syncing with your calendar and integrations...",
      "Setting voice tone and personalization...",
      "Running final checks — your agent is almost ready!",
    ];

    steps.forEach((_, index) => {
      setTimeout(() => {
        setCurrentLoadingStep(index + 1);
      }, (index + 1) * 500); // 2 seconds per step
    });

    // Navigate after all steps complete
    setTimeout(() => {
      // Mark agent as set up
      localStorage.setItem("agentSetup", "true");
      sessionStorage.setItem("agentSetup", "true");

      router.push("/ai-agent/agentdetail");
    }, (steps.length + 1) * 500);
  };

  const handleTest = () => {
    console.log("Testing agent...");
  };

  const handleConnectPlatform = (platform: string) => {
    if (!connectedPlatforms.includes(platform)) {
      setConnectedPlatforms([...connectedPlatforms, platform]);
      setCalendarPlatform(platform);
      setIsCalendarDropdownOpen(false);
    }
  };

  const handleAddCoreService = () => {
    if (
      newCoreService.trim() &&
      !coreServices.includes(newCoreService.trim())
    ) {
      setCoreServices([...coreServices, newCoreService.trim()]);
      setNewCoreService("");
      setIsCoreServicesDropdownOpen(false);
    }
  };

  const handleRemoveCoreService = (service: string) => {
    setCoreServices(coreServices.filter((s) => s !== service));
  };

  const handleSelectCoreService = (service: string) => {
    if (!coreServices.includes(service)) {
      setCoreServices([...coreServices, service]);
    }
    setIsCoreServicesDropdownOpen(false);
  };

  const handleDailyHoursChange = (hours: Record<string, DailyHours>) => {
    setDailyHours(hours as typeof dailyHours);
  };

  // Show loading screen
  if (showLoading) {
    return (
      <>
        <style jsx>{`
          @keyframes slideInFromBottom {
            0% {
              opacity: 0;
              transform: translateY(20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes slideOutToTop {
            0% {
              opacity: 1;
              transform: translateY(0);
            }
            100% {
              opacity: 0;
              transform: translateY(-20px);
            }
          }

          @keyframes fadeInScale {
            0% {
              opacity: 0;
              transform: scale(0.5);
            }
            100% {
              opacity: 1;
              transform: scale(1);
            }
          }
        `}</style>
        <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 ">
          <div className="bg-white rounded-3xl p-4 pb-6 max-w-xl w-full text-center shadow-2xl sm:p-10 sm:pb-10">
            {/* Logo */}
            <div className="">
              <div className="flex justify-center items-center">
                <div>
                  <Image
                    src="/images/logo2.svg"
                    alt="logo"
                    width={100}
                    height={100}
                    className="w-[460px] h-[79px]"
                  />
                </div>
              </div>
            </div>

            <div className="loader my-16 sm:my-32 md:my-36 ">
              <figure className="iconLoaderProgress ">
                {/* Mobile SVG */}
                <svg
                  className="iconLoaderProgressFirst sm:hidden"
                  width="160"
                  height="160"
                  viewBox="0 0 160 160"
                >
                  <circle cx="80" cy="80" r="65"></circle>
                </svg>
                {/* Desktop SVG */}
                <svg
                  className="iconLoaderProgressFirst hidden sm:block"
                  width="240"
                  height="240"
                  viewBox="0 0 240 240"
                >
                  <circle cx="120" cy="120" r="100"></circle>
                </svg>

                {/* Mobile SVG */}
                <svg
                  className="iconLoaderProgressSecond sm:hidden"
                  width="160"
                  height="160"
                  viewBox="0 0 160 160"
                >
                  <circle cx="80" cy="80" r="65"></circle>
                </svg>
                {/* Desktop SVG */}
                <svg
                  className="iconLoaderProgressSecond hidden sm:block"
                  width="240"
                  height="240"
                  viewBox="0 0 240 240"
                >
                  <circle cx="120" cy="120" r="100"></circle>
                </svg>
              </figure>
            </div>

            {/* Main Message */}
            <h2 className="text-2xl font-extrabold text-gray-900 mb-6 leading-10 sm:text-3xl">
              Setting up your AI agent...
              <br />
              <span>please wait</span>
            </h2>

            {/* Steps */}
            <div className="space-y-3">
              {[
                "Loading your business details and preferences...",
                "Customizing call flow and conversation logic...",
                "Syncing with your calendar and integrations...",
                "Setting voice tone and personalization...",
                "Running final checks — your agent is almost ready!",
              ]
                .map((step, index) => {
                  let shouldShow = false;
                  let stepType = "";

                  const totalSteps = 5; // Total number of steps

                  if (currentLoadingStep === 0) {
                    // At the beginning: show first 3 steps with first as current
                    shouldShow = index <= 2;
                    stepType = index === 0 ? "current" : "pending";
                  } else if (currentLoadingStep >= totalSteps - 1) {
                    // At the end: show last 3 executed steps
                    shouldShow = index >= totalSteps - 3;
                    stepType =
                      index === totalSteps - 3
                        ? "completed"
                        : index === totalSteps - 2
                        ? "completed"
                        : "completed";
                  } else {
                    // In the middle: show last executed, current, and next pending
                    shouldShow =
                      index === currentLoadingStep - 1 ||
                      index === currentLoadingStep ||
                      index === currentLoadingStep + 1;
                    stepType =
                      index === currentLoadingStep - 1
                        ? "completed"
                        : index === currentLoadingStep
                        ? "current"
                        : "pending";
                  }

                  if (!shouldShow) return null;

                  return (
                    <div
                      key={`${index}-${currentLoadingStep}`}
                      className={`flex items-center space-x-3 transition-all duration-700 ease-out ${
                        stepType === "current"
                          ? "opacity-100"
                          : stepType === "pending"
                          ? "opacity-70"
                          : "opacity-100"
                      }`}
                      style={{
                        animation:
                          currentLoadingStep >= totalSteps - 1
                            ? "none"
                            : stepType === "current"
                            ? "slideInFromBottom 0.7s ease-out"
                            : stepType === "pending"
                            ? "slideInFromBottom 0.7s ease-out"
                            : "slideOutToTop 0.7s ease-out",
                        animationDelay:
                          currentLoadingStep >= totalSteps - 1
                            ? "0ms"
                            : `${index * 150}ms`,
                        transform:
                          stepType === "current"
                            ? "translateY(0)"
                            : stepType === "pending"
                            ? "translateY(0px)"
                            : "translateY(0px)",
                      }}
                    >
                      <div
                        className={`w-5 h-5 min-w-5 min-h-5 rounded-full flex items-center justify-center transition-all duration-500 sm:w-6 sm:h-6 ${
                          stepType === "current"
                            ? "bg-blue-500 scale-105 animate-pulse"
                            : stepType === "pending"
                            ? "bg-gray-400 scale-100"
                            : "bg-[#34c759] scale-110"
                        }`}
                      >
                        {stepType === "current" ? (
                          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                        ) : stepType === "pending" ? (
                          <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                        ) : (
                          <svg
                            className="w-3.5 h-3.5 text-white transition-all duration-300"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                            style={{
                              animation:
                                currentLoadingStep >= totalSteps - 1
                                  ? "none"
                                  : "fadeInScale 0.5s ease-out",
                            }}
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                      </div>
                      <span
                        className={`text-left text-lg font-semibold transition-all duration-500 sm:text-xl ${
                          stepType === "current"
                            ? "text-gray-700 font-semibold"
                            : stepType === "pending"
                            ? "text-gray-600 font-medium"
                            : "text-black font-bold"
                        }`}
                      >
                        {step}
                      </span>
                    </div>
                  );
                })
                .filter(Boolean)}
            </div>
          </div>
        </div>
      </>
    );
  }

  const renderStepContent = () => {
    switch (agentprofileStep) {
      case 1:
        return (
          <AgentProfileStep
            agentName={agentName}
            onAgentNameChange={setAgentName}
            roles={roles}
            onRolesChange={setRoles}
            welcomeMessage={welcomeMessage}
            onWelcomeMessageChange={setWelcomeMessage}
            selectedVoice={selectedVoice}
            onVoiceChange={setSelectedVoice}
            language={language}
            onLanguageChange={setLanguage}
            avatarImage={avatarImage}
            onAvatarChange={setAvatarImage}
          />
        );

      case 2:
        return (
          <div className="space-y-8 mt-8">
            <BusinessDetailsStep
              businessName={businessName}
              onBusinessNameChange={setBusinessName}
              businessPhone={businessPhone}
              onBusinessPhoneChange={setBusinessPhone}
              businessEmail={businessEmail}
              onBusinessEmailChange={setBusinessEmail}
              businessAddress={businessAddress}
              onBusinessAddressChange={setBusinessAddress}
            />

            <BookingSetupStep
              calendarPlatform={calendarPlatform}
              onCalendarPlatformChange={setCalendarPlatform}
              isCalendarDropdownOpen={isCalendarDropdownOpen}
              onCalendarDropdownToggle={() =>
                setIsCalendarDropdownOpen(!isCalendarDropdownOpen)
              }
              connectedPlatforms={connectedPlatforms}
              onConnectPlatform={handleConnectPlatform}
              isAlternativeLinkEnabled={isAlternativeLinkEnabled}
              onAlternativeLinkToggle={setIsAlternativeLinkEnabled}
              alternativeLink={alternativeLink}
              onAlternativeLinkChange={setAlternativeLink}
            />

            <CallTransferStep
              callTransferNumber={callTransferNumber}
              onCallTransferNumberChange={setCallTransferNumber}
              coreServices={coreServices}
              onCoreServicesChange={setCoreServices}
              availableCoreServices={availableCoreServices}
              newCoreService={newCoreService}
              onNewCoreServiceChange={setNewCoreService}
              onAddCoreService={handleAddCoreService}
              onRemoveCoreService={handleRemoveCoreService}
              clarifyingQuestions={clarifyingQuestions}
              onClarifyingQuestionsChange={setClarifyingQuestions}
              newQuestion={newQuestion}
              onNewQuestionChange={setNewQuestion}
              onAddQuestion={() => {
                if (
                  newQuestion.trim() &&
                  !clarifyingQuestions.includes(newQuestion.trim())
                ) {
                  setClarifyingQuestions([
                    ...clarifyingQuestions,
                    newQuestion.trim(),
                  ]);
                  setNewQuestion("");
                }
              }}
            />

            <AgentAvailabilityStep
              is247Available={is247Available}
              on247AvailableChange={setIs247Available}
              dailyHours={dailyHours}
              onDailyHoursChange={handleDailyHoursChange}
            />
          </div>
        );

      case 3:
        return (
          <AgentBehaviorStep
            agentName={agentName}
            roles={roles}
            selectedServices={selectedServices}
            agentInstructions={agentInstructions}
            onAgentInstructionsChange={setAgentInstructions}
            onTest={handleTest}
            onLaunch={handleLaunch}
            showLoading={showLoading}
          />
        );

      default:
        return null;
    }
  };

  return (
    <AIAgentLayout
      sidebarCollapsed={sidebarCollapsed}
      onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
      isMobileMenuOpen={isMobileMenuOpen}
      onMobileClose={() => setIsMobileMenuOpen(false)}
      onMobileMenuToggle={() => setIsMobileMenuOpen(true)}
    >
      {/* Header Section */}
      <AIAgentHeader currentStep={agentprofileStep} />

      {/* Step Content */}
      {renderStepContent()}

      {/* Navigation - Only show for steps 1 and 2 */}
      {agentprofileStep < 3 && (
        <AIAgentNavigation
          currentStep={agentprofileStep}
          onNext={handleNext}
          onBack={handleBack}
          onLaunch={handleLaunch}
          onTest={handleTest}
          isLoading={showLoading}
        />
      )}
    </AIAgentLayout>
  );
}
