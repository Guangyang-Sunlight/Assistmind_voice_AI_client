import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { MERGE_TAGS } from "./constants";
import { Info } from "lucide-react";

interface CampaignInformationFormProps {
  campaignName: string;
  openingMessage: string;
  callerInstructions: string;
  onCampaignNameChange: (value: string) => void;
  onOpeningMessageChange: (value: string) => void;
  onCallerInstructionsChange: (value: string) => void;
  onInsertMergeTag: (tag: string) => void;
}

export default function CampaignInformationForm({
  campaignName,
  openingMessage,
  callerInstructions,
  onCampaignNameChange,
  onOpeningMessageChange,
  onCallerInstructionsChange,
  onInsertMergeTag,
}: CampaignInformationFormProps) {
  return (
    <>
      {/* Campaign Name */}
      <div className="mb-6">
        <label className="block text-base font-bold font-manrope text-gray-700 mb-2">
          Campaign Name
        </label>
        <Input
          value={campaignName}
          onChange={(e) => onCampaignNameChange(e.target.value)}
          className="w-full bg-white border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF]"
        />
      </div>

      {/* Opening Message */}
      <div className="mb-6">
        <label className="block text-base font-bold font-manrope text-gray-700 mb-2">
          Opening Message
        </label>
        <Input
          value={openingMessage}
          onChange={(e) => onOpeningMessageChange(e.target.value)}
          className="w-full bg-white border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF] mb-2"
        />
        <p className="text-sm text-gray-500 mb-3">
          Use merge tags for personalization
        </p>

        {/* Quick Insert Buttons */}
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700 mb-2">
            Quick Insert:
          </p>
          <div className="flex flex-wrap gap-2">
            {MERGE_TAGS.slice(0, 3).map((tag) => (
              <Badge
                key={tag.tag}
                onClick={() => onInsertMergeTag(tag.tag)}
                className="bg-[#4A48FF]/10 text-[#4A48FF] border-[#4A48FF]/10 hover:bg-[#3a38ef]/20 text-sm px-3 py-1.5 cursor-pointer"
              >
                {tag.label}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Caller Instructions */}
      <div className="mb-8">
        <div className="flex flex-row justify-between items-center w-full">
          <div className="flex items-center mb-2">
            <label className="block text-base font-bold font-manrope text-gray-700">
              Caller Instructions
            </label>
            <Info
              className="ml-2 w-4 h-4 text-[#4A48FF] cursor-pointer"
              strokeWidth={3}
            />
          </div>
          <div className="text-sm font-medium text-gray-500">
            {callerInstructions.length}/5000
          </div>
        </div>
        <Textarea
          value={callerInstructions}
          onChange={(e) => onCallerInstructionsChange(e.target.value)}
          placeholder="Define the AI agents personality..."
          className="w-full h-32 border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF] resize-none pr-12"
        />
        <p className="text-sm text-gray-700 font-medium mt-2">
          Include: Tone, Personality, Environment, Goal, Guardrails
        </p>
        {/* Quick Insert Buttons for Caller Instructions */}
        <div className="mt-4">
          <p className="text-base font-bold font-manrope text-gray-700 mb-2">
            Quick Insert:
          </p>
          <div className="flex flex-wrap gap-2">
            {MERGE_TAGS.map((tag) => (
              <Badge
                key={tag.tag}
                onClick={() => onInsertMergeTag(tag.tag)}
                className="bg-[#4A48FF]/10 text-[#4A48FF] border-[#4A48FF]/10 hover:bg-[#3a38ef]/20 text-sm px-3 py-1.5 cursor-pointer"
              >
                {tag.label}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
