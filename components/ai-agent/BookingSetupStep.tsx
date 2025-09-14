import React, { useEffect } from "react";
import { Check, Info, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { MobileFriendlyTooltip } from "@/components/ui/mobile-friendly-tooltip";
import { Input } from "@/components/ui/input";

interface BookingSetupStepProps {
  calendarPlatform: string;
  onCalendarPlatformChange: (value: string) => void;
  isCalendarDropdownOpen: boolean;
  onCalendarDropdownToggle: () => void;
  connectedPlatforms: string[];
  onConnectPlatform: (platform: string) => void;
  isAlternativeLinkEnabled: boolean;
  onAlternativeLinkToggle: (enabled: boolean) => void;
  alternativeLink: string;
  onAlternativeLinkChange: (value: string) => void;
}

export function BookingSetupStep({
  calendarPlatform,
  onCalendarPlatformChange,
  isCalendarDropdownOpen,
  onCalendarDropdownToggle,
  connectedPlatforms,
  onConnectPlatform,
  isAlternativeLinkEnabled,
  onAlternativeLinkToggle,
  alternativeLink,
  onAlternativeLinkChange,
}: BookingSetupStepProps) {
  // Auto-enable alternative link when no calendar is connected
  useEffect(() => {
    if (connectedPlatforms.length === 0 && !isAlternativeLinkEnabled) {
      onAlternativeLinkToggle(true);
    }
  }, [
    connectedPlatforms.length,
    isAlternativeLinkEnabled,
    onAlternativeLinkToggle,
  ]);

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 sm:p-6">
      <h3 className="text-xl font-bold font-manrope text-gray-900 mb-6">
        Booking Setup
      </h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Select Calendar Platform */}
        <div>
          <Label className="flex items-center gap-2 text-base font-bold font-manrope text-gray-700 mb-2">
            Select Calendar Platform
            <MobileFriendlyTooltip content="Choose your connected calendar to allow the AI to check availability and book appointments automatically">
              <Info
                className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                strokeWidth={3}
              />
            </MobileFriendlyTooltip>
          </Label>

          {/* Calendar Platform Dropdown */}
          <div className="relative calendar-dropdown">
            <Button
              onClick={onCalendarDropdownToggle}
              className="w-full h-14 px-4 py-3 border border-gray-300 rounded-xl bg-white text-left text-base flex items-center justify-between hover:bg-gray-50 focus:outline-none focus:ring-1 focus:ring-[#4A48FF] focus:border-[#4A48FF]"
            >
              <span
                className={calendarPlatform ? "text-gray-900" : "text-gray-500"}
              >
                {calendarPlatform || "Select platform"}
              </span>
              <svg
                className={`w-4 h-4 text-gray-400 transition-transform ${
                  isCalendarDropdownOpen ? "rotate-180" : ""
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
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-xl shadow-lg">
                <div className="p-2 space-y-2">
                  {[
                    { name: "Google Calendar", value: "google-calendar" },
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
                        onClick={() => onConnectPlatform(platform.value)}
                        className={`px-3 py-1 rounded-xl text-xs font-bold ${
                          connectedPlatforms.includes(platform.value)
                            ? "bg-[#34c759] text-white cursor-default"
                            : "bg-[#4A48FF] text-white hover:bg-[#3a38ef]"
                        }`}
                        disabled={connectedPlatforms.includes(platform.value)}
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
          <div className="flex items-center mt-3 space-x-2">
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
        </div>

        {/* Right Column - Alternative Appointment Link */}
        <div>
          <Label className="flex items-center gap-2 text-base font-bold font-manrope text-gray-700 mb-2">
            Alternative Appointment Link
            <MobileFriendlyTooltip content="Enable if you prefer to provide a manual booking link instead of using a calendar">
              <Info
                className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                strokeWidth={3}
              />
            </MobileFriendlyTooltip>
          </Label>
          <div className="flex items-center space-x-3 mb-3">
            <span className="text-sm text-gray-600">Enable</span>
            <Label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isAlternativeLinkEnabled}
                onChange={(e) => onAlternativeLinkToggle(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4A48FF]"></div>
            </Label>
          </div>
          {isAlternativeLinkEnabled && (
            <div>
              <Label className="block text-sm font-bold font-manrope text-gray-700 mb-2">
                Booking URL
              </Label>
              <Input
                value={alternativeLink}
                onChange={(e) => onAlternativeLinkChange(e.target.value)}
                className="w-full h-14 p-3 border border-gray-300 text-base rounded-xl focus:border-[#4A48FF] focus:ring-[#4A48FF]"
                placeholder="https://yourwebsite.com/contact"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
