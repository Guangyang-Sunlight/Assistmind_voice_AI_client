import React from "react";
import { Save, X } from "lucide-react";

import { Button } from "@/components/ui/button";

interface TextPreviewControlsProps {
  showSuccess: boolean;
  onCopyToClipboard: () => void;
  onDownloadText: () => void;
}

export default function TextPreviewControls({
  showSuccess,
  onCopyToClipboard,
  onDownloadText,
}: TextPreviewControlsProps) {
  return (
    <div className="flex flex-col-reverse justify-between items-end gap-3 sm:flex-row sm:items-center">
      <div className="flex flex-col gap-2 w-full">
        <h4 className="text-xl text-gray-900 font-bold">No flow configured</h4>
        <p className="text-sm">Add nodes to the canvas to see the flow sequence</p>
      </div>
      <div className="flex items-center space-x-4">
        <Button
          variant="outline"
          size="sm"
          onClick={onCopyToClipboard}
          className="bg-white border-2 border-gray-200 text-gray-700 text-base hover:bg-gray-50 h-10 px-4 rounded-xl"
        >
          <X className="h-4 w-4 mr-2 border border-gray-700 p-px text-gray-900 rounded-full" />
          Clear
        </Button>
        {/* <Button
          variant="outline"
          size="sm"
          onClick={onDownloadText}
          className="bg-white border-2 border-gray-200 text-gray-700 text-base hover:bg-gray-50 h-10 px-4 rounded-xl"
        >
          <Download className="h-4 w-4 mr-2" />
          Download
        </Button> */}
        <Button
          size="sm"
          className="bg-[#4A48FF] hover:bg-[#3A38FF] text-white text-base h-10 px-4 rounded-xl"
        >
          <Save className="h-4 w-4 mr-2" />
          Save Flow
        </Button>
      </div>
    </div>
  );
}
