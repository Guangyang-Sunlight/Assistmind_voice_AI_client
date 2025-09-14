import React from "react";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import UploadProgress from "./UploadProgress";
import { MAX_DOCUMENTS } from "./constants";

interface FileUploadZoneProps {
  dragActive: boolean;
  isUploading: boolean;
  uploadProgress: number;
  documentCount: number;
  onDrag: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onFileSelect: () => void;
}

export default function FileUploadZone({
  dragActive,
  isUploading,
  uploadProgress,
  documentCount,
  onDrag,
  onDrop,
  onFileSelect,
}: FileUploadZoneProps) {
  return (
    <div
      className={`border-2 border-dashed rounded-2xl p-4 sm:p-8 text-center transition-colors ${
        dragActive
          ? "border-blue-400 bg-blue-50"
          : "border-gray-300 hover:border-gray-400"
      }`}
      onDragEnter={onDrag}
      onDragLeave={onDrag}
      onDragOver={onDrag}
      onDrop={onDrop}
    >
      {isUploading ? (
        <UploadProgress progress={uploadProgress} />
      ) : (
        <>
          <Upload className="h-8 w-8 sm:h-12 sm:w-12 text-gray-400 mx-auto mb-3.5" />
          <p className="text-base sm:text-lg text-gray-900 mb-2.5">
            Upload Documents
          </p>
          <p className="text-sm sm:text-base text-gray-600 mb-3.5">
            Drag and drop your CSV,TXT,DOCX,PDF or click to browse
          </p>
          <Button
            variant="outline"
            className="h-10 border-2 text-sm font-semibold sm:text-base rounded-xl"
            onClick={onFileSelect}
            disabled={documentCount >= MAX_DOCUMENTS}
          >
            Choose File
          </Button>
          <p className="text-xs text-gray-500 mt-2.5 sm:text-sm">
            Max 10 docs, 500KB each
          </p>
        </>
      )}
    </div>
  );
}
