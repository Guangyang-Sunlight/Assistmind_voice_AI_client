import React from "react";

import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { DeveloperTool } from "./types";
import { IconRenderer } from "./IconRenderer";
import Image from "next/image";

interface DeveloperToolCardProps {
  tool: DeveloperTool;
}

export const DeveloperToolCard: React.FC<DeveloperToolCardProps> = ({
  tool,
}) => {
  return (
    <Card className="bg-white shadow-md border border-gray-200">
      <CardContent className="p-4 sm:p-6">
        <div className="flex flex-col items-start gap-6">
          <div className="flex flex-row justify-start gap-4 w-full">
            <div className="w-12 h-12 p-2 bg-[#4A48FF1A] rounded-xl">
              <Image
                src={"/images/integration/diamond.svg"}
                width={32}
                height={32}
                className="w-full h-full"
                alt="diamond"
              />
            </div>
            <div className="flex flex-col gap-1">
              <CardTitle className="text-lg font-semibold text-gray-900 font-manrope">
                {tool.title}
              </CardTitle>
              <p className="text-sm text-gray-500 font-manrope font-bold">
                {tool.subtitle}
              </p>
            </div>
          </div>
          <p className="text-sm text-gray-600 font-manrope font-bold">
            {tool.description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
