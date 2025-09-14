import React from "react";
import { IntegrationStatus } from "./types";

interface IntegrationStatusBarProps {
  status: IntegrationStatus;
  description: string;
}

export const IntegrationStatusBar: React.FC<IntegrationStatusBarProps> = ({
  status,
  description,
}) => {
  return (
    <div className="flex flex-col justify-between items-center gap-2 mt-2 sm:flex-row">
      <div className="flex">
        <p className="font-semibold font-manrope text-base">{description}</p>
      </div>
      <div className="flex gap-2 sm:gap-4">
        {/* Active Integrations Status */}
        <div className="relative bg-white rounded-xl px-4 py-2 shadow-md border border-gray-200">
          <div className="flex items-center space-x-2 h-full">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="truncate font-semibold font-manrope text-sm text-gray-900">
              Active Integrations: {status.activeCount}
            </span>
          </div>
        </div>

        {/* Developer Tools Status */}
        <div className="bg-white rounded-xl px-4 py-2 shadow-md border border-gray-200">
          <span className="truncate font-semibold font-manrope text-sm text-gray-900">
            Developer Tools: {status.developerToolsCount}
          </span>
        </div>
      </div>
    </div>
  );
};
