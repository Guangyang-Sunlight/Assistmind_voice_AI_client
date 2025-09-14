import React from "react";
import { Save, ThumbsDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { STATUS_COLORS } from "./constants";
import { CallDetail } from "./types";

interface CallerInfoCardProps {
  call: CallDetail;
  callerName: string;
  phoneNumber: string;
  onCallerNameChange: (name: string) => void;
  onPhoneNumberChange: (number: string) => void;
  onSaveToContacts: () => void;
}

export default function CallerInfoCard({
  call,
  callerName,
  phoneNumber,
  onCallerNameChange,
  onPhoneNumberChange,
  onSaveToContacts,
}: CallerInfoCardProps) {
  return (
    <Card className="bg-white rounded-3xl shadow-md lg:col-span-7">
      <CardHeader className="pb-3">
        <CardTitle className="text-3xl font-bold font-manrope">
          Caller information
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-base font-bold font-manrope text-gray-800">
              Status
            </span>
            <Badge
              className={`${
                STATUS_COLORS[call.status]
              } text-base cursor-pointer`}
            >
              {call.status.charAt(0).toUpperCase() + call.status.slice(1)}
            </Badge>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-base font-bold font-manrope text-gray-800">
              Call sentiment
            </span>
            <Badge className="bg-purple-100 text-[#4A48FF] text-base cursor-pointer hover:bg-purple-200/80">
              <ThumbsDown className="w-4 h-4 mr-2" />
              {call.sentiment.charAt(0).toUpperCase() + call.sentiment.slice(1)}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <Label className="text-base lg:text-lg font-bold text-gray-900 mb-[14px] block font-manrope">
              Name
            </Label>
            <Input
              value={callerName}
              onChange={(e) => onCallerNameChange(e.target.value)}
              className="w-full"
            />
          </div>
          <div>
            <Label className="text-base lg:text-lg font-bold text-gray-900 mb-[14px] block font-manrope">
              Phone number
            </Label>
            <Input
              value={phoneNumber}
              onChange={(e) => onPhoneNumberChange(e.target.value)}
              className="w-full"
            />
          </div>
        </div>

        <div className="pt-2">
          <Button
            onClick={onSaveToContacts}
            className="bg-[#4A48FF] h-12 text-white text-base font-bold font-manrope rounded-xl hover:bg-[#3A38FF]"
          >
            {/* <Save className="w-4 h-4 mr-2" /> */}
            Save to contacts
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
