import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Calendar } from "lucide-react";
import { LoadingSpinner } from "./LoadingSpinner";
import { IntegrationCard as IntegrationCardType } from "./types";

interface IntegrationCardProps {
  integration: IntegrationCardType;
  onConfigure: (integrationId: string) => void;
  onTest: (integrationId: string) => void;
  onDisconnect: (integrationId: string) => void;
  loading?: string | null;
}

export const IntegrationCard: React.FC<IntegrationCardProps> = ({
  integration,
  onConfigure,
  onTest,
  onDisconnect,
  loading,
}) => {
  const isConfiguring = loading === integration.id;
  const isTesting = loading === `${integration.id}-test`;
  const isDisconnecting = loading === `${integration.id}-disconnect`;
  const isAnyLoading = isConfiguring || isTesting || isDisconnecting;

  return (
    <Card className="bg-white shadow-md border border-gray-200 h-full flex flex-col">
      <CardHeader className="p-4 gap-4 sm:p-6 sm:pb-4 flex-shrink-0">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-3">
            {integration.icon || (
              <Calendar className="w-6 h-6 min-w-6 min-h-6 p-1 text-[#4A48FF] bg-[#4A48FF]/10 rounded-md sm:w-11 sm:h-11 sm:min-w-11 sm:min-h-11 sm:p-2.5 sm:rounded-xl" />
            )}
            <CardTitle className="text-2xl font-bold text-gray-900">
              {integration.title}
            </CardTitle>
          </div>
          {integration.isActive && (
            <Badge className="bg-[#09AC4714] text-[#09AC47] font-bold font-manrope text-base hover:bg-[#09AC47]/20">
              Active
            </Badge>
          )}
        </div>
        <p className="text-base font-semibold font-manrope text-gray-600">
          {integration.description}
        </p>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-4 pt-0 sm:p-6 sm:pt-0">
        <div className="space-y-4 flex-1">
          <h4 className="text-2xl font-bold font-manrope text-gray-900">
            Key Features:
          </h4>
          <ul className="space-y-1">
            {integration.features.map((feature, index) => (
              <li
                key={index}
                className="flex items-center space-x-2 text-base text-gray-600 font-medium font-manrope"
              >
                <Image
                  src="/images/integration/check_feature.svg"
                  alt="checkout"
                  width={30}
                  height={30}
                  className="w-4 h-4"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-2 pt-4 mt-auto sm:flex-row">
          <Button
            className="h-12 px-4 rounded-xl bg-[#4A48FF] hover:bg-[#3a38ef] text-white text-base font-manrope font-bold"
            onClick={() => onConfigure(integration.id)}
            disabled={isAnyLoading}
          >
            {isConfiguring ? (
              <>
                <LoadingSpinner size="sm" className="mr-2" />
                Configuring...
              </>
            ) : (
              "Configure"
            )}
          </Button>
          <Button
            variant="outline"
            className="h-12 px-4 rounded-xl border-2 text-base font-manrope font-bold"
            onClick={() => onTest(integration.id)}
            disabled={isAnyLoading}
          >
            {isTesting ? (
              <>
                <LoadingSpinner size="sm" className="mr-2" />
                Testing...
              </>
            ) : (
              "Test"
            )}
          </Button>
          <Button
            variant="outline"
            className="h-12 px-4 rounded-xl text-[#f36666] hover:text-red-500 border-2 border-[#f36666] text-base font-manrope font-bold"
            onClick={() => onDisconnect(integration.id)}
            disabled={isAnyLoading}
          >
            {isDisconnecting ? (
              <>
                <LoadingSpinner size="sm" className="mr-2" />
                Disconnecting...
              </>
            ) : (
              "Disconnect"
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
