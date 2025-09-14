import React from "react";
import { Phone, Clock, User } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { CallStats } from "./types";

interface StatsCardsProps {
  stats: CallStats;
}

export default function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
      <Card className="bg-white shadow-md rounded-3xl">
        <CardContent className="p-4 lg:p-6">
          <div className="flex items-center space-x-3 lg:space-x-6">
            <div className="flex items-center justify-center w-14 h-14 min-w-14 min-h-14 bg-[#EFEEFF] rounded-2xl lg:w-16 lg:h-16 lg:min-w-16 lg:min-h-16">
              <Phone className="w-5 h-5 lg:w-6 lg:h-6 text-[#4A48FF]" />
            </div>
            <div className="flex flex-col gap-3">
              <p className="truncate text-base font-bold font-manrope text-gray-600">
                Total Calls
              </p>
              <p className="text-xl lg:text-3xl font-bold font-manrope text-gray-900">
                {stats.totalCalls}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white shadow-md rounded-3xl">
        <CardContent className="p-4 lg:p-6">
          <div className="flex items-center space-x-3 lg:space-x-6">
            <div className="flex items-center justify-center w-14 h-14 min-w-14 min-h-14 bg-[#EFEEFF] rounded-2xl lg:w-16 lg:h-16 lg:min-w-16 lg:min-h-16">
              <Clock className="w-5 min-w-5 h-5 min-h-5 text-[#4A48FF] lg:w-6 lg:min-w-6 lg:h-6 lg:min-h-6" />
            </div>
            <div className="flex flex-col gap-3">
              <p className="truncate text-base font-bold font-manrope text-gray-600">
                Average Duration
              </p>
              <p className="text-xl lg:text-3xl font-bold font-manrope text-gray-900">
                {stats.averageDuration}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white shadow-md rounded-3xl">
        <CardContent className="p-4 lg:p-6">
          <div className="flex items-center space-x-3 lg:space-x-6">
            <div className="flex items-center justify-center w-14 h-14 min-w-14 min-h-14 bg-[#EFEEFF] rounded-2xl lg:w-16 lg:h-16 lg:min-w-16 lg:min-h-16">
              <User className="w-5 h-5 lg:w-6 lg:h-6 text-[#4A48FF]" />
            </div>
            <div className="flex flex-col gap-3">
              <p className="truncate text-base font-bold font-manrope text-gray-600">
                Unique Callers
              </p>
              <p className="text-xl lg:text-3xl font-bold font-manrope text-gray-900">
                {stats.uniqueCallers.toString().padStart(2, "0")}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
