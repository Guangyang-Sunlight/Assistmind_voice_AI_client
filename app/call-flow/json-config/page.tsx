"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useJsonConfig } from "@/hooks/useJsonConfig";
import { useCallFlow } from "@/hooks/useCallFlow";
import { Textarea } from "@/components/ui/textarea";
import {
  CallFlowLayout,
  ViewModeToggle,
  JsonConfigControls,
  JsonValidationAlert,
} from "@/components/call-flow";

export default function JsonConfigPage() {
  const router = useRouter();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Get real call flow data
  const { nodes, connections } = useCallFlow();

  const {
    jsonConfig,
    isValid,
    validationMessage,
    showSuccess,
    handleJsonChange,
    copyToClipboard,
    downloadJson,
    uploadJson,
    formatJson,
    clearJson,
    saveToLocalStorage,
    refreshFromCurrentFlow,
  } = useJsonConfig();

  // Remove the problematic useEffect that was causing infinite loop
  // The JSON will now update automatically through the custom events in useJsonConfig

  const handleViewModeChange = (mode: string) => {
    if (mode === "visual") {
      router.push("/call-flow");
    } else if (mode === "text") {
      router.push("/call-flow/text-preview");
    }
  };

  return (
    <CallFlowLayout
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      viewMode="json"
      nodePaletteProps={{
        isReadOnly: true,
      }}
    >
      {/* JSON Config Workspace */}
      <div className="flex-1 flex flex-col h-full min-h-[800px] px-4 pb-14 sm:p-0">
        {/* Controls */}
        <JsonConfigControls
          isValid={isValid}
          onUploadJson={uploadJson}
          onDownloadJson={downloadJson}
          onCopyToClipboard={copyToClipboard}
          onFormatJson={formatJson}
          onClearJson={clearJson}
          onSaveToLocalStorage={saveToLocalStorage}
          onRefreshFromFlow={refreshFromCurrentFlow}
        />

        {/* Validation Alert */}
        <JsonValidationAlert isValid={isValid} message={validationMessage} />

        {/* JSON Content Area */}
        <div className="flex-1 relative pt-6 overflow-auto h-full">
          <Textarea
            value={jsonConfig}
            onChange={(e) => handleJsonChange(e.target.value)}
            className="font-mono text-sm h-full w-full resize-none bg-transparent text-white border-none"
            placeholder="Enter your JSON configuration here..."
          />
        </div>

        {/* Bottom Controls */}
        <div className="flex flex-col items-end lg:flex-row lg:items-center lg:justify-end gap-3 p-2">
          <ViewModeToggle
            className="!bg-white rounded-xl p-1"
            currentMode={"json"}
            onModeChange={handleViewModeChange}
          />
        </div>
      </div>
    </CallFlowLayout>
  );
}
