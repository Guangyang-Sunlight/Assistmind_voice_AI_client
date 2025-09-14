"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import Image from "next/image";
interface CalendlyConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave?: (config: CalendlyConfig) => void;
}

export interface CalendlyConfig {
  bookingLink: string;
  eventTypes: {
    discoveryCall: boolean;
    consultation: boolean;
    strategySession: boolean;
  };
  emailConfirmations: boolean;
}

export default function CalendlyConfigModal({
  isOpen,
  onClose,
  onSave,
}: CalendlyConfigModalProps) {
  const [bookingLink, setBookingLink] = useState(
    "https://calendly.com/Emily"
  );
  const [discoveryCall, setDiscoveryCall] = useState(true);
  const [consultation, setConsultation] = useState(true);
  const [strategySession, setStrategySession] = useState(true);
  const [emailConfirmations, setEmailConfirmations] = useState(true);

  const handleSave = () => {
    const config: CalendlyConfig = {
      bookingLink,
      eventTypes: {
        discoveryCall,
        consultation,
        strategySession,
      },
      emailConfirmations,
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
            className="w-8 h-8 sm:w-10 sm:h-10 flex-shrink-0"
          />
          <DialogTitle className="text-xl font-semibold text-gray-900 sm:text-2xl lg:text-3xl leading-tight">
            Configure Calendly
          </DialogTitle>
        </div>

        <div className="space-y-3 sm:space-y-4 md:space-y-6">
          {/* Calendly Booking Link */}
          <div>
            <h3 className="font-bold font-manrope text-sm sm:text-base text-gray-900 mb-2">
              Calendly Booking Link
            </h3>
            <Input
              value={bookingLink}
              onChange={(e) => setBookingLink(e.target.value)}
              className="w-full bg-white border border-gray-300 font-manrope font-semibold text-sm sm:text-base rounded-xl focus:border-[#4A48FF]"
              placeholder="Enter your Calendly link"
            />
          </div>

          {/* Available Event Types */}
          <div>
            <h3 className="font-bold font-manrope text-sm sm:text-base text-gray-900 mb-3 sm:mb-4">
              Available Event Types
            </h3>
            <div className="space-y-2 sm:space-y-3">
              {/* 15-minute Discovery Call */}
              <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs sm:text-sm font-manrope font-semibold text-gray-700 flex-1 min-w-0">
                    15-minute Discovery Call
                  </span>
                  <Switch
                    checked={discoveryCall}
                    onCheckedChange={setDiscoveryCall}
                    className="data-[state=checked]:bg-[#4A48FF] flex-shrink-0"
                  />
                </div>
              </div>

              {/* 30-minute Consultation */}
              <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs sm:text-sm font-manrope font-semibold text-gray-700 flex-1 min-w-0">
                    30-minute Consultation
                  </span>
                  <Switch
                    checked={consultation}
                    onCheckedChange={setConsultation}
                    className="data-[state=checked]:bg-[#4A48FF] flex-shrink-0"
                  />
                </div>
              </div>

              {/* 60-minute Strategy Session */}
              <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs sm:text-sm font-manrope font-semibold text-gray-700 flex-1 min-w-0">
                    60-minute Strategy Session
                  </span>
                  <Switch
                    checked={strategySession}
                    onCheckedChange={setStrategySession}
                    className="data-[state=checked]:bg-[#4A48FF] flex-shrink-0"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Email Confirmations */}
          <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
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
                checked={emailConfirmations}
                onCheckedChange={setEmailConfirmations}
                className="data-[state=checked]:bg-[#4A48FF] flex-shrink-0"
              />
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex flex-col-reverse justify-end items-center gap-3 mt-4 w-full sm:flex-row sm:space-x-0">
          <Button
            variant="outline"
            className="w-full h-12 sm:h-14 text-sm sm:text-base bg-white border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 sm:w-40"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            className="w-full h-12 sm:h-14 text-sm sm:text-base bg-[#4A48FF] hover:bg-[#4A48FF] text-white rounded-xl sm:w-40"
            onClick={handleSave}
          >
            Save connection
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
