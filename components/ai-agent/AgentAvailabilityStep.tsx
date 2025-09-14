import React from "react";
import { Info } from "lucide-react";

import { Input } from "@/components/ui/input";
import { MobileFriendlyTooltip } from "@/components/ui/mobile-friendly-tooltip";

interface DailyHours {
  enabled: boolean;
  startTime: string;
  endTime: string;
}

interface AgentAvailabilityStepProps {
  is247Available: boolean;
  on247AvailableChange: (enabled: boolean) => void;
  dailyHours: Record<string, DailyHours>;
  onDailyHoursChange: (hours: Record<string, DailyHours>) => void;
}

export function AgentAvailabilityStep({
  is247Available,
  on247AvailableChange,
  dailyHours,
  onDailyHoursChange,
}: AgentAvailabilityStepProps) {
  return (
    <div className="bg-white">
      <div className="mb-5 shadow-md rounded-2xl p-4 sm:p-6">
        <h3 className="flex items-center gap-2 text-xl font-bold font-manrope text-gray-900 mb-6">
          Agent Availability
          <MobileFriendlyTooltip content="Set the days and times when your AI agent will be available to answer calls">
            <Info
              className="w-4 h-4 text-[#4A48FF] cursor-pointer"
              strokeWidth={3}
            />
          </MobileFriendlyTooltip>
        </h3>
        <div className="space-y-6">
          {/* 24/7 Availability Card */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex flex-col items-start justify-between gap-2.5 sm:flex-row sm:items-center">
              <div className="space-y-2.5">
                <p className="text-base font-bold font-manrope text-gray-700">
                  24/7 availability
                </p>
                <p className="text-sm text-gray-500">
                  Always available - Will answer call anytime, any day
                </p>
              </div>
              <div className="flex items-center space-x-4 sm:space-x-8">
                <span className="truncate text-base font-bold font-manrope text-gray-700">
                  Custom hours
                </span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={is247Available}
                    onChange={(e) => on247AvailableChange(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4A48FF]"></div>
                </label>
                <span className="text-base font-bold font-manrope text-gray-700">
                  24/7
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Hours Table - Only show when Custom hours is enabled */}
      {!is247Available && (
        <div className="overflow-x-auto">
          <div className="space-y-4 min-w-[680px]">
            {Object.entries(dailyHours).map(([day, hours]) => (
              <div key={day} className="border border-[#E0E1E4] rounded-xl p-4">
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
                          newHours[day as keyof typeof dailyHours] = {
                            ...newHours[day as keyof typeof dailyHours],
                            startTime: e.target.value,
                          };
                          onDailyHoursChange(newHours);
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
                          newHours[day as keyof typeof dailyHours] = {
                            ...newHours[day as keyof typeof dailyHours],
                            endTime: e.target.value,
                          };
                          onDailyHoursChange(newHours);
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
                        className={`w-14 md:w-16 text-center text-sm font-manrope font-bold ${
                          hours.enabled ? "text-gray-400" : "text-gray-900"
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
                            newHours[day as keyof typeof dailyHours] = {
                              ...newHours[day as keyof typeof dailyHours],
                              enabled: e.target.checked,
                            };
                            onDailyHoursChange(newHours);
                          }}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4A48FF]"></div>
                      </label>
                      <span
                        className={`w-14 md:w-16 text-center text-sm font-manrope font-bold ${
                          hours.enabled ? "text-gray-900" : "text-gray-400"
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
      )}
    </div>
  );
}
