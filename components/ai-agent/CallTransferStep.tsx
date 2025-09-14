import React, { useState, useEffect, useRef } from "react";
import { Info, X, ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MobileFriendlyTooltip } from "@/components/ui/mobile-friendly-tooltip";

interface CallTransferStepProps {
  callTransferNumber: string;
  onCallTransferNumberChange: (value: string) => void;
  coreServices: string[];
  onCoreServicesChange: (services: string[]) => void;
  availableCoreServices: string[];
  newCoreService: string;
  onNewCoreServiceChange: (value: string) => void;
  onAddCoreService: () => void;
  onRemoveCoreService: (service: string) => void;
  clarifyingQuestions: string[];
  onClarifyingQuestionsChange: (questions: string[]) => void;
  newQuestion: string;
  onNewQuestionChange: (value: string) => void;
  onAddQuestion: () => void;
}

export function CallTransferStep({
  callTransferNumber,
  onCallTransferNumberChange,
  coreServices,
  onCoreServicesChange,
  availableCoreServices,
  newCoreService,
  onNewCoreServiceChange,
  onAddCoreService,
  onRemoveCoreService,
  clarifyingQuestions,
  onClarifyingQuestionsChange,
  newQuestion,
  onNewQuestionChange,
  onAddQuestion,
}: CallTransferStepProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [filteredServices, setFilteredServices] = useState<string[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const removeQuestion = (indexToRemove: number) => {
    onClarifyingQuestionsChange(
      clarifyingQuestions.filter((_, index) => index !== indexToRemove)
    );
  };

  // Filter services based on input
  useEffect(() => {
    if (newCoreService.trim()) {
      const filtered = availableCoreServices.filter(
        (service) =>
          service.toLowerCase().includes(newCoreService.toLowerCase()) &&
          !coreServices.includes(service)
      );
      setFilteredServices(filtered);
    } else {
      setFilteredServices([]);
    }
  }, [newCoreService, availableCoreServices, coreServices]);

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInputChange = (value: string) => {
    onNewCoreServiceChange(value);
    setIsDropdownOpen(true);
  };

  const handleSelectService = (service: string) => {
    onNewCoreServiceChange(service);
    setIsDropdownOpen(false);
  };

  const handleAddService = () => {
    if (
      newCoreService.trim() &&
      !coreServices.includes(newCoreService.trim())
    ) {
      onAddCoreService();
      setIsDropdownOpen(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddService();
    } else if (e.key === "Escape") {
      setIsDropdownOpen(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 sm:p-6">
      <h3 className="text-xl font-bold font-manrope text-gray-900 mb-6">
        Choose Where AI Transfers Calls
      </h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Call Transfer Number */}
          <div>
            <Label className="flex items-center gap-2 text-base font-bold font-manrope text-gray-700 mb-2">
              Call Transfer Number
              <MobileFriendlyTooltip content="Calls that require a human will be transferred to this number">
                <Info
                  className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                  strokeWidth={3}
                />
              </MobileFriendlyTooltip>
            </Label>
            <Input
              value={callTransferNumber}
              onChange={(e) => onCallTransferNumberChange(e.target.value)}
              className="w-full p-3 border border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF] text-sm"
              placeholder="+1-555-123-4567"
            />
          </div>

          {/* Core Services */}
          <div>
            <Label className="flex items-center gap-2 text-base font-bold font-manrope text-gray-700 mb-2">
              Core Services
              <MobileFriendlyTooltip content="List the primary services your business offers. Helps AI qualify leads effectively">
                <Info
                  className="w-4 h-4 text-[#4A48FF] cursor-pointer"
                  strokeWidth={3}
                />
              </MobileFriendlyTooltip>
            </Label>
            <div className="flex flex-col items-start gap-4 mb-3 sm:flex-row sm:items-center">
              <div className="relative flex-1" ref={dropdownRef}>
                <Input
                  value={newCoreService}
                  onChange={(e) => handleInputChange(e.target.value)}
                  onKeyDown={handleKeyDown}
                  onFocus={() => setIsDropdownOpen(true)}
                  className="px-4 py-3.5 border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF]"
                  placeholder="Type or select a service"
                />
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${isDropdownOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {/* Dropdown */}
                {isDropdownOpen &&
                  (filteredServices.length > 0 || newCoreService.trim()) && (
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
                      {newCoreService.trim() &&
                        !filteredServices.includes(newCoreService.trim()) &&
                        !coreServices.includes(newCoreService.trim()) && (
                          <div className="px-4 py-3 bg-blue-50 border-b border-gray-100 last:border-b-0">
                            <span className="text-sm text-blue-600 font-medium">
                              Add "{newCoreService.trim()}" as custom service
                            </span>
                          </div>
                        )}
                    </div>
                  )}
              </div>
              <Button
                onClick={handleAddService}
                disabled={
                  !newCoreService.trim() ||
                  coreServices.includes(newCoreService.trim())
                }
                className="w-28 h-14 text-lg bg-[#4A48FF] hover:bg-[#3a38ef] text-white px-3 py-2 rounded-xl"
              >
                + Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {coreServices.map((service, index) => (
                <div
                  key={index}
                  className="bg-[#EDEDFF] text-[#4A48FF] px-3 py-1 rounded-full flex items-center space-x-1 text-sm"
                >
                  <span className="font-manrope font-medium">{service}</span>
                  <button
                    onClick={() => onRemoveCoreService(service)}
                    className="ml-1 hover:text-red-500 transition-colors"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Clarifying Questions */}
        <div>
          {/* Clarifying Questions */}
          <div>
            <Label className="flex items-center gap-2 text-base font-bold font-manrope text-gray-700 mb-2">
              Clarifying Questions
              <MobileFriendlyTooltip
                content="Add questions the AI should ask to better understand the caller's
            needs"
              >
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
                  onChange={(e) => onNewQuestionChange(e.target.value)}
                  className="px-4 py-3.5 border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF]"
                  placeholder="What kind of repair do you need?"
                />
                <Button
                  onClick={onAddQuestion}
                  disabled={
                    !newQuestion || clarifyingQuestions.includes(newQuestion)
                  }
                  className="w-28 h-14 text-lg bg-[#4A48FF] hover:bg-[#3a38ef] text-white px-3 py-2 rounded-xl"
                >
                  + Add
                </Button>
              </div>
              {clarifyingQuestions.map((question, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Input
                    value={question}
                    onChange={(e) => {
                      const newQuestions = [...clarifyingQuestions];
                      newQuestions[index] = e.target.value;
                      onClarifyingQuestionsChange(newQuestions);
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
        </div>
      </div>
    </div>
  );
}
