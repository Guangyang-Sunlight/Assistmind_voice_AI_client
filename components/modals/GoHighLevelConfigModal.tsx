"use client";

import React, { useState } from "react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface GoHighLevelConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave?: (config: GoHighLevelConfig) => void;
  onTest?: (config: GoHighLevelConfig) => void;
}

export interface GoHighLevelConfig {
  apiKey: string;
  location: string;
  fieldMapping: {
    nameField: string;
    phoneField: string;
    emailField: string;
  };
}

export default function GoHighLevelConfigModal({
  isOpen,
  onClose,
  onSave,
  onTest,
}: GoHighLevelConfigModalProps) {
  const [apiKey, setApiKey] = useState("");
  const [location, setLocation] = useState("");
  const [nameField, setNameField] = useState("Full_name");
  const [phoneField, setPhoneField] = useState("Phone_number");
  const [emailField, setEmailField] = useState("Email_address");

  const handleSave = () => {
    const config: GoHighLevelConfig = {
      apiKey,
      location,
      fieldMapping: {
        nameField,
        phoneField,
        emailField,
      },
    };

    if (onSave) {
      onSave(config);
    }
    onClose();
  };

  const handleTest = () => {
    const config: GoHighLevelConfig = {
      apiKey,
      location,
      fieldMapping: {
        nameField,
        phoneField,
        emailField,
      },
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
            Configure GoHighLevel
          </DialogTitle>
        </div>

        <div className="space-y-3 sm:space-y-4 md:space-y-6">
          {/* GHL API Key */}
          <div>
            <h3 className="font-bold font-manrope text-sm sm:text-base text-gray-900 mb-2">
              GHL API Key
            </h3>
            <Input
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="w-full bg-white border border-gray-300 font-manrope font-semibold text-sm sm:text-base rounded-xl focus:border-[#4A48FF]"
              placeholder="Enter your GoHighLevel API Key"
            />
          </div>

          {/* GHL Location */}
          <div>
            <h3 className="font-bold font-manrope text-sm sm:text-base text-gray-900 mb-2">
              GHL Location
            </h3>
            <Select value={location} onValueChange={setLocation}>
              <SelectTrigger className="w-full bg-white border border-gray-300 font-manrope font-semibold text-sm sm:text-base rounded-xl focus:border-[#4A48FF]">
                <SelectValue placeholder="Select your GHL Location" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value="location1">Main Office</SelectItem>
                <SelectItem value="location2">Branch Office</SelectItem>
                <SelectItem value="location3">Remote Team</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Field Mapping */}
          <div>
            <h3 className="font-bold font-manrope text-lg sm:text-xl lg:text-2xl text-gray-900 mb-3 sm:mb-4">
              Field Mapping
            </h3>
            <div className="space-y-2 sm:space-y-3">
              {/* Name Field */}
              <div>
                <label className="text-sm sm:text-base font-bold font-manrope text-gray-700 mb-1 block">
                  Name field
                </label>
                <Input
                  value={nameField}
                  onChange={(e) => setNameField(e.target.value)}
                  className="w-full bg-white border border-gray-300 font-manrope font-semibold text-sm sm:text-base rounded-xl focus:border-[#4A48FF]"
                />
              </div>

              {/* Phone Field */}
              <div>
                <label className="text-sm sm:text-base font-bold font-manrope text-gray-700 mb-1 block">
                  Phone Field
                </label>
                <Input
                  value={phoneField}
                  onChange={(e) => setPhoneField(e.target.value)}
                  className="w-full bg-white border border-gray-300 font-manrope font-semibold text-sm sm:text-base rounded-xl focus:border-[#4A48FF]"
                />
              </div>

              {/* Email Field */}
              <div>
                <label className="text-sm sm:text-base font-bold font-manrope text-gray-700 mb-1 block">
                  Email field
                </label>
                <Input
                  value={emailField}
                  onChange={(e) => setEmailField(e.target.value)}
                  className="w-full bg-white border border-gray-300 font-manrope font-semibold text-sm sm:text-base rounded-xl focus:border-[#4A48FF]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex flex-col-reverse justify-end items-center gap-3 mt-4 w-full sm:flex-row sm:justify-between">
          <Button
            className="w-full h-12 sm:h-14 text-sm sm:text-base bg-[#D07321] hover:bg-[#D07321] text-white font-bold font-manrope rounded-xl sm:w-auto"
            onClick={handleTest}
          >
            Test Integration
          </Button>
          <div className="flex flex-col-reverse justify-end items-center gap-3 w-full sm:flex-row sm:w-auto">
            <Button
              variant="outline"
              className="w-full h-12 sm:h-14 text-sm sm:text-base bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 font-bold font-manrope rounded-xl sm:w-32"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              className="w-full h-12 sm:h-14 text-sm sm:text-base bg-[#4A48FF] hover:bg-[#4A48FF] text-white font-bold font-manrope rounded-xl sm:w-32"
              onClick={handleSave}
            >
              Save
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
