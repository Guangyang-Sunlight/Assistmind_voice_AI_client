"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Eye, EyeOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

interface WebhooksConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave?: (config: WebhooksConfig) => void;
  onTest?: (config: WebhooksConfig) => void;
}

export interface WebhooksConfig {
  webhookUrls: string;
  eventTypes: {
    leadGeneration: boolean;
    appointmentScheduled: boolean;
    callSummary: boolean;
  };
  authenticationToken: string;
}

export default function WebhooksConfigModal({
  isOpen,
  onClose,
  onSave,
  onTest,
}: WebhooksConfigModalProps) {
  const [webhookUrls, setWebhookUrls] = useState("www.domain.com/Webhooks");
  const [leadGeneration, setLeadGeneration] = useState(true);
  const [appointmentScheduled, setAppointmentScheduled] = useState(true);
  const [callSummary, setCallSummary] = useState(false);
  const [authenticationToken, setAuthenticationToken] = useState("");
  const [showToken, setShowToken] = useState(false);

  const handleSave = () => {
    const config: WebhooksConfig = {
      webhookUrls,
      eventTypes: {
        leadGeneration,
        appointmentScheduled,
        callSummary,
      },
      authenticationToken,
    };

    if (onSave) {
      onSave(config);
    }
    onClose();
  };

  const handleTest = () => {
    const config: WebhooksConfig = {
      webhookUrls,
      eventTypes: {
        leadGeneration,
        appointmentScheduled,
        callSummary,
      },
      authenticationToken,
    };

    if (onTest) {
      onTest(config);
    }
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
            Configure Webhooks
          </DialogTitle>
        </div>

        <div className="space-y-3 sm:space-y-4 md:space-y-6">
          {/* Webhook URLs */}
          <div>
            <h3 className="font-bold font-manrope text-sm sm:text-base text-gray-900 mb-2">
              Webhook URLs
            </h3>
            <Input
              value={webhookUrls}
              onChange={(e) => setWebhookUrls(e.target.value)}
              className="w-full bg-white border border-gray-300 font-manrope font-semibold text-sm sm:text-base rounded-xl focus:border-[#4A48FF]"
              placeholder="www.domain.com/Webhooks"
            />
          </div>

          {/* Event Types */}
          <div>
            <h3 className="font-bold font-manrope text-sm sm:text-base text-gray-900 mb-3 sm:mb-4">
              Event Types
            </h3>
            <div className="space-y-2 sm:space-y-3">
              {/* Lead Generation */}
              <div className="flex items-start gap-3">
                <Checkbox
                  checked={leadGeneration}
                  onCheckedChange={(checked) =>
                    setLeadGeneration(checked === true)
                  }
                  className="data-[state=checked]:bg-[#4A48FF] data-[state=checked]:border-[#4A48FF] flex-shrink-0 mt-0.5"
                />
                <label className="text-xs sm:text-sm font-manrope font-semibold text-gray-700 flex-1 min-w-0 leading-relaxed">
                  Lead Generation - When a new lead is captured
                </label>
              </div>

              {/* Appointment Scheduled */}
              <div className="flex items-start gap-3">
                <Checkbox
                  checked={appointmentScheduled}
                  onCheckedChange={(checked) =>
                    setAppointmentScheduled(checked === true)
                  }
                  className="data-[state=checked]:bg-[#4A48FF] data-[state=checked]:border-[#4A48FF] flex-shrink-0 mt-0.5"
                />
                <label className="text-xs sm:text-sm font-manrope font-semibold text-gray-700 flex-1 min-w-0 leading-relaxed">
                  Appointment Scheduled - When a meeting is booked
                </label>
              </div>

              {/* Call Summary */}
              <div className="flex items-start gap-3">
                <Checkbox
                  checked={callSummary}
                  onCheckedChange={(checked) =>
                    setCallSummary(checked === true)
                  }
                  className="data-[state=checked]:bg-[#4A48FF] data-[state=checked]:border-[#4A48FF] flex-shrink-0 mt-0.5"
                />
                <label className="text-xs sm:text-sm font-manrope font-semibold text-gray-700 flex-1 min-w-0 leading-relaxed">
                  Call Summary - When a call ends with transcript
                </label>
              </div>
            </div>
          </div>

          {/* Authentication Token */}
          <div>
            <h3 className="font-bold font-manrope text-sm sm:text-base text-gray-900 mb-2">
              Authentication Token (Optional)
            </h3>
            <div className="relative">
              <Input
                type={showToken ? "text" : "password"}
                value={authenticationToken}
                onChange={(e) => setAuthenticationToken(e.target.value)}
                className="w-full bg-white border border-gray-300 font-manrope font-semibold text-sm sm:text-base pr-10 rounded-xl focus:border-[#4A48FF]"
                placeholder="Enter your Authentication Token"
              />
              <button
                type="button"
                onClick={() => setShowToken(!showToken)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showToken ? (
                  <EyeOff className="w-5 h-5 sm:w-6 sm:h-6" />
                ) : (
                  <Eye className="w-5 h-5 sm:w-6 sm:h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex flex-col-reverse justify-end items-center gap-3 mt-4 w-full sm:flex-row sm:justify-end">
          <Button
            className="w-full h-12 sm:h-14 text-sm sm:text-base bg-orange-600 hover:bg-orange-700 text-white rounded-xl sm:w-auto"
            onClick={handleTest}
          >
            Test Integration
          </Button>
          <div className="flex flex-col-reverse justify-end items-center gap-3 w-full sm:flex-row sm:w-auto">
            <Button
              variant="outline"
              className="w-full h-12 sm:h-14 text-sm sm:text-base bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 rounded-xl sm:w-32"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              className="w-full h-12 sm:h-14 text-sm sm:text-base bg-[#4A48FF] hover:bg-[#4A48FF] text-white rounded-xl sm:w-32"
              onClick={handleSave}
            >
              Save Configuration
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
