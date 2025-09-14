import React from "react";
import { Play, Pause, Clock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { TYPE_COLORS } from "./constants";
import { CallDetail } from "./types";

interface CallDetailsCardProps {
  call: CallDetail;
  isPlaying: boolean;
  onPlayPause: () => void;
}

export default function CallDetailsCard({
  call,
  isPlaying,
  onPlayPause,
}: CallDetailsCardProps) {
  return (
    <Card className="bg-white rounded-3xl shadow-md lg:col-span-5">
      <div className="p-4 lg:p-5 h-full">
        <div className="flex flex-col justify-between items-stretch h-full gap-7">
          <div>
            <Badge
              className={`${
                TYPE_COLORS[call.type]
              } text-sm font-bold cursor-pointer`}
            >
              {call.type.charAt(0).toUpperCase() + call.type.slice(1)}
            </Badge>
          </div>
          <div className="flex flex-col gap-4">
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">
              {call.caller}
            </h1>
            <div className="flex flex-row items-center gap-2">
              <Clock className="w-4 h-4" />
              <p className="text-gray-800 font-bold font-manrope">
                {call.dateTime} • {call.duration}
              </p>
            </div>
          </div>

          {/* Audio Player */}
          <div className="flex items-center w-full h-[60px] bg-gray-50 rounded-3xl border border-gray-200 px-4 py-2">
            <div className="flex items-center w-full space-x-3 lg:space-x-4">
              <Button
                onClick={onPlayPause}
                size="sm"
                className="bg-[#4A48FF] font-bold font-manrope rounded-full hover:bg-[#3a38ef]"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4" fill="white" />
                ) : (
                  <Play className="w-4 h-4" fill="white" />
                )}
              </Button>
              <div className="flex-1">
                {/* <Slider
                  defaultValue={[30]}
                  max={100}
                  step={1}
                  className="w-full"
                /> */}
                <div className="w-full flex flex-row justify-between items-center gap-3 space-y-0">
                  {/* Progress Track */}
                  <div className="w-full flex bg-gray-300 rounded-full h-1.5 relative">
                    {/* Progress Fill */}
                    <div
                      className="bg-[#9DA3A8] h-1.5 rounded-full transition-all duration-300"
                      style={{ width: "65%" }}
                    />
                    {/* Draggable Knob */}
                    <div
                      className="absolute w-4 h-4 bg-gray-200 border-4 border-gray-400 rounded-full shadow-md -top-1 transition-all duration-300"
                      style={{ left: "calc(65% - 6px)" }}
                    />
                  </div>
                </div>
              </div>
              {/* <Button
                variant="ghost"
                size="sm"
                className="font-bold font-manrope"
              >
                <Volume2 className="w-4 h-4" />
              </Button> */}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-row justify-between items-center gap-2.5">
            <Button
              variant="outline"
              className="flex-1 h-12 border-2 rounded-xl font-bold font-manrope"
            >
              Audio
            </Button>
            <Button
              variant="outline"
              className="flex-1 h-12 border-2 rounded-xl font-bold font-manrope"
            >
              Transcript
            </Button>
            <Button
              variant="destructive"
              className="flex-1 h-12 rounded-xl font-bold font-manrope"
            >
              Archive
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
