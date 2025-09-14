import React, { useState, useEffect } from "react";
import { Upload, Play, X, ChevronDown, Check, Pause, Info } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { MobileFriendlyTooltip } from "@/components/ui/mobile-friendly-tooltip";

interface AgentProfileStepProps {
  agentName: string;
  onAgentNameChange: (name: string) => void;
  roles: string[];
  onRolesChange: (roles: string[]) => void;
  welcomeMessage: string;
  onWelcomeMessageChange: (message: string) => void;
  selectedVoice: string;
  onVoiceChange: (voice: string) => void;
  language: string;
  onLanguageChange: (language: string) => void;
  avatarImage: string | null;
  onAvatarChange: (image: string | null) => void;
}

const availableRoles = [
  "Receptionist",
  "Appointment Booker",
  "Lead Qualifier",
  "Customer Support",
  "Sales Representative",
  "Technical Support",
  "Booking Agent",
  "Information Desk",
];

const voiceOptions = [
  { value: "female-calm", label: "Female - Calm and Professional" },
  { value: "female-energetic", label: "Female - Energetic and Friendly" },
  { value: "male-calm", label: "Male - Calm and Professional" },
  { value: "male-energetic", label: "Male - Energetic and Friendly" },
];

export function AgentProfileStep({
  agentName,
  onAgentNameChange,
  roles,
  onRolesChange,
  welcomeMessage,
  onWelcomeMessageChange,
  selectedVoice,
  onVoiceChange,
  language,
  onLanguageChange,
  avatarImage,
  onAvatarChange,
}: AgentProfileStepProps) {
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Handle click outside to close role dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (isRoleDropdownOpen && !target.closest(".role-dropdown")) {
        setIsRoleDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isRoleDropdownOpen]);

  const removeRole = (roleToRemove: string) => {
    onRolesChange(roles.filter((role) => role !== roleToRemove));
  };

  const handleRoleSelect = (role: string) => {
    if (roles.includes(role)) {
      onRolesChange(roles.filter((r) => r !== role));
    } else {
      onRolesChange([...roles, role]);
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Check if file is an image
      if (!file.type.startsWith("image/")) {
        alert("Please select an image file");
        return;
      }

      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("Image size should be less than 5MB");
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        onAvatarChange(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mt-6 sm:mt-8 lg:mt-10">
      {/* Left Column - Agent Profile */}
      <div className="flex-1 space-y-6">
        {/* Agent Avatar */}
        <div>
          <Label className="flex items-center gap-2 text-sm sm:text-base font-bold text-gray-700 mb-4">
            Agent Avatar
            <MobileFriendlyTooltip
              content="Upload a clear headshot or choose a custom avatar to visually
                  represent your AI agent."
            >
              <Info
                className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                strokeWidth={3}
              />
            </MobileFriendlyTooltip>
          </Label>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Avatar className="w-14 h-14 sm:w-16 sm:h-16 lg:w-[82px] lg:h-[82px]">
                <AvatarImage src={avatarImage || "/images/user-profile.jpg"} />
                <AvatarFallback className="bg-blue-600 text-white text-lg">
                  A
                </AvatarFallback>
              </Avatar>
            </div>
            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="avatar-upload"
              />
              <label htmlFor="avatar-upload">
                <Button
                  variant="outline"
                  className="h-11 rounded-xl font-bold border-2 border-gray-300 text-gray-700 hover:bg-gray-50 cursor-pointer"
                  asChild
                >
                  <span>
                    <Upload className="h-4 w-4 mr-2" />
                    Upload
                  </span>
                </Button>
              </label>
            </div>
          </div>
        </div>

        {/* Agent Name */}
        <div>
          <Label className="flex items-center gap-2 text-sm font-manrope font-bold text-gray-700 mb-2">
            What's your agent's name?
            <MobileFriendlyTooltip
              content="This name will be used when your AI agent introduces itself to
                  callers."
            >
              <Info
                className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                strokeWidth={3}
              />
            </MobileFriendlyTooltip>
          </Label>
          <Input
            value={agentName}
            onChange={(e) => onAgentNameChange(e.target.value)}
            className="border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF]"
          />
        </div>

        {/* Role */}
        <div className="role-dropdown">
          <Label className="flex items-center gap-2 text-sm font-manrope font-bold text-gray-700 mb-2">
            Role
            <MobileFriendlyTooltip
              content="Select one or more roles for your AI agent (e.g.,
                  receptionist, appointment booker)."
            >
              <Info
                className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                strokeWidth={3}
              />
            </MobileFriendlyTooltip>
          </Label>
          <div className="relative">
            {/* Role Dropdown Button */}
            <button
              onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
              className="w-full h-14 flex items-center justify-between p-2 border border-gray-300 rounded-xl bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#4A48FF] focus:border-[#4A48FF]"
            >
              <span className="text-gray-700">Select roles</span>
              <ChevronDown
                className={`h-4 w-4 text-gray-500 transition-transform ${
                  isRoleDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Role Dropdown Menu */}
            {isRoleDropdownOpen && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-xl shadow-lg max-h-60 overflow-auto">
                {availableRoles.map((role) => (
                  <div
                    key={role}
                    onClick={() => handleRoleSelect(role)}
                    className="flex items-center px-3 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    <div
                      className={`w-4 h-4 border rounded mr-3 flex items-center justify-center ${
                        roles.includes(role)
                          ? "bg-[#4A48FF] border-[#4A48FF]"
                          : "border-gray-300"
                      }`}
                    >
                      {roles.includes(role) && (
                        <Check className="h-3 w-3 text-white" />
                      )}
                    </div>
                    <span className="text-gray-700">{role}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Selected Roles Display */}
            {roles.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {roles.map((role, index) => (
                  <div
                    key={index}
                    className="bg-[#EDEDFF] text-[#4A48FF] px-3 py-1 rounded-full flex items-center space-x-1 text-sm"
                  >
                    <span className="font-manrope font-medium">{role}</span>
                    <button
                      onClick={() => removeRole(role)}
                      className="ml-1 hover:text-red-500 transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Welcome Message */}
        <div>
          <Label className="flex items-center gap-2 text-sm font-manrope font-bold text-gray-700 mb-2">
            Welcome Message
            <MobileFriendlyTooltip content="This is the first message your agent says when a call starts.">
              <Info
                className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                strokeWidth={3}
              />
            </MobileFriendlyTooltip>
          </Label>
          <Textarea
            value={welcomeMessage}
            onChange={(e) => onWelcomeMessageChange(e.target.value)}
            className="border-gray-300 min-h-[100px] rounded-xl resize-none focus:border-[#4A48FF] focus:ring-[#4A48FF]"
            placeholder="Enter your welcome message..."
          />
        </div>
      </div>

      {/* Right Column - Voice and Language */}
      <div className="flex-1 space-y-5">
        {/* Voice Selection */}
        <div>
          <Label className="flex items-center gap-2 text-sm font-bold font-manrope text-gray-700 mb-6">
            Choose your agent's voice
            <MobileFriendlyTooltip
              content="Select a voice profile that reflects your agent's personality
                  and tone."
            >
              <Info
                className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                strokeWidth={3}
              />
            </MobileFriendlyTooltip>
          </Label>
          <Select value={selectedVoice} onValueChange={onVoiceChange}>
            <SelectTrigger className="border-gray-300 font-semibold font-manrope rounded-xl focus:border-[#4A48FF] focus:ring-[#4A48FF]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              {voiceOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Language */}
        <div className="flex flex-col pt-6">
          <Label className="flex items-center gap-2 text-sm font-bold font-manrope text-gray-700 mb-1">
            Language
            <MobileFriendlyTooltip
              content="Language is currently set based on the selected voice.
                  Multi-language options coming soon."
            >
              <Info
                className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                strokeWidth={3}
              />
            </MobileFriendlyTooltip>
          </Label>
          <Input
            value={language}
            onChange={(e) => onLanguageChange(e.target.value)}
            className="border-gray-300 bg-gray-50 cursor-not-allowed text-gray-500"
            disabled
          />
        </div>

        {/* Preview Voice */}
        <div className="flex flex-col pt-0.5">
          <Label className="flex items-center gap-2 text-sm font-bold font-manrope text-gray-700 mb-2">
            Preview Voice
            <MobileFriendlyTooltip content="Click play to hear a sample of the selected voice.">
              <Info
                className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                strokeWidth={3}
              />
            </MobileFriendlyTooltip>
          </Label>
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
              <div className="w-full flex bg-gray-300 rounded-full h-2 relative">
                {/* Progress Fill */}
                <div
                  className="bg-[#9DA3A8] h-2 rounded-full transition-all duration-300"
                  style={{ width: "65%" }}
                />
                {/* Draggable Knob */}
                <div
                  className="absolute w-3 h-3 bg-gray-200 border border-gray-400 rounded-full shadow-md -top-0.5 transition-all duration-300"
                  style={{ left: "calc(65% - 6px)" }}
                />
              </div>
              <div className="flex justify-end items-center h-full text-xs lg:text-sm text-gray-600">
                <span className="truncate font-manrope font-medium">
                  1m 12s
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
