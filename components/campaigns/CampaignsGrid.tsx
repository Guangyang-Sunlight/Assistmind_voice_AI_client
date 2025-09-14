import React from "react";
import { Play, Pause } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Campaign } from "./types";
import Link from "next/link";

interface CampaignsGridProps {
  campaigns: Campaign[];
  onToggleCampaign?: (campaignId: number) => void;
}

export default function CampaignsGrid({
  campaigns,
  onToggleCampaign,
}: CampaignsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
      {campaigns.map((campaign) => (
        <Card
          key={campaign.id}
          className="rounded-3xl shadow-md hover:shadow-md transition-shadow"
        >
          <CardContent className="p-4 sm:p-6">
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">
                    {campaign.title}
                  </h3>
                  <p className="text-base font-semibold text-gray-700">
                    Created: {campaign.createdDate}
                  </p>
                </div>
                <Badge
                  className={`text-xs px-2 py-1 rounded-full font-semibold font-manrope ${campaign.typeColor}`}
                >
                  {campaign.type}
                </Badge>
              </div>

              {/* Description */}
              <p className="text-sm font-bold font-manrope text-gray-600 line-clamp-2">
                {campaign.description}
              </p>

              {/* Metrics */}
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-4">
                  <div className="flex flex-col gap-1">
                    <div className="text-gray-700">Recipients</div>
                    <div className="text-lg font-bold font-manrope text-gray-900">
                      {campaign.recipients}
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="text-gray-700">Completed</div>
                    <div className="text-lg font-bold font-manrope text-gray-900">
                      {campaign.completed}
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 font-bold font-manrope">
                    Progress
                  </span>
                  <span className="font-semibold text-gray-900">
                    {campaign.progress}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-[#4A48FF] h-2 rounded-full transition-all duration-300"
                    style={{ width: `${campaign.progress}%` }}
                  ></div>
                </div>
              </div>

              {/* Status and Time */}
              <div className="flex items-center justify-between">
                <Badge
                  className={`text-sm font-bold font-manrope px-2 py-1 rounded-full ${campaign.statusColor}`}
                >
                  {campaign.status}
                </Badge>
                <span className="text-sm font-bold font-manrope text-gray-500">
                  {campaign.timeRemaining}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-4 pt-2 sm:space-x-6">
                <Link href={`/campaigns/${campaign.id}`} className="flex-1">
                  <Button className="w-full h-14 bg-[#4A48FF] hover:bg-[#9392eb] text-white text-lg font-base rounded-xl">
                    View Details
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-14 w-16 rounded-xl border-gray-300"
                  onClick={() => onToggleCampaign?.(campaign.id)}
                >
                  {campaign.status === "Paused" ? (
                    <Play className="w-6 h-6 min-w-6 min-h-6" fill="black" />
                  ) : (
                    <Pause className="w-6 h-6 min-w-6 min-h-6" fill="black" />
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
