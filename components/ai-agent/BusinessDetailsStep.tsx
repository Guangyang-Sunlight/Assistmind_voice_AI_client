import React from "react";
import { Info } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MobileFriendlyTooltip } from "@/components/ui/mobile-friendly-tooltip";

interface BusinessDetailsStepProps {
  businessName: string;
  onBusinessNameChange: (value: string) => void;
  businessPhone: string;
  onBusinessPhoneChange: (value: string) => void;
  businessEmail: string;
  onBusinessEmailChange: (value: string) => void;
  businessAddress: string;
  onBusinessAddressChange: (value: string) => void;
}

export function BusinessDetailsStep({
  businessName,
  onBusinessNameChange,
  businessPhone,
  onBusinessPhoneChange,
  businessEmail,
  onBusinessEmailChange,
  businessAddress,
  onBusinessAddressChange,
}: BusinessDetailsStepProps) {
  return (
    <div className="space-y-8 mt-8">
      {/* Business Details Section */}
      <div className="bg-white rounded-2xl shadow-md p-4 sm:p-6">
        <h3 className="text-2xl font-bold font-manrope text-[#333333] mb-6">
          Business Details
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <Label className="flex items-center gap-2 text-base font-bold font-manrope text-gray-700 mb-2">
              Business Name
              <MobileFriendlyTooltip content="Enter the name of your business as it will appear to callers">
                <Info
                  className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                  strokeWidth={3}
                />
              </MobileFriendlyTooltip>
            </Label>
            <Input
              value={businessName}
              onChange={(e) => onBusinessNameChange(e.target.value)}
              className="w-full p-3 border border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF] text-base"
              placeholder="Enter your business name"
            />
          </div>
          <div>
            <Label className="flex items-center gap-2 text-base font-bold font-manrope text-gray-700 mb-2">
              Phone Number
              <MobileFriendlyTooltip content="Enter your main business phone number">
                <Info
                  className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                  strokeWidth={3}
                />
              </MobileFriendlyTooltip>
            </Label>
            <Input
              value={businessPhone}
              onChange={(e) => onBusinessPhoneChange(e.target.value)}
              className="w-full p-3 border border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF] text-base"
              placeholder="Phone number"
            />
          </div>
          <div>
            <Label className="flex items-center gap-2 text-base font-bold font-manrope text-gray-700 mb-2">
              Email
              <MobileFriendlyTooltip content="Enter your business email address to receive alerts, summaries, or call logs">
                <Info
                  className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                  strokeWidth={3}
                />
              </MobileFriendlyTooltip>
            </Label>
            <Input
              value={businessEmail}
              onChange={(e) => onBusinessEmailChange(e.target.value)}
              className="w-full p-3 border border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF] text-base"
              placeholder="Enter email address"
            />
          </div>
          <div>
            <Label className="flex items-center gap-2 text-base font-bold font-manrope text-gray-700 mb-2">
              Business Address
              <MobileFriendlyTooltip content="Used to personalize responses and validate service area, if needed">
                <Info
                  className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                  strokeWidth={3}
                />
              </MobileFriendlyTooltip>
            </Label>
            <Input
              value={businessAddress}
              onChange={(e) => onBusinessAddressChange(e.target.value)}
              className="w-full p-3 border border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF] text-base"
              placeholder="Enter business address"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
