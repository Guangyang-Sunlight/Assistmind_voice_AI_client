import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import CallVolumeChart from "@/components/CallVolumeChart";
import CallIntentChart from "@/components/CallIntentChart";

interface ChartsSectionProps {
  timeRange: string;
  callVolumeView: string;
  onCallVolumeViewChange: (value: string) => void;
}

export function ChartsSection({
  timeRange,
  callVolumeView,
  onCallVolumeViewChange,
}: ChartsSectionProps) {
  const [chartError, setChartError] = useState<string | null>(null);

  // Example of how to handle chart errors if needed
  const handleChartError = (error: string) => {
    setChartError(error);
    // Auto-clear error after 5 seconds
    setTimeout(() => setChartError(null), 5000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
      <div className="lg:col-span-2">
        {/* Call Volume Over Time */}
        <Card className="h-full">
          <CardHeader className="pt-4 px-4 sm:pt-6 sm:px-6">
            <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
              <div className="text-left">
                <CardTitle className="text-2xl lg:text-3xl font-bold font-manrope">
                  Call Volume Over Time
                </CardTitle>
                <p className="text-base font-semibold font-manrope text-gray-900 mt-1">
                  Long-term trends in call volume
                </p>
              </div>
              <ToggleGroup
                type="single"
                value={callVolumeView}
                onValueChange={(value) =>
                  value && onCallVolumeViewChange(value)
                }
                className="flex w-full sm:w-auto"
              >
                <ToggleGroupItem
                  value="weekly"
                  size="sm"
                  className="flex-1 sm:flex-none h-14 px-3 sm:px-4 py-2 text-sm sm:text-base font-semibold rounded-xl transition-all data-[state=on]:bg-[#4A48FF] data-[state=on]:text-white data-[state=off]:bg-white data-[state=off]:text-gray-700 data-[state=off]:border data-[state=off]:border-gray-200 bg-[#FFFFFF]"
                >
                  <span className="hidden sm:inline">Weekly View</span>
                  <span className="sm:hidden">Weekly</span>
                </ToggleGroupItem>
                <ToggleGroupItem
                  value="monthly"
                  size="sm"
                  className="flex-1 sm:flex-none h-14 px-3 sm:px-4 py-2 text-sm sm:text-base font-semibold rounded-xl transition-all data-[state=on]:bg-[#4A48FF] data-[state=on]:text-white data-[state=off]:bg-white data-[state=off]:text-gray-700 data-[state=off]:border data-[state=off]:border-gray-200 bg-[#FFFFFF]"
                >
                  <span className="hidden sm:inline">Monthly View</span>
                  <span className="sm:hidden">Monthly</span>
                </ToggleGroupItem>
              </ToggleGroup>
            </div>
          </CardHeader>
          <CardContent className="px-4 pb-4 h-full sm:px-6 sm:pb-6">
            {chartError && (
              <Alert className="mb-4">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{chartError}</AlertDescription>
              </Alert>
            )}
            <div className="overflow-x-auto">
              <div className="min-h-[250px] min-w-[600px] sm:min-h-[300px]">
                <CallVolumeChart
                  timeRange={timeRange}
                  callVolumeView={callVolumeView}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-1">
        {/* Call Intent Breakdown */}
        <Card className="h-full">
          <CardHeader className="pt-4 px-4 sm:pt-6 sm:px-6">
            <div className="text-left">
              <CardTitle className="text-2xl lg:text-3xl font-manrope font-bold">
                Call Intent Breakdown
              </CardTitle>
              <p className="text-base font-semibold text-gray-900 mt-1">
                Breakdown of common call reasons
              </p>
            </div>
          </CardHeader>
          <CardContent className="px-4 pb-4 sm:px-6 sm:pb-6 h-full">
            <div className="min-h-[250px] h-1/2 sm:min-h-[300px]">
              <CallIntentChart />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
