import React from "react";
import { Link } from "lucide-react";

import { DeveloperToolCard } from "./DeveloperToolCard";
import { DeveloperTool } from "./types";

interface DeveloperToolsSectionProps {
  tools: DeveloperTool[];
}

export const DeveloperToolsSection: React.FC<DeveloperToolsSectionProps> = ({
  tools,
}) => {
  return (
    <div className="space-y-4 border border-gray-300 p-4 rounded-3xl bg-[#FFFFFF] sm:p-6">
      <div className="flex items-center gap-3.5">
        <div className="flex justify-center items-center w-14 h-14 p-4 rounded-2xl bg-[#4A48FF1A]">
          <Link className="w-full h-full items-center text-[#4A48FF]" />
        </div>
        <h2 className="text-3xl font-bold font-manrope text-gray-900">
          Developer Tools
        </h2>
      </div>
      <p className="text-base font-manrope font-bold text-gray-600">
        Advanced integration options for custom workflows and automation.
      </p>

      <div className="pt-3 grid grid-cols-1 md:grid-cols-2 gap-6">
        {tools.map((tool) => (
          <DeveloperToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </div>
  );
};
