import React from "react";
import Link from "next/link";
import { Copy, X, Save, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

interface JsonConfigControlsProps {
  isValid: boolean;
  onUploadJson: () => void;
  onDownloadJson: () => void;
  onCopyToClipboard: () => void;
  onFormatJson: () => void;
  onClearJson: () => void;
  onSaveToLocalStorage: () => void;
  onRefreshFromFlow?: () => void;
}

export default function JsonConfigControls({
  isValid,
  onUploadJson,
  onDownloadJson,
  onCopyToClipboard,
  onFormatJson,
  onClearJson,
  onSaveToLocalStorage,
  onRefreshFromFlow,
}: JsonConfigControlsProps) {
  return (
    <div className="pt-3 flex flex-col justify-between items-start gap-3 sm:flex-row sm:items-center sm:pt-0">
      <h1 className="text-lg font-semibold text-white">
        Flow Configuration (JSON)
      </h1>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 w-full sm:w-auto">
        {onRefreshFromFlow && (
          <Button
            variant="outline"
            onClick={onRefreshFromFlow}
            className="w-full bg-white border-2 border-gray-200 text-gray-700 text-base hover:bg-gray-50 h-10 px-4 rounded-xl sm:w-auto"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        )}
        <Button
          variant="outline"
          onClick={onCopyToClipboard}
          className="w-full bg-white border-2 border-gray-200 text-gray-700 text-base hover:bg-gray-50 h-10 px-4 rounded-xl sm:w-auto"
        >
          <Copy className="h-4 w-4 mr-2" />
          Copy
        </Button>
        <Button
          variant="outline"
          onClick={onClearJson}
          className="w-full bg-white border-2 border-gray-200 text-gray-700 text-base hover:bg-gray-50 h-10 px-4 rounded-xl sm:w-auto"
        >
          <X className="h-4 w-4 mr-2" />
          Clear
        </Button>
        <Link href="/call-flow">
          <Button className="w-full bg-[#4A48FF] hover:bg-[#3A38FF] text-base text-white h-10 px-4 rounded-xl sm:w-auto">
            <Save className="h-4 w-4 mr-2" />
            Save
          </Button>
        </Link>
      </div>
    </div>
  );
}
