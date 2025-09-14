"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
interface GoogleCalendarConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave?: (config: GoogleCalendarConfig) => void;
}

export interface GoogleCalendarConfig {
  selectedCalendar: string;
  selectedDuration: string;
  bufferTimeEnabled: boolean;
  emailConfirmationsEnabled: boolean;
}

export default function GoogleCalendarConfigModal({
  isOpen,
  onClose,
  onSave,
}: GoogleCalendarConfigModalProps) {
  const [selectedCalendar, setSelectedCalendar] = useState("");
  const [selectedDuration, setSelectedDuration] = useState("30");
  const [bufferTimeEnabled, setBufferTimeEnabled] = useState(true);
  const [emailConfirmationsEnabled, setEmailConfirmationsEnabled] =
    useState(true);

  const handleSave = () => {
    const config: GoogleCalendarConfig = {
      selectedCalendar,
      selectedDuration,
      bufferTimeEnabled,
      emailConfirmationsEnabled,
    };

    if (onSave) {
      onSave(config);
    }
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[95vw] w-full mx-auto bg-white !rounded-2xl p-4 sm:p-6 md:p-8 lg:p-6 sm:max-w-lg md:max-w-xl overflow-y-auto max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4 sm:gap-3.5 sm:mb-6">
          <Image
            src="images/integration/modal_canlendar.svg"
            alt="calendar"
            width={40}
            height={40}
            className="w-8 h-8 sm:w-11 sm:h-11 flex-shrink-0"
          />
          <DialogTitle className="text-xl font-semibold text-gray-900 sm:text-2xl lg:text-3xl leading-tight">
            Configure Google Calendar
          </DialogTitle>
        </div>

        <div className="space-y-3 sm:space-y-4 md:space-y-6">
          {/* Authentication Required Section */}
          <div className="bg-[#F5F5F5] rounded-xl p-3 sm:p-4 md:p-6">
            <h3 className="font-bold font-manrope text-sm sm:text-base text-gray-900 mb-2">
              Authentication Required
            </h3>
            <p className="text-xs sm:text-sm font-semibold font-manrope text-gray-700 mb-3 sm:mb-4">
              You'll be redirected to Google to authorize access.
            </p>
            <Button className="w-full bg-[#4A48FF] hover:bg-[#4A48FF] text-white font-medium text-sm sm:text-base">
              <div className="flex items-center justify-center space-x-2">
                <Image
                  src="images/integration/googlesign.svg"
                  alt="calendar"
                  width={40}
                  height={40}
                  className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0"
                />
                <span className="font-bold font-manrope">
                  Sign in with Google
                </span>
              </div>
            </Button>
          </div>

          {/* Default Calendar */}
          <div className="space-y-3 sm:space-y-4">
            <div>
              <h3 className="font-bold font-manrope text-sm sm:text-base text-gray-900 mb-2 sm:mb-3">
                Default calendar
              </h3>
              <Select
                value={selectedCalendar}
                onValueChange={setSelectedCalendar}
              >
                <SelectTrigger className="w-full bg-white border border-gray-300 font-manrope font-semibold rounded-xl text-sm sm:text-base focus:border-[#4A48FF]">
                  <SelectValue
                    placeholder="Select calendar"
                    className="font-manrope font-semibold"
                  />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="primary">Primary Calendar</SelectItem>
                  <SelectItem value="work">Work Calendar</SelectItem>
                  <SelectItem value="personal">Personal Calendar</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Default Booking Duration */}
            <div>
              <h3 className="font-bold font-manrope text-sm sm:text-base text-gray-900 mb-2 sm:mb-3">
                Default Booking Duration
              </h3>
              <Select
                value={selectedDuration}
                onValueChange={setSelectedDuration}
              >
                <SelectTrigger className="w-full bg-white border border-gray-300 font-manrope font-semibold rounded-xl text-sm sm:text-base focus:border-[#4A48FF]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="15">15 minutes</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="45">45 minutes</SelectItem>
                  <SelectItem value="60">1 hour</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Buffer Time */}
            <div className="bg-[#F5F5F5] rounded-xl p-3 sm:p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold font-manrope text-sm sm:text-base text-gray-900 mb-1">
                    Buffer Time
                  </h3>
                  <p className="text-xs sm:text-sm font-manrope font-semibold text-gray-600">
                    Add 15 minutes before/after appointments
                  </p>
                </div>
                <Switch
                  checked={bufferTimeEnabled}
                  onCheckedChange={setBufferTimeEnabled}
                  className="data-[state=checked]:bg-[#4A48FF] flex-shrink-0"
                />
              </div>
            </div>

            {/* Email Confirmations */}
            <div className="bg-[#F5F5F5] rounded-xl p-3 sm:p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold font-manrope text-sm sm:text-base text-gray-900 mb-1">
                    Email Confirmations
                  </h3>
                  <p className="text-xs sm:text-sm font-manrope font-semibold text-gray-600">
                    Send automatic confirmation emails
                  </p>
                </div>
                <Switch
                  checked={emailConfirmationsEnabled}
                  onCheckedChange={setEmailConfirmationsEnabled}
                  className="data-[state=checked]:bg-[#4A48FF] flex-shrink-0"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex flex-col-reverse justify-end items-center gap-3 mt-4 w-full sm:flex-row">
          <Button
            variant="outline"
            className="w-full h-12 sm:h-14 text-sm sm:text-base bg-white border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 sm:w-40"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            className="w-full h-12 sm:h-14 text-sm sm:text-base bg-[#4A48FF] hover:bg-[#3a38ef] text-white rounded-xl sm:w-40"
            onClick={handleSave}
          >
            Save settings
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
