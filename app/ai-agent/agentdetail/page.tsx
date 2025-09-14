"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip as ChatTooltip,
  Legend,
  Filler,
} from "chart.js";
import {
  Play,
  X,
  Check,
  Pause,
  Phone as PhoneIcon,
  Info,
  ChevronDown,
} from "lucide-react";

import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import Header from "@/components/header/header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { MobileFriendlyTooltip } from "@/components/ui/mobile-friendly-tooltip";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  ChatTooltip,
  Legend,
  Filler
);

export default function AgentDetailPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("agent-profile");
  const [isAgentPaused, setIsAgentPaused] = useState(false);

  // Agent Profile State
  const [agentName, setAgentName] = useState("Emily");
  const [voiceType, setVoiceType] = useState("Professional Female");
  const [firstMessage, setFirstMessage] = useState(
    "Hello! I'm Satya, your AI assistant. How can I help you today?"
  );
  const [aiPrompt, setAiPrompt] = useState(
    "You are a helpful customer service representative. Be professional, friendly, and efficient. Always ask for clarification if you're unsure about what the customer needs."
  );
  const [avatarImage, setAvatarImage] = useState<string | null>(null);

  // Business Details State
  const [businessName, setBusinessName] = useState("AI Voice");
  const [phoneNumber, setPhoneNumber] = useState("+1-555-123-4567");
  const [address, setAddress] = useState("123 Main St, City, State 12345");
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
    "Painting",
    "Cleaning",
    "Landscaping",
  ]);
  const [newService, setNewService] = useState("");
  const [isCoreServicesDropdownOpen, setIsCoreServicesDropdownOpen] =
    useState(false);
  const [filteredServices, setFilteredServices] = useState<string[]>([]);
  const [clarifyingQuestions, setClarifyingQuestions] = useState([
    "What kind of repair do you need?",
    "What kind of repair do you need?",
    "What kind of repair do you need?",
  ]);
  const [newQuestion, setNewQuestion] = useState("");
  const [calendarPlatform, setCalendarPlatform] = useState("gohighlevel");
  const [isAlternativeLinkEnabled, setIsAlternativeLinkEnabled] =
    useState(false);
  const [alternativeLink, setAlternativeLink] = useState("");
  const [isGoHighLevelConnected, setIsGoHighLevelConnected] = useState(true);
  const [isCalendarDropdownOpen, setIsCalendarDropdownOpen] = useState(false);
  const [connectedPlatforms, setConnectedPlatforms] = useState<string[]>([
    "gohighlevel",
  ]);

  // Contact Notifications State
  const [smsNotifications, setSmsNotifications] = useState("+1-555-123-4567");
  const [emailNotifications, setEmailNotifications] =
    useState("admin@acmecorp.com");
  const [callTransferNumber, setCallTransferNumber] =
    useState("+1-555-123-4567");
  const [assignedNumber, setAssignedNumber] = useState("+1-555-123-4567");

  // Agent Availability State
  const [is247Available, setIs247Available] = useState(true);
  const [dailyHours, setDailyHours] = useState({
    monday: { enabled: true, startTime: "09:00", endTime: "22:00" },
    tuesday: { enabled: true, startTime: "09:00", endTime: "22:00" },
    wednesday: { enabled: true, startTime: "09:00", endTime: "22:00" },
    thursday: { enabled: true, startTime: "09:00", endTime: "22:00" },
    friday: { enabled: true, startTime: "09:00", endTime: "22:00" },
    saturday: { enabled: true, startTime: "09:00", endTime: "22:00" },
    sunday: { enabled: true, startTime: "09:00", endTime: "22:00" },
  });
  const [timezone, setTimezone] = useState("Eastern Time (ET)");

  // Controls State
  const [blockedNumbers, setBlockedNumbers] = useState([
    "+1-555-123-4567",
    "+1-555-123-4567",
    "+1-555-123-4567",
  ]);
  const [newBlockedNumber, setNewBlockedNumber] = useState("");
  const [maxCallDuration, setMaxCallDuration] = useState("5 Minutes");
  const [detectVoicemails, setDetectVoicemails] = useState(true);
  const [blockTollFree, setBlockTollFree] = useState(true);

  // Filter services based on input
  useEffect(() => {
    if (newService.trim()) {
      const filtered = availableServices.filter(
        (service) =>
          service.toLowerCase().includes(newService.toLowerCase()) &&
          !selectedServices.includes(service)
      );
      setFilteredServices(filtered);
    } else {
      setFilteredServices([]);
    }
  }, [newService, availableServices, selectedServices]);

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

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        alert("Please select an image file");
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert("Image size should be less than 5MB");
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        setAvatarImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const addService = () => {
    if (newService && !selectedServices.includes(newService)) {
      setSelectedServices([...selectedServices, newService]);
      setNewService("");
      setIsCoreServicesDropdownOpen(false);
    }
  };

  const removeService = (serviceToRemove: string) => {
    setSelectedServices(
      selectedServices.filter((service) => service !== serviceToRemove)
    );
  };

  const handleServiceInputChange = (value: string) => {
    setNewService(value);
    setIsCoreServicesDropdownOpen(true);
  };

  const handleSelectService = (service: string) => {
    setNewService(service);
    setIsCoreServicesDropdownOpen(false);
  };

  const handleAddService = () => {
    if (newService.trim() && !selectedServices.includes(newService.trim())) {
      addService();
      setIsCoreServicesDropdownOpen(false);
    }
  };

  const handleServiceKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddService();
    } else if (e.key === "Escape") {
      setIsCoreServicesDropdownOpen(false);
    }
  };

  const addQuestion = () => {
    if (newQuestion && !clarifyingQuestions.includes(newQuestion)) {
      setClarifyingQuestions([...clarifyingQuestions, newQuestion]);
      setNewQuestion("");
    }
  };

  const removeQuestion = (index: number) => {
    setClarifyingQuestions(clarifyingQuestions.filter((_, i) => i !== index));
  };

  const addBlockedNumber = () => {
    if (newBlockedNumber && !blockedNumbers.includes(newBlockedNumber)) {
      setBlockedNumbers([...blockedNumbers, newBlockedNumber]);
      setNewBlockedNumber("");
    }
  };

  const removeBlockedNumber = (numberToRemove: string) => {
    setBlockedNumbers(
      blockedNumbers.filter((number) => number !== numberToRemove)
    );
  };

  const handleConnectPlatform = (platform: string) => {
    if (!connectedPlatforms.includes(platform)) {
      setConnectedPlatforms([...connectedPlatforms, platform]);
      setCalendarPlatform(platform);
      setIsCalendarDropdownOpen(false);
    }
  };

  const handleCalendarDropdownToggle = () => {
    setIsCalendarDropdownOpen(!isCalendarDropdownOpen);
  };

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

  // Auto-enable alternative link when no calendar is connected
  useEffect(() => {
    if (connectedPlatforms.length === 0 && !isAlternativeLinkEnabled) {
      setIsAlternativeLinkEnabled(true);
    }
  }, [connectedPlatforms.length, isAlternativeLinkEnabled]);

  // Check if agent is already set up and assign phone number
  useEffect(() => {
    const isAgentSetup =
      localStorage.getItem("agentSetup") === "true" ||
      sessionStorage.getItem("agentSetup") === "true";

    if (isAgentSetup) {
      setAssignedNumber("+1-888-898-7669");
    }
  }, []);

  const renderTabContent = () => {
    switch (activeTab) {
      case "agent-profile":
        return (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {/* Left Column - Identity & Voice */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-md p-4 sm:p-6">
              {/* Header */}
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Identity & Voice
              </h3>

              {/* Agent Avatar and Name */}
              <div className="flex flex-col items-center gap-5 mb-5 sm:flex-row">
                <div className="relative group">
                  <Avatar className="w-[82px] h-[82px] cursor-pointer">
                    <AvatarImage
                      src={avatarImage || "/images/user-profile.jpg"}
                    />
                    <AvatarFallback className="bg-blue-600 text-white">
                      SM
                    </AvatarFallback>
                  </Avatar>
                  {/* Edit overlay */}
                  <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                      />
                    </svg>
                  </div>
                  {/* Hidden file input */}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                </div>
                <div className="flex-1 w-full">
                  <Label className="flex items-center gap-2 text-sm sm:text-base font-bold text-gray-700 mb-2">
                    Agent Name
                    <MobileFriendlyTooltip content="Enter the name your AI agent will use to introduce themselves">
                      <Info
                        className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                        strokeWidth={3}
                      />
                    </MobileFriendlyTooltip>
                  </Label>
                  <Input
                    value={agentName}
                    onChange={(e) => setAgentName(e.target.value)}
                    className="px-4 py-3.5 border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF]"
                  />
                </div>
                <div className="flex-1 w-full">
                  <Label className="flex items-center gap-2 text-sm sm:text-base font-bold text-gray-700 mb-2">
                    Voice Type
                    <MobileFriendlyTooltip content="Select the voice profile that best fits your brand tone">
                      <Info
                        className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                        strokeWidth={3}
                      />
                    </MobileFriendlyTooltip>
                  </Label>
                  <Select value={voiceType} onValueChange={setVoiceType}>
                    <SelectTrigger className="px-4 py-3.5 border-gray-300 text-base rounded-xl focus:border-[#4A48FF] focus:ring-[#4A48FF]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Professional Female">
                        Professional Female
                      </SelectItem>
                      <SelectItem value="Professional Male">
                        Professional Male
                      </SelectItem>
                      <SelectItem value="Friendly Female">
                        Friendly Female
                      </SelectItem>
                      <SelectItem value="Friendly Male">
                        Friendly Male
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Check Voice */}
              <div className="mb-4">
                <Label className="flex items-center gap-2 text-sm sm:text-base font-bold text-gray-700 mb-2">
                  Check Voice
                  <MobileFriendlyTooltip content="Click to hear a sample of your selected voice">
                    <Info
                      className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                      strokeWidth={3}
                    />
                  </MobileFriendlyTooltip>
                </Label>
                <Button
                  variant="outline"
                  className="w-full h-14 px-4 py-3.5 rounded-xl font-manrope font-bold border-gray-300 text-[#4A48FF] hover:bg-gray-50"
                >
                  <Play className="h-4 w-4 mr-2 text-[#4A48FF]" />
                  Voice Preview
                </Button>
              </div>

              {/* First Message */}
              <div className="mb-4">
                <Label className="flex items-center gap-2 text-sm sm:text-base font-bold text-gray-700 mb-2">
                  First Message
                  <MobileFriendlyTooltip content="This is the greeting your agent uses to start a call. Keep it warm and professional">
                    <Info
                      className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                      strokeWidth={3}
                    />
                  </MobileFriendlyTooltip>
                </Label>
                <Textarea
                  value={firstMessage}
                  onChange={(e) => setFirstMessage(e.target.value)}
                  className="px-4 py-3.5 border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF] min-h-[100px] resize-none"
                />
              </div>

              {/* AI Prompt */}
              <div>
                <Label className="flex items-center gap-2 text-sm sm:text-base font-bold text-gray-700 mb-2">
                  AI Prompt
                  <MobileFriendlyTooltip content="This prompt is auto-generated using your inputs, website, and Google Profile. You can edit it as needed (Max 8000 characters)">
                    <Info
                      className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                      strokeWidth={3}
                    />
                  </MobileFriendlyTooltip>
                </Label>
                <div className="space-y-3">
                  <Textarea
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    className="resize-y px-4 py-3.5 border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF] min-h-[400px]"
                    maxLength={8000}
                  />
                  <div className="flex items-center space-x-3">
                    <Info
                      className="w-5 h-5 text-[#f04438] cursor-pointer"
                      strokeWidth={2.5}
                    />
                    <span className="text-base text-[#f04438] font-manrope font-medium">
                      8000-character limit
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Business Details, Contact Notifications, Agent Availability */}
            <div className="space-y-6">
              {/* Business Details Section */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-md p-4 sm:p-6">
                <h3 className="text-3xl font-manrope font-bold text-gray-900 mb-11">
                  Business Details
                </h3>

                <div className="flex flex-col gap-6 sm:gap-10">
                  {/* Business Name */}
                  <div className="flex flex-col gap-6 sm:flex-row">
                    <div className="flex-1">
                      <Label className="flex items-center gap-2 text-sm sm:text-base font-bold text-gray-700 mb-2">
                        Business Name
                        <MobileFriendlyTooltip content="The name your AI agent will reference in calls">
                          <Info
                            className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                            strokeWidth={3}
                          />
                        </MobileFriendlyTooltip>
                      </Label>
                      <Input
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        className="px-4 py-3.5 border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF]"
                      />
                    </div>

                    {/* Phone Number */}
                    <div className="flex-1">
                      <Label className="flex items-center gap-2 text-sm sm:text-base font-bold text-gray-700 mb-2">
                        Phone Number
                        <MobileFriendlyTooltip content="Your main business phone number for display or call back">
                          <Info
                            className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                            strokeWidth={3}
                          />
                        </MobileFriendlyTooltip>
                      </Label>
                      <Input
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="px-4 py-3.5 border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF]"
                      />
                    </div>
                  </div>

                  {/* Address */}
                  <div>
                    <Label className="flex items-center gap-2 text-sm sm:text-base font-bold text-gray-700 mb-2">
                      Address
                      <MobileFriendlyTooltip content="Used to personalize responses or for service area context">
                        <Info
                          className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                          strokeWidth={3}
                        />
                      </MobileFriendlyTooltip>
                    </Label>
                    <Input
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="px-4 py-3.5 border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF]"
                    />
                  </div>

                  {/* Core Services */}
                  <div>
                    <Label className="flex items-center gap-2 text-sm sm:text-base font-bold text-gray-700 mb-2">
                      Core Services
                      <MobileFriendlyTooltip content="Add the services your business offers so the agent can properly respond">
                        <Info
                          className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                          strokeWidth={3}
                        />
                      </MobileFriendlyTooltip>
                    </Label>
                    <div className="flex flex-col items-start gap-4 mb-3 sm:flex-row sm:items-center">
                      <div className="relative core-services-dropdown">
                        <Input
                          value={newService}
                          onChange={(e) =>
                            handleServiceInputChange(e.target.value)
                          }
                          onKeyDown={handleServiceKeyDown}
                          onFocus={() => setIsCoreServicesDropdownOpen(true)}
                          placeholder="Type or select a service"
                          className="px-4 py-3.5 border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF] rounded-xl pr-10"
                        />
                        <button
                          onClick={() =>
                            setIsCoreServicesDropdownOpen(
                              !isCoreServicesDropdownOpen
                            )
                          }
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${isCoreServicesDropdownOpen ? "rotate-180" : ""
                              }`}
                          />
                        </button>
                        {isCoreServicesDropdownOpen &&
                          (filteredServices.length > 0 ||
                            newService.trim()) && (
                            <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-xl shadow-lg max-h-48 overflow-y-auto">
                              {filteredServices.map((service) => (
                                <div
                                  key={service}
                                  className="px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                                  onClick={() => handleSelectService(service)}
                                >
                                  <span className="text-sm text-gray-700">
                                    {service}
                                  </span>
                                </div>
                              ))}
                              {newService.trim() &&
                                !filteredServices.includes(newService.trim()) &&
                                !selectedServices.includes(
                                  newService.trim()
                                ) && (
                                  <div className="px-4 py-3 bg-blue-50 border-b border-gray-100 last:border-b-0">
                                    <span className="text-sm text-blue-600 font-medium">
                                      Add "{newService.trim()}" as custom
                                      service
                                    </span>
                                  </div>
                                )}
                            </div>
                          )}
                      </div>
                      <Button
                        onClick={handleAddService}
                        disabled={
                          !newService.trim() ||
                          selectedServices.includes(newService.trim())
                        }
                        className="w-28 h-14 text-lg bg-[#4A48FF] hover:bg-[#3a38ef] text-white px-3 py-2 rounded-xl"
                      >
                        + Add
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedServices.map((service, index) => (
                        <div
                          key={index}
                          className="bg-[#EDEDFF] text-[#4A48FF] px-3 py-1 rounded-full flex items-center space-x-1 text-sm"
                        >
                          <span className="font-manrope font-medium">
                            {service}
                          </span>
                          <button
                            onClick={() => removeService(service)}
                            className="ml-1 hover:text-red-500 transition-colors"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Clarifying Questions */}
                  <div>
                    <Label className="flex items-center gap-2 text-sm sm:text-base font-bold text-gray-700 mb-3">
                      Clarifying Questions
                      <MobileFriendlyTooltip content="Add follow-up questions to help the agent qualify leads">
                        <Info
                          className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                          strokeWidth={3}
                        />
                      </MobileFriendlyTooltip>
                    </Label>
                    <div className="space-y-3">
                      <div className="flex flex-col items-start gap-3 mb-3 sm:flex-row sm:items-center sm:gap-4">
                        <Input
                          value={newQuestion}
                          onChange={(e) => setNewQuestion(e.target.value)}
                          className="px-4 py-3.5 border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF]"
                          placeholder="What kind of repair do you need?"
                        />
                        <Button
                          onClick={addQuestion}
                          className="w-28 h-14 text-lg bg-[#4A48FF] hover:bg-[#3a38ef] text-white px-3 py-2 rounded-xl"
                        >
                          + Add
                        </Button>
                      </div>
                      {clarifyingQuestions.map((question, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-2"
                        >
                          <Input
                            value={question}
                            onChange={(e) => {
                              const newQuestions = [...clarifyingQuestions];
                              newQuestions[index] = e.target.value;
                              setClarifyingQuestions(newQuestions);
                            }}
                            className="px-4 py-3.5 border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF]"
                          />
                          <button
                            onClick={() => removeQuestion(index)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Select Calendar Platform */}
                  <div>
                    <Label className="flex items-center gap-2 text-sm sm:text-base font-bold text-gray-700 mb-2">
                      Select Calendar Platform
                      <MobileFriendlyTooltip content="Connect your booking calendar so the agent can schedule appointments automatically">
                        <Info
                          className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                          strokeWidth={3}
                        />
                      </MobileFriendlyTooltip>
                    </Label>

                    {/* Calendar Platform Dropdown */}
                    <div className="relative calendar-dropdown">
                      <Button
                        onClick={handleCalendarDropdownToggle}
                        className="w-full h-14 px-4 py-3 border border-gray-300 rounded-xl bg-white text-left text-base flex items-center justify-between hover:bg-gray-50 focus:outline-none focus:ring-1 focus:ring-[#4A48FF] focus:border-[#4A48FF] mb-3"
                      >
                        <span
                          className={
                            calendarPlatform ? "text-gray-900" : "text-gray-500"
                          }
                        >
                          {calendarPlatform || "Select platform"}
                        </span>
                        <svg
                          className={`w-4 h-4 text-gray-400 transition-transform ${isCalendarDropdownOpen ? "rotate-180" : ""
                            }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </Button>

                      {/* Dropdown Menu */}
                      {isCalendarDropdownOpen && (
                        <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-xl shadow-lg">
                          <div className="p-2 space-y-2">
                            {[
                              {
                                name: "Google Calendar",
                                value: "google-calendar",
                              },
                              { name: "Calendly", value: "calendly" },
                              { name: "GoHighLevel", value: "gohighlevel" },
                            ].map((platform) => (
                              <div
                                key={platform.value}
                                className="flex items-center justify-between p-2 hover:bg-gray-50 rounded"
                              >
                                <span className="text-sm text-gray-700">
                                  {platform.name}
                                </span>
                                <Button
                                  onClick={() =>
                                    handleConnectPlatform(platform.value)
                                  }
                                  className={`px-3 py-1 rounded-xl text-xs font-bold ${connectedPlatforms.includes(platform.value)
                                      ? "bg-[#34c759] text-white cursor-default"
                                      : "bg-[#4A48FF] text-white hover:bg-[#3a38ef]"
                                    }`}
                                  disabled={connectedPlatforms.includes(
                                    platform.value
                                  )}
                                >
                                  {connectedPlatforms.includes(platform.value)
                                    ? "Connected"
                                    : "Connect"}
                                </Button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Connection Status */}
                    <div className="flex items-center mt-2 space-x-2">
                      {connectedPlatforms.length > 0 ? (
                        <>
                          <Check className="w-5 h-5 p-0.5 bg-green-500 rounded-sm flex items-center justify-center text-white" />
                          <span className="text-sm text-[#535862] font-manrope font-bold">
                            {connectedPlatforms[0]} connected
                          </span>
                        </>
                      ) : (
                        <>
                          <X className="w-5 h-5 p-0.5 bg-red-500 rounded-sm flex items-center justify-center text-white" />
                          <span className="text-sm text-[#535862] font-manrope font-bold">
                            Not connected
                          </span>
                        </>
                      )}
                    </div>
                    {/* Alternative Appointment Link */}
                    <div className="mt-4">
                      <Label className="flex items-center gap-2 text-sm sm:text-base font-bold text-gray-700 mb-2">
                        Alternative Appointment Link
                        <MobileFriendlyTooltip content="Toggle to use a manual booking link instead of integrated calendar">
                          <Info
                            className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                            strokeWidth={3}
                          />
                        </MobileFriendlyTooltip>
                      </Label>
                      <div className="flex items-center space-x-3 mb-3">
                        <span className="text-sm text-gray-600">Enable</span>
                        <div
                          className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors ${isAlternativeLinkEnabled
                              ? "bg-[#4A48FF]"
                              : "bg-gray-300"
                            }`}
                          onClick={() =>
                            setIsAlternativeLinkEnabled(
                              !isAlternativeLinkEnabled
                            )
                          }
                        >
                          <div
                            className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${isAlternativeLinkEnabled
                                ? "right-0.5"
                                : "left-0.5"
                              }`}
                          ></div>
                        </div>
                      </div>
                      {isAlternativeLinkEnabled && (
                        <div>
                          <Label className="flex items-center gap-2 text-sm sm:text-base font-bold text-gray-700 mb-2">
                            Booking URL
                          </Label>
                          <Input
                            value={alternativeLink}
                            onChange={(e) => setAlternativeLink(e.target.value)}
                            className="w-full h-14 p-3 border border-gray-300 text-base rounded-xl focus:border-[#4A48FF] focus:ring-[#4A48FF]"
                            placeholder="https://yourwebsite.com/contact"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Notifications Section */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-md p-4 sm:p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  Contact Notifications
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="col-span-1">
                    <Label className="flex items-center gap-2 text-sm sm:text-base font-bold text-gray-700 mb-2">
                      SMS Notifications
                      <MobileFriendlyTooltip content="Add a number to receive real-time SMS updates for incoming calls">
                        <Info
                          className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                          strokeWidth={3}
                        />
                      </MobileFriendlyTooltip>
                    </Label>
                    <Input
                      value={smsNotifications}
                      onChange={(e) => setSmsNotifications(e.target.value)}
                      className="px-4 py-3.5 border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF]"
                    />
                  </div>

                  <div className="col-span-1">
                    <Label className="flex items-center gap-2 text-sm sm:text-base font-bold text-gray-700 mb-2">
                      Email Notifications
                      <MobileFriendlyTooltip content="Add an email to receive call summaries and agent activity updates">
                        <Info
                          className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                          strokeWidth={3}
                        />
                      </MobileFriendlyTooltip>
                    </Label>
                    <Input
                      value={emailNotifications}
                      onChange={(e) => setEmailNotifications(e.target.value)}
                      className="px-4 py-3.5 border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF]"
                    />
                  </div>

                  <div className="col-span-1">
                    <Label className="flex items-center gap-2 text-sm sm:text-base font-bold text-gray-700 mb-2">
                      Call Transfer Number
                      <MobileFriendlyTooltip content="Calls requiring a human will be forwarded to this number">
                        <Info
                          className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                          strokeWidth={3}
                        />
                      </MobileFriendlyTooltip>
                    </Label>
                    <Input
                      value={callTransferNumber}
                      onChange={(e) => setCallTransferNumber(e.target.value)}
                      className="px-4 py-3.5 border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF]"
                    />
                  </div>

                  <div className="col-span-1">
                    <Label className="flex items-center gap-2 text-sm sm:text-base font-bold text-gray-700 mb-2">
                      Assigned Number
                      <MobileFriendlyTooltip content="This is your dedicated Twilio number used by the AI agent to receive calls and make outbound calls. You must either use this number as your public business number or forward your existing business phone to it.">
                        <Info
                          className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                          strokeWidth={3}
                        />
                      </MobileFriendlyTooltip>
                    </Label>
                    <Input
                      className="px-4 py-3.5 border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF]"
                      // onChange={(e) => setAssignedNumber(e.target.value)}
                      value={assignedNumber}
                      disabled
                    />
                  </div>
                </div>
              </div>

              {/* Agent Availability Section */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-md p-4 sm:p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  Agent Availability
                </h3>

                <div className="flex flex-col justify-between gap-2 xl:flex-row xl:gap-4">
                  <div>
                    <Label className="flex items-center gap-2 text-sm sm:text-base font-bold text-gray-700 mb-2">
                      24/7 availability
                      <MobileFriendlyTooltip content="Define when your agent is available to take calls. By default, the agent is available 24/7. You can switch to Custom Hours to limit availability by day and time.">
                        <Info
                          className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                          strokeWidth={3}
                        />
                      </MobileFriendlyTooltip>
                    </Label>
                    <p className="text-sm text-gray-600 font-medium mb-4">
                      {is247Available
                        ? "Always available - Will answer call anytime, any day"
                        : "Agent available around the clock"}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 xl:gap-4">
                    <Label className="truncate block text-base font-manrope font-bold text-gray-700">
                      Custom hours
                    </Label>
                    <div className="flex items-center space-x-2 xl:space-x-4">
                      <Switch
                        checked={is247Available}
                        onCheckedChange={setIs247Available}
                      />
                      <span className="text-sm text-gray-600">24/7</span>
                    </div>
                  </div>
                </div>
                {!is247Available && (
                  <div className="mt-6 space-y-6 w-full">
                    {/* Daily Hours Table */}
                    <div className="overflow-x-auto">
                      <div className="space-y-6 min-w-[880px]">
                        {Object.entries(dailyHours).map(([day, hours]) => (
                          <div
                            key={day}
                            className="border border-[#E0E1E4] rounded-xl p-4"
                          >
                            <div className="flex items-center justify-between gap-16">
                              <span className="text-lg font-manrope font-bold text-gray-900 capitalize w-28 flex-shrink-0">
                                {day}
                              </span>
                              <div className="flex items-center space-x-4 md:space-x-[74px] flex-shrink-0">
                                {/* Start Time Input */}
                                <div className="relative">
                                  <Input
                                    type="time"
                                    value={hours.startTime}
                                    onChange={(e) => {
                                      const newHours = { ...dailyHours };
                                      newHours[day as keyof typeof dailyHours] =
                                      {
                                        ...newHours[
                                        day as keyof typeof dailyHours
                                        ],
                                        startTime: e.target.value,
                                      };
                                      setDailyHours(newHours);
                                    }}
                                    className="px-3 py-2 w-32 md:w-40 h-14 border border-gray-300 rounded-lg text-base font-medium bg-white focus:border-[#4A48FF] focus:ring-[#4A48FF] [&::-webkit-calendar-picker-indicator]:hidden"
                                  />
                                  <svg
                                    className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M19 9l-7 7-7-7"
                                    />
                                  </svg>
                                </div>

                                {/* End Time Input */}
                                <div className="relative">
                                  <Input
                                    type="time"
                                    value={hours.endTime}
                                    onChange={(e) => {
                                      const newHours = { ...dailyHours };
                                      newHours[day as keyof typeof dailyHours] =
                                      {
                                        ...newHours[
                                        day as keyof typeof dailyHours
                                        ],
                                        endTime: e.target.value,
                                      };
                                      setDailyHours(newHours);
                                    }}
                                    className="px-3 py-2 w-32 md:w-40 h-14 border border-gray-300 rounded-lg text-base font-medium bg-white focus:border-[#4A48FF] focus:ring-[#4A48FF] [&::-webkit-calendar-picker-indicator]:hidden"
                                  />
                                  <svg
                                    className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M19 9l-7 7-7-7"
                                    />
                                  </svg>
                                </div>

                                {/* Status and Toggle */}
                                <div className="flex items-center space-x-3 md:space-x-4 flex-shrink-0">
                                  <span
                                    className={`w-14 md:w-16 text-center text-sm font-manrope font-bold ${hours.enabled
                                        ? "text-gray-400"
                                        : "text-gray-900"
                                      }`}
                                  >
                                    Closed
                                  </span>
                                  <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                      type="checkbox"
                                      checked={hours.enabled}
                                      onChange={(e) => {
                                        const newHours = { ...dailyHours };
                                        newHours[
                                          day as keyof typeof dailyHours
                                        ] = {
                                          ...newHours[
                                          day as keyof typeof dailyHours
                                          ],
                                          enabled: e.target.checked,
                                        };
                                        setDailyHours(newHours);
                                      }}
                                      className="sr-only peer"
                                    />
                                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4A48FF]"></div>
                                  </label>
                                  <span
                                    className={`w-14 md:w-16 text-center text-sm font-manrope font-bold ${hours.enabled
                                        ? "text-gray-900"
                                        : "text-gray-400"
                                      }`}
                                  >
                                    Opened
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case "performance":
        return (
          <div className="space-y-6">
            {/* Key Performance Indicators (KPIs) Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-5 gap-4">
              <div className="col-span-1 bg-white rounded-2xl border border-gray-200 shadow-md p-4 sm:p-6">
                <div className="flex flex-col items-stretch justify-between h-full">
                  <div className="flex flex-row justify-between">
                    <p className="text-base font-bold font-manrope text-gray-600">
                      Total Calls
                    </p>
                    <div className="flex items-center gap-1 h-7 items-top text-green-600 bg-green-100 px-2 py-1 rounded-full">
                      <span className="text-sm font-semibold">+2.3%</span>
                      <Image
                        className="w-2.5 h-2.5"
                        src="/images/dashboard/up.svg"
                        alt="Up"
                        width={12}
                        height={12}
                      />
                    </div>
                  </div>
                  <p className="truncate text-4xl font-bold text-gray-900">
                    247
                  </p>
                </div>
              </div>
              <div className="col-span-1 bg-white rounded-2xl border border-gray-200 shadow-md p-4 sm:p-6">
                <div className="flex flex-col items-stretch justify-between h-full">
                  <div className="flex flex-row justify-between">
                    <p className="text-base font-bold font-manrope text-gray-600">
                      Avg Call Duration
                    </p>
                    <div className="flex items-center gap-1 h-7 items-top text-green-600 bg-green-100 px-2 py-1 rounded-full">
                      <span className="text-sm font-semibold">+2.3%</span>
                      <Image
                        className="w-2.5 h-2.5"
                        src="/images/dashboard/up.svg"
                        alt="Up"
                        width={12}
                        height={12}
                      />
                    </div>
                  </div>
                  <p className="truncate text-4xl font-bold text-gray-900">
                    2m 11s
                  </p>
                </div>
              </div>
              <div className="col-span-1 bg-white rounded-2xl border border-gray-200 shadow-md p-4 sm:p-6">
                <div className="flex flex-col items-stretch justify-between h-full">
                  <div className="flex flex-row justify-between">
                    <p className="text-base font-bold font-manrope text-gray-600">
                      Appointment Rate
                    </p>
                    <div className="flex items-center gap-1 h-7 items-top text-red-600 bg-red-100 px-2 py-1 rounded-full">
                      <span className="text-sm font-semibold">-2.3%</span>
                      <Image
                        className="w-2.5 h-2.5"
                        src="/images/dashboard/down.svg"
                        alt="Down"
                        width={12}
                        height={12}
                      />
                    </div>
                  </div>
                  <p className="truncate text-4xl font-bold text-gray-900">
                    27%
                  </p>
                </div>
              </div>
              <div className="col-span-1 bg-white rounded-2xl border border-gray-200 shadow-md p-4 sm:p-6">
                <div className="flex flex-col items-stretch justify-between h-full">
                  <div className="flex flex-row justify-between">
                    <p className="text-base font-bold font-manrope text-gray-600">
                      Unique Callers
                    </p>
                    <div className="flex items-center gap-1 h-7 items-top text-red-600 bg-red-100 px-2 py-1 rounded-full">
                      <span className="text-sm font-semibold">-2.3%</span>
                      <Image
                        className="w-2.5 h-2.5"
                        src="/images/dashboard/down.svg"
                        alt="Down"
                        width={12}
                        height={12}
                      />
                    </div>
                  </div>
                  <p className="truncate text-4xl font-bold text-gray-900">
                    24
                  </p>
                </div>
              </div>
              <div className="col-span-1 bg-white rounded-2xl border border-gray-200 shadow-md p-4 sm:p-6">
                <div className="flex flex-row items-stretch justify-between h-full">
                  <div className="flex flex-col justify-between">
                    <p className="text-base font-bold font-manrope text-gray-600">
                      Conversion Rate
                    </p>
                    <p className="text-4xl font-bold text-gray-900">18%</p>
                  </div>
                  <div className="flex items-center gap-1 h-7 items-top text-red-600 bg-red-100 px-2 py-1 rounded-full">
                    <span className="text-sm font-semibold">-2.3%</span>
                    <Image
                      className="w-2.5 h-2.5"
                      src="/images/dashboard/down.svg"
                      alt="Down"
                      width={12}
                      height={12}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Performance Trends Graph Section */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-md p-4 sm:p-6">
              <div className="flex flex-col items-start justify-between mb-6 gap-4 md:flex-row md:items-center">
                <h3 className="text-2xl font-bold font-manrope text-gray-900 sm:text-3xl">
                  Performance Trends (Last 7 Days)
                </h3>
                <Button className="bg-[#4A48FF] hover:bg-[#3a38ef] text-white font-bold font-manrope">
                  <svg
                    className="w-4 h-4 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 17l9.2-9.2M17 17V7H7"
                    />
                  </svg>
                  View analytics
                </Button>
              </div>

              {/* Chart.js Graph Container */}
              <div className="overflow-x-auto">
                <div className="h-64 min-w-[600px]">
                  <Line
                    data={{
                      labels: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
                      datasets: [
                        {
                          label: "Total Call",
                          data: [25, 26, 32, 29, 31, 30, 27],
                          borderColor: "#10B981",
                          backgroundColor: "#10B981",
                          borderWidth: 2,
                          pointBackgroundColor: "#10B981",
                          pointBorderColor: "#ffffff",
                          pointBorderWidth: 2,
                          pointRadius: 4,
                          pointHoverRadius: 6,
                          tension: 0.3,
                          fill: false,
                        },
                        {
                          label: "Appointment",
                          data: [9, 16, 32, 15, 21, 20, 15],
                          borderColor: "#3B82F6",
                          backgroundColor: "#3B82F6",
                          borderWidth: 2,
                          pointBackgroundColor: "#3B82F6",
                          pointBorderColor: "#ffffff",
                          pointBorderWidth: 2,
                          pointRadius: 4,
                          pointHoverRadius: 6,
                          tension: 0.3,
                          fill: false,
                        },
                      ],
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: {
                          display: false,
                        },
                        tooltip: {
                          backgroundColor: "#ffffff",
                          titleColor: "#000000",
                          bodyColor: "#000000",
                          borderColor: "#e5e7eb",
                          borderWidth: 1,
                          cornerRadius: 8,
                          displayColors: true,
                          callbacks: {
                            title: function (context) {
                              return context[0].label;
                            },
                            label: function (context) {
                              return `${context.dataset.label}: ${context.parsed.y}`;
                            },
                          },
                        },
                      },
                      scales: {
                        x: {
                          grid: {
                            display: true,
                            color: "#e5e7eb",
                          },
                          ticks: {
                            color: "#6b7280",
                            font: {
                              size: 16,
                              family: "Manrope, sans-serif",
                            },
                          },
                        },
                        y: {
                          beginAtZero: true,
                          max: 35,
                          grid: {
                            display: true,
                            color: "#e5e7eb",
                          },
                          ticks: {
                            stepSize: 7,
                            color: "#6b7280",
                            font: {
                              size: 16,
                              family: "Manrope, sans-serif",
                            },
                          },
                        },
                      },
                      interaction: {
                        intersect: false,
                        mode: "index",
                      },
                      elements: {
                        point: {
                          hoverBackgroundColor: "#ffffff",
                          hoverBorderColor: "#10B981",
                          hoverBorderWidth: 2,
                        },
                      },
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case "controls":
        return (
          <div className="space-y-6">
            {/* Identity & Voice Section */}
            <div className="bg-white rounded-2xl shadow-md p-4 sm:p-6">
              {/* Header */}
              <div className="mb-6">
                <h3 className="text-3xl font-bold text-gray-900 mb-2">
                  Identity & Voice
                </h3>
                <p className="text-gray-600">
                  Configure call handling rules and behavior
                </p>
              </div>

              <div className="space-y-6  max-w-4xl">
                <div className="flex flex-col justify-between gap-2 sm:flex-row">
                  {/* Blocked Numbers */}
                  <div className="flex w-full flex-col sm:w-full md:w-2/3">
                    <Label className="flex items-center gap-2 text-sm sm:text-base font-bold text-gray-700 mb-2">
                      Blocked Numbers
                      <MobileFriendlyTooltip content="Enter phone numbers you want the agent to block. These callers will not reach the agent">
                        <Info
                          className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                          strokeWidth={3}
                        />
                      </MobileFriendlyTooltip>
                    </Label>
                    <div className="flex items-center space-x-2 mb-3">
                      <Input
                        value={newBlockedNumber}
                        onChange={(e) => setNewBlockedNumber(e.target.value)}
                        placeholder="Enter number to block"
                        className="flex-1 px-4 py-3.5 border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF]"
                      />
                    </div>
                  </div>
                  {/* Maximum Call Duration */}
                  <div className="flex w-full flex-col sm:w-full md:w-2/3">
                    <Label className="flex items-center gap-2 text-sm sm:text-base font-bold text-gray-700 mb-2">
                      Maximum Call Duration
                      <MobileFriendlyTooltip content="Set a time limit for how long the AI agent can stay on a call">
                        <Info
                          className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                          strokeWidth={3}
                        />
                      </MobileFriendlyTooltip>
                    </Label>
                    <Select
                      value={maxCallDuration}
                      onValueChange={setMaxCallDuration}
                    >
                      <SelectTrigger className="px-4 py-3.5 min-w-56 text-base border-gray-300 rounded-xl focus:border-[#4A48FF] focus:ring-[#4A48FF]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5 Minutes">5 Minutes</SelectItem>
                        <SelectItem value="10 Minutes">10 Minutes</SelectItem>
                        <SelectItem value="15 Minutes">15 Minutes</SelectItem>
                        <SelectItem value="30 Minutes">30 Minutes</SelectItem>
                        <SelectItem value="No Limit">No Limit</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Detect & Limit Voicemails */}
                <div className="flex items-center justify-between rounded-md bg-[#FAFAFA] px-4 py-3">
                  <div>
                    <Label className="flex items-center gap-2 text-sm sm:text-base font-bold text-gray-700 mb-2">
                      Detect & Limit Voicemails
                      <MobileFriendlyTooltip content="Ends the call if the agent detects it's connected to a voicemail system">
                        <Info
                          className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                          strokeWidth={3}
                        />
                      </MobileFriendlyTooltip>
                    </Label>
                    <p className="text-sm text-gray-600">
                      End calls when a voicemail system is detected
                    </p>
                  </div>
                  <Switch
                    checked={detectVoicemails}
                    onCheckedChange={setDetectVoicemails}
                  />
                </div>

                {/* Block Toll-Free Numbers */}
                <div className="flex items-center justify-between rounded-md bg-[#FAFAFA] px-4 py-3">
                  <div>
                    <Label className="flex items-center gap-2 text-sm sm:text-base font-bold text-gray-700 mb-2">
                      Block Toll-Free Numbers
                      <MobileFriendlyTooltip content="Automatically blocks calls coming from toll-free numbers (e.g., 800, 888, 877, etc.)">
                        <Info
                          className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                          strokeWidth={3}
                        />
                      </MobileFriendlyTooltip>
                    </Label>
                    <p className="text-sm text-gray-600">
                      Block calls from toll-free prefixes
                    </p>
                  </div>
                  <Switch
                    checked={blockTollFree}
                    onCheckedChange={setBlockTollFree}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case "setup-checklist":
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-md p-4 sm:p-6">
              {/* Header with Title and Progress */}
              <div className="flex flex-col items-start justify-between gap-4 mb-7 sm:flex-row sm:items-center">
                <h3 className="text-3xl font-bold font-manrope   text-gray-900">
                  Setup Checklist
                </h3>
                <span className="text-gray-600 font-bold font-manrope">
                  0 of 4 completed
                </span>
              </div>

              {/* Checklist Items */}
              <div className="space-y-4">
                {/* Item 1: Customize Call Flow */}
                <div className="bg-[#FAFAFA] rounded-lg shadow-md p-3 sm:p-6">
                  <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 min-w-12 min-h-12 bg-[#4A48FF]/10 rounded-xl flex items-center justify-center">
                        <svg
                          className="w-6 h-6 text-[#4A48FF]"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                          />
                        </svg>
                      </div>
                      <div className="space-y-1.5">
                        <h4 className="text-lg font-bold font-manrope text-gray-900">
                          Customize Call Flow
                        </h4>
                        <p className="text-gray-600 font-semibold font-manrope">
                          Design how your agent handles different conversation
                          paths
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 font-manrope text-sm">
                      <Badge
                        variant="secondary"
                        className="h-10 truncate bg-[#4A48FF]/10 text-[#4A48FF] text-sm px-4 py-2 rounded-full"
                      >
                        Not Started
                      </Badge>
                      <Button className="bg-[#4A48FF] hover:bg-[#3a38ef] text-white px-4 py-2 flex items-center gap-2 rounded-full">
                        <span>Build Flow</span>
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 17l9.2-9.2M17 17V7H7"
                          />
                        </svg>
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Item 2: Upload Knowledge Base Docs */}
                <div className="bg-[#FAFAFA] rounded-lg shadow-md p-3 sm:p-6">
                  <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 min-w-12 min-h-12 bg-[#4A48FF]/10 rounded-xl flex items-center justify-center">
                        <svg
                          className="w-6 h-6 text-[#4A48FF]"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2z"
                          />
                        </svg>
                      </div>
                      <div className="space-y-1.5">
                        <h4 className="text-lg font-bold text-gray-900">
                          Upload Knowledge Base Docs
                        </h4>
                        <p className="font-semibold font-manrope text-gray-600">
                          Add documents to help your agent answer questions
                          accurately
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 font-manrope text-sm">
                      <Badge
                        variant="secondary"
                        className="h-10 truncate bg-[#4A48FF]/10 text-[#4A48FF] text-sm px-4 py-2 rounded-full"
                      >
                        Not Started
                      </Badge>
                      <Button className="bg-[#4A48FF] hover:bg-[#3a38ef] text-white px-4 py-2 flex items-center gap-2 rounded-full">
                        <span>Upload Docs</span>
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 17l9.2-9.2M17 17V7H7"
                          />
                        </svg>
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Item 3: Connect CRM/Calendar */}
                <div className="bg-[#FAFAFA] rounded-lg shadow-md p-3 sm:p-6">
                  <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 min-w-12 min-h-12 bg-[#4A48FF]/10 rounded-xl flex items-center justify-center">
                        <svg
                          className="w-6 h-6 text-[#4A48FF]"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                      <div className="space-y-1.5">
                        <h4 className="text-lg font-bold text-gray-900">
                          Connect CRM/Calendar
                        </h4>
                        <p className="font-semibold font-manrope text-gray-600">
                          Link with your existing tools for seamless workflow
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 font-manrope text-sm">
                      <Badge
                        variant="secondary"
                        className="h-10 truncate bg-[#4A48FF]/10 text-[#4A48FF] text-sm px-4 py-2 rounded-full"
                      >
                        Not Started
                      </Badge>
                      <Button className="bg-[#4A48FF] hover:bg-[#3a38ef] text-white px-4 py-2 flex items-center gap-2 rounded-full">
                        <span>Go to Integrations</span>
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 17l9.2-9.2M17 17V7H7"
                          />
                        </svg>
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Item 4: Test Agent Live */}
                <div className="bg-[#FAFAFA] rounded-lg shadow-md p-3 sm:p-6">
                  <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 min-w-12 min-h-12 bg-[#4A48FF]/10 rounded-xl flex items-center justify-center">
                        <svg
                          className="w-6 h-6 text-[#4A48FF]"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                          />
                        </svg>
                      </div>
                      <div className="space-y-1.5">
                        <h4 className="text-lg font-bold text-gray-900">
                          Test Agent Live
                        </h4>
                        <p className="font-semibold font-manrope text-gray-600">
                          Make a test call to ensure everything works perfectly
                        </p>
                      </div>
                    </div>
                    <Button className="bg-[#4A48FF] hover:bg-[#3a38ef] text-white px-4 py-2 flex items-center gap-2 rounded-full">
                      Call Now
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <DashboardSidebar
        isCollapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        isMobileOpen={isMobileMenuOpen}
        onMobileClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden lg:ml-0">
        {/* Header */}
        <Header onMobileMenuToggle={() => setIsMobileMenuOpen(true)} />

        {/* Agent Detail Content */}
        <main className="flex-1 overflow-auto p-4 pb-14 lg:p-6">
          <div className="mx-auto">
            {/* Main White Card */}
            <Card className="bg-transparent border-none shadow-none sm:bg-card sm:border sm:shadow-md">
              <CardContent className="p-0 sm:p-6 lg:p-8">
                {/* Header Section */}
                <div className="flex flex-col space-y-6">
                  {/* Title and Action Buttons */}
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                    <h1 className="text-2xl lg:text-3xl font-bold font-manrope text-gray-900">
                      Welcome back, Alex!
                    </h1>
                    <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
                      <Button
                        onClick={() => setIsAgentPaused(!isAgentPaused)}
                        className="w-full h-11 flex justify-center items-center gap-2 space-x-2 text-base font-manrope font-bold bg-[#4A48FF] hover:bg-[#3A38EF] rounded-xl sm:w-[170px]"
                      >
                        {isAgentPaused ? (
                          <Play className="h-4 w-4" />
                        ) : (
                          <Pause className="h-4 w-4" />
                        )}
                        <span>
                          {isAgentPaused ? "Resume Agent" : "Pause Agent"}
                        </span>
                      </Button>
                      <Button className="h-11 bg-white border-2 border-gray-300 text-base font-manrope font-bold text-gray-700 hover:bg-gray-50 flex items-center space-x-2 rounded-xl">
                        <PhoneIcon className="h-4 w-4" />
                        <span>{assignedNumber}</span>
                      </Button>
                    </div>
                  </div>

                  {/* Navigation Tabs */}
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-md p-1 w-auto sm:w-[462px] md:w-[544px]">
                    <nav
                      className="overflow-x-auto"
                      style={{
                        scrollbarWidth: "none",
                        msOverflowStyle: "none",
                        WebkitOverflowScrolling: "touch",
                      }}
                    >
                      <div className="flex gap-1">
                        {[
                          { id: "agent-profile", label: "Agent Profile" },
                          { id: "performance", label: "Performance" },
                          { id: "controls", label: "Controls" },
                          { id: "setup-checklist", label: "Setup Checklist" },
                        ].map((tab) => (
                          <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`py-2 px-3 md:px-4 rounded-xl font-bold text-sm md:text-base font-manrope transition-all duration-200 whitespace-nowrap ${activeTab === tab.id
                                ? "bg-[#EDEDFF] text-[#4A48FF]"
                                : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                              }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>
                    </nav>
                  </div>
                </div>

                {/* Tab Content */}
                <div className="mt-5">{renderTabContent()}</div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
