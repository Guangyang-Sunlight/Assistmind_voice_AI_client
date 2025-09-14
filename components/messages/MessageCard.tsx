import React from "react";
import { Eye } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCardProps } from "./types";
import ContactCard from "./ContactCard";
import MessageTags from "./MessageTags";

export default function MessageCard({
  message,
  onView,
  className = "",
}: MessageCardProps) {
  return (
    <div className={`mx-auto ${className}`}>
      <Card className="rounded-3xl shadow-md">
        <CardContent className="py-4 px-4 sm:py-6">
          <div className="flex flex-col w-full items-start sm:flex-row sm:items-center gap-2 sm:gap-0">
            {/* Left Section - Contact Information */}
            <ContactCard contact={message.contact} />

            {/* Vertical Separator Line - Hidden on mobile */}
            <div className="hidden sm:block w-px h-24 bg-gray-200 mx-4"></div>

            {/* Right Section - Message Details and Actions */}
            <div className="flex w-full sm:flex-1 flex-row justify-between items-center gap-4">
              {/* Message Preview and View Button */}
              {/* Tags */}
              <div className="flex flex-col gap-4">
                {message.tags.length > 0 && (
                  <div className="mt-2">
                    <MessageTags tags={message.tags} />
                  </div>
                )}
                <div className="flex w-full justify-between items-start space-x-3">
                  {/* Message Preview */}
                  <p className="text-sm text-gray-600 flex-1 min-w-0 font-bold">
                    {message.preview}
                  </p>
                </div>
              </div>

              {/* View Button */}
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 border-gray-300 hover:bg-gray-50 flex-shrink-0"
                onClick={() => onView(message.id)}
              >
                <Eye className="h-4 w-4 text-gray-600" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
