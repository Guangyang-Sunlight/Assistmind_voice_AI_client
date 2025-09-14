import React from "react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Message } from "./types";

interface TranscriptTabsProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  transcript: Message[];
}

export default function TranscriptTabs({
  currentTab,
  onTabChange,
  transcript,
}: TranscriptTabsProps) {
  return (
    <Tabs value={currentTab} onValueChange={onTabChange}>
      <TabsList className="bg-white h-[68px] rounded-[20px] shadow-md p-1.5 w-full">
        <TabsTrigger
          value="transcript"
          className="flex-1 h-14 text-lg lg:text-xl font-manrope font-bold data-[state=active]:bg-[#ededff] data-[state=active]:text-[#4A48FF] data-[state=inactive]:text-gray-600 rounded-2xl transition-all"
        >
          Transcript
        </TabsTrigger>
        <TabsTrigger
          value="summary"
          className="flex-1 h-14 text-lg lg:text-xl font-manrope font-bold data-[state=active]:bg-[#ededff] data-[state=active]:text-[#4A48FF] data-[state=inactive]:text-gray-600 rounded-2xl transition-all"
        >
          Summary
        </TabsTrigger>
      </TabsList>

      <TabsContent
        value="transcript"
        className="bg-white rounded-3xl mt-3 p-4 shadow-md lg:p-6"
      >
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {transcript.map((message) => (
            <div
              key={message.id}
              className={`flex items-end gap-4 ${
                message.speaker === "caller"
                  ? "flex-row-reverse space-x-reverse"
                  : ""
              }`}
            >
              <Avatar className="w-7 h-7 sm:w-16 sm:h-16">
                <AvatarFallback className="text-sm bg-pink-100 text-pink-600">
                  {message.speaker === "ai" ? "B" : "D"}
                </AvatarFallback>
              </Avatar>
              <div
                className={`max-w-xs lg:max-w-md px-4 py-6 text-gray-900 rounded-t-3xl ${
                  message.speaker === "ai"
                    ? "bg-gray-100  rounded-br-3xl rounded-bl-none"
                    : "bg-[#EDEDFF] rounded-br-none rounded-bl-3xl"
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <p
                  className="text-base font-semibold mt-3"
                >
                  {message.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>
      </TabsContent>

      <TabsContent
        value="summary"
        className="bg-white rounded-3xl mt-3 p-4 shadow-md lg:p-6"
      >
        <div className="prose max-w-none">
          <h3 className="text-2xl font-bold font-manrope mb-4">Call Summary</h3>
          <p className="text-gray-700 leading-relaxed font-medium font-manrope">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
          <p className="text-gray-700 leading-relaxed mt-4 font-medium font-manrope">
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum.
          </p>
          <p className="text-gray-700 leading-relaxed mt-4 font-medium font-manrope">
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum.
          </p>
        </div>
      </TabsContent>
    </Tabs>
  );
}
