import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, TrendingUp, CheckCircle, Phone, Users } from "lucide-react";

export interface MetricCard {
  title: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  iconColor: string;
}

interface CampaignDetailMetricsProps {
  metrics: MetricCard[];
}

export default function CampaignDetailMetrics({
  metrics,
}: CampaignDetailMetricsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 w-full gap-3 sm:gap-4 xl:flex xl:flex-row xl:justify-between">
      {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4"> */}
      {metrics.map((card, index) => (
        <Card
          key={index}
          className={`${
            index === 0 ? "min-w-48" : "min-w-0"
          } rounded-3xl shadow-md w-full`}
          // className="rounded-3xl shadow-md w-full"
        >
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="text-sm sm:text-base font-manrope text-gray-600 mb-2 truncate 2xl:text-lg">
                  {card.title}
                </h3>
                <span className="text-xl sm:text-2xl font-bold text-gray-900 block truncate 2xl:text-3xl">
                  {card.value}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
