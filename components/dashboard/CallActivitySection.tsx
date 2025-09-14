import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import CallActivityChart from "@/components/CallActivityChart";

export function CallActivitySection() {
  return (
    <div className="flex w-full">
      <Card className="flex flex-col w-full">
        <CardHeader className="pt-4 px-4 sm:pt-6 sm:px-6">
          <div className="text-left">
            <CardTitle className="text-2xl lg:text-3xl font-manrope font-bold">
              Call Activity
            </CardTitle>
            <p className="text-base font-semibold text-gray-900 mt-1 tracking-tight">
              Daily overview: call volume + avg. call duration
            </p>
          </div>
        </CardHeader>
        <CardContent className="px-4 pb-4 sm:px-6 sm:pb-6">
          <div className="overflow-x-auto">
            <div className="min-w-[600px] min-h-[250px] sm:min-h-[300px]">
              <CallActivityChart />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
