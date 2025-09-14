import React from "react";
import { Info } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MobileFriendlyTooltip } from "@/components/ui/mobile-friendly-tooltip";

interface AgentBehaviorStepProps {
  agentName: string;
  roles: string[];
  selectedServices: string[];
  agentInstructions: string;
  onAgentInstructionsChange: (value: string) => void;
  onTest: () => void;
  onLaunch: () => void;
  showLoading: boolean;
}

export function AgentBehaviorStep({
  agentName,
  roles,
  selectedServices,
  agentInstructions,
  onAgentInstructionsChange,
  onTest,
  onLaunch,
  showLoading,
}: AgentBehaviorStepProps) {
  return (
    <div className="space-y-6">
      {/* Agent Behavior Header with Buttons */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0 mt-6">
        <h3 className="text-xl sm:text-2xl font-bold font-manrope text-gray-900">
          Agent Behavior
        </h3>

        {/* Test and Launch Buttons - Positioned opposite to Agent Behavior */}
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 w-full sm:w-auto">
          <Button
            variant="outline"
            className="w-full h-14 rounded-xl sm:w-auto bg-gray-100 text-gray-700 hover:bg-gray-200 font-manrope font-bold"
            onClick={onTest}
          >
            Test my Agent
          </Button>
          <Button
            onClick={onLaunch}
            disabled={showLoading}
            className="w-full h-14 rounded-xl sm:w-auto bg-[#4A48FF] hover:bg-[#4A48FF] text-white font-manrope font-bold"
          >
            {showLoading ? "Launching..." : "Launch my Agent"}
          </Button>
        </div>
      </div>

      <hr className="border-gray-200" />

      {/* Agent Instructions */}
      <div className="space-y-4">
        <h4 className="flex items-center gap-2 text-lg sm:text-xl font-bold font-manrope text-gray-900">
          Agent Instructions
          <MobileFriendlyTooltip content="This prompt is auto-generated using your setup info, website, and Google Business Profile. You can freely edit or fine-tune it as needed. Max 8000 characters">
            <Info
              className="w-4 h-4 text-[#4A48FF] cursor-pointer"
              strokeWidth={3}
            />
          </MobileFriendlyTooltip>
        </h4>
        <div className="space-y-3">
          <Textarea
            value={agentInstructions}
            onChange={(e) => onAgentInstructionsChange(e.target.value)}
            className="resize-y w-full min-h-[400px] border border-gray-300 p-3 focus:border-blue-500 focus:ring-blue-500"
            placeholder={
              agentInstructions ||
              `${agentName}, ${roles.join(", ")}, ${selectedServices.join(
                ", "
              )}, You are a helpful customer service representative. Be professional, friendly, and efficient. Always ask for clarification if you're unsure about what the customer needs.`
            }
            maxLength={8000}
            disabled={showLoading}
          />
          <div className="flex items-center space-x-3">
            <Info
              className="w-5 h-5 text-[#f04438] cursor-pointer"
              strokeWidth={2.5}
            />
            <span className="text-base text-[#f04438] font-manrope font-medium">
              8000-character limit
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
