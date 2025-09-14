import React from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CampaignStatus } from "./types";

interface CampaignStatusChartProps {
  statusData: CampaignStatus[];
}

export default function CampaignStatusChart({
  statusData,
}: CampaignStatusChartProps) {
  // Calculate cumulative percentages for chart segments
  const calculateChartSegments = () => {
    let cumulative = 0;
    return statusData.map((item) => {
      const start = cumulative;
      cumulative += item.percentage;
      return {
        ...item,
        start,
        end: cumulative,
      };
    });
  };

  const segments = calculateChartSegments();

  return (
    <Card className="rounded-3xl shadow-md lg:col-span-5 2xl:lg:col-span-4">
      <CardHeader>
        <CardTitle className="text-3xl font-bold">
          Campaign Status Breakdown
        </CardTitle>
        <p className="!mt-2 text-sm font-bold font-manrope text-gray-500">
          Breakdown of common call reasons
        </p>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center gap-6 sm:flex-row lg:flex-col xl:flex-row xl:gap-8">
          {/* Donut Chart */}
          <div className="relative w-48 h-48">
            <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 56 56">
              <circle
                cx="28"
                cy="28"
                r="20"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="16"
              />
              {segments.map((segment, index) => {
                const colorMap: { [key: string]: string } = {
                  "bg-blue-500": "#3b82f6",
                  "bg-green-500": "#10b981",
                  "bg-orange-500": "#f97316",
                  "bg-red-500": "#ef4444",
                  "bg-gray-500": "#6b7280",
                };
                return (
                  <circle
                    key={index}
                    cx="28"
                    cy="28"
                    r="20"
                    fill="none"
                    stroke={colorMap[segment.color] || segment.color}
                    strokeWidth="16"
                    strokeDasharray={`${(segment.percentage / 100) * 125.66} ${
                      125.66 - (segment.percentage / 100) * 125.66
                    }`}
                    strokeDashoffset={`-${(segment.start / 100) * 125.66}`}
                  />
                );
              })}
            </svg>

            {/* Percentage Labels on Chart */}
            <div className="absolute inset-0">
              {segments.map((segment, index) => {
                // Calculate position for percentage label within the segment
                const segmentAngle = (segment.percentage / 100) * 360; // Convert percentage to degrees
                const startAngle = (segment.start / 100) * 360; // Starting angle of segment
                const midAngle = startAngle + segmentAngle / 2; // Middle of the segment

                // Convert to radians and calculate position
                // SVG is rotated -90 degrees, so we need to adjust our angle calculation
                const angleRad = (midAngle - 90) * (Math.PI / 180); // -90 to account for SVG rotation

                // Position the text within the segment by using a radius that places it in the middle of the segment
                // For small segments (< 10%), position outside the circle to avoid overlap
                // For larger segments, position inside the circle
                const isSmallSegment = segment.percentage < 5;
                const radius = isSmallSegment ? 110 : 70; // Outside for small segments, inside for large ones
                const x = Math.cos(angleRad) * radius;
                const y = Math.sin(angleRad) * radius;

                return (
                  <div
                    key={index}
                    className="absolute text-xs font-bold text-white pointer-events-none"
                    style={{
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                      transform: "translate(-50%, -50%)",
                      textShadow: "1px 1px 2px rgba(0,0,0,0.8)",
                      zIndex: 10,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {segment.percentage}%
                  </div>
                );
              })}
            </div>
          </div>

          {/* Legend */}
          <div className="flex-1 grid grid-cols-2 gap-4 xl:grid-cols-1">
            {statusData.map((item, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                <span className="text-sm text-gray-700">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
