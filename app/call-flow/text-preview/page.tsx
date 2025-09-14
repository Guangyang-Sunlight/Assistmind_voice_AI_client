"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useTextPreview } from "@/hooks/useTextPreview";
import {
  CallFlowLayout,
  ViewModeToggle,
  TextPreviewContent,
  TextPreviewControls,
} from "@/components/call-flow";

export default function TextPreviewPage() {
  const router = useRouter();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { flowData, showSuccess, copyToClipboard, downloadText } =
    useTextPreview();

  const handleViewModeChange = (mode: string) => {
    if (mode === "visual") {
      router.push("/call-flow");
    } else if (mode === "json") {
      router.push("/call-flow/json-config");
    }
  };

  return (
    <CallFlowLayout
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      viewMode="text"
      nodePaletteProps={{
        isReadOnly: true,
      }}
    >
      {/* Text Preview Workspace */}
      <div className="flex-1 flex flex-col h-full min-h-[800px] px-4 pb-14 sm:p-0">
        {/* Controls */}
        <TextPreviewControls
          showSuccess={showSuccess}
          onCopyToClipboard={copyToClipboard}
          onDownloadText={downloadText}
        />

        {/* Content */}
        <TextPreviewContent
          flowData={flowData}
          showSuccess={showSuccess}
          onCopyToClipboard={copyToClipboard}
          onDownloadText={downloadText}
        />

        {/* Bottom Controls */}
        <div className="flex flex-col items-end lg:flex-row lg:items-center lg:justify-end gap-3 p-2">
          <ViewModeToggle
            className="!bg-white rounded-xl p-1"
            currentMode={"text"}
            onModeChange={handleViewModeChange}
          />
        </div>
      </div>
    </CallFlowLayout>
  );
}
