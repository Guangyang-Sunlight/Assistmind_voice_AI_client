import React, { useState, useRef, useCallback } from "react";
import { Plus, Upload, Trash2, Download } from "lucide-react";
import * as XLSX from "xlsx";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Recipient } from "./types";

interface RecipientUploadFormProps {
  uploadMethod: "file-upload" | "manual-input";
  recipients: Recipient[];
  onUploadMethodChange: (method: "file-upload" | "manual-input") => void;
  onRecipientsChange: (recipients: Recipient[]) => void;
  onAddRecipient: () => void;
  onRemoveRecipient: (index: number) => void;
  onRecipientChange: (
    index: number,
    field: keyof Recipient,
    value: string
  ) => void;
  onDownloadSampleFile: () => void;
}

export default function RecipientUploadForm({
  uploadMethod,
  recipients,
  onUploadMethodChange,
  onRecipientsChange,
  onAddRecipient,
  onRemoveRecipient,
  onRecipientChange,
  onDownloadSampleFile,
}: RecipientUploadFormProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    setUploadError(null);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  }, []);

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files && files.length > 0) {
        setUploadError(null);
        handleFileUpload(files[0]);
      }
    },
    []
  );

  const handleFileUpload = async (file: File) => {
    setIsProcessing(true);
    setUploadError(null);

    try {
      // Validate file type
      const allowedTypes = [
        "text/csv",
        "application/vnd.ms-excel",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      ];

      if (
        !allowedTypes.includes(file.type) &&
        !file.name.match(/\.(csv|xlsx?)$/i)
      ) {
        throw new Error("Please upload a valid CSV or Excel file");
      }

      // Validate file size (25MB)
      if (file.size > 25 * 1024 * 1024) {
        throw new Error("File size must be less than 25MB");
      }

      const recipients = await parseFile(file);
      onRecipientsChange(recipients);
    } catch (error) {
      setUploadError(
        error instanceof Error ? error.message : "Failed to process file"
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const parseFile = async (file: File): Promise<Recipient[]> => {
    return new Promise((resolve, reject) => {
      if (
        file.type === "text/csv" ||
        file.name.toLowerCase().endsWith(".csv")
      ) {
        // Parse CSV
        const reader = new FileReader();

        reader.onload = (e) => {
          try {
            const content = e.target?.result as string;
            const recipients = parseCSV(content);
            resolve(recipients);
          } catch (error) {
            reject(error);
          }
        };

        reader.onerror = () => reject(new Error("Failed to read CSV file"));
        reader.readAsText(file);
      } else {
        // Parse Excel file
        const reader = new FileReader();

        reader.onload = (e) => {
          try {
            const data = new Uint8Array(e.target?.result as ArrayBuffer);
            const workbook = XLSX.read(data, { type: "array" });
            const recipients = parseExcel(workbook);
            resolve(recipients);
          } catch (error) {
            reject(error);
          }
        };

        reader.onerror = () => reject(new Error("Failed to read Excel file"));
        reader.readAsArrayBuffer(file);
      }
    });
  };

  const parseCSV = (content: string): Recipient[] => {
    const lines = content.split("\n").filter((line) => line.trim());
    if (lines.length < 2) {
      throw new Error(
        "CSV file must contain at least a header row and one data row"
      );
    }

    const headers = lines[0]
      .split(",")
      .map((h) => h.trim().toLowerCase().replace(/["']/g, ""));

    // Find name and phone number columns
    const nameIndex = headers.findIndex((h) => h.includes("name"));
    const phoneIndex = headers.findIndex(
      (h) => h.includes("phone") || h.includes("number")
    );

    if (nameIndex === -1 || phoneIndex === -1) {
      throw new Error('CSV must contain "name" and "phone_number" columns');
    }

    const recipients: Recipient[] = [];

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      // Handle quoted values properly
      const values = parseCSVLine(line);
      const name = values[nameIndex] || "";
      const phoneNumber = values[phoneIndex] || "";

      if (name && phoneNumber) {
        recipients.push({
          id: Date.now() + i,
          name: name.trim(),
          phoneNumber: phoneNumber.trim(),
        });
      }
    }

    if (recipients.length === 0) {
      throw new Error("No valid recipients found in the CSV file");
    }

    return recipients;
  };

  const parseCSVLine = (line: string): string[] => {
    const result = [];
    let current = "";
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];

      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === "," && !inQuotes) {
        result.push(current);
        current = "";
      } else {
        current += char;
      }
    }

    result.push(current);
    return result.map((val) => val.trim().replace(/^["']|["']$/g, ""));
  };

  const parseExcel = (workbook: XLSX.WorkBook): Recipient[] => {
    const sheetName = workbook.SheetNames[0];
    if (!sheetName) {
      throw new Error("Excel file must contain at least one sheet");
    }

    const worksheet = workbook.Sheets[sheetName];
    const jsonData = XLSX.utils.sheet_to_json(worksheet, {
      header: 1,
    }) as string[][];

    if (jsonData.length < 2) {
      throw new Error(
        "Excel file must contain at least a header row and one data row"
      );
    }

    const headers = jsonData[0].map(
      (h) => h?.toString().toLowerCase().trim() || ""
    );

    // Find name and phone number columns
    const nameIndex = headers.findIndex((h) => h.includes("name"));
    const phoneIndex = headers.findIndex(
      (h) => h.includes("phone") || h.includes("number")
    );

    if (nameIndex === -1 || phoneIndex === -1) {
      throw new Error(
        'Excel file must contain "name" and "phone_number" columns'
      );
    }

    const recipients: Recipient[] = [];

    for (let i = 1; i < jsonData.length; i++) {
      const row = jsonData[i];
      if (!row || row.length === 0) continue;

      const name = row[nameIndex]?.toString().trim() || "";
      const phoneNumber = row[phoneIndex]?.toString().trim() || "";

      if (name && phoneNumber) {
        recipients.push({
          id: Date.now() + i,
          name,
          phoneNumber,
        });
      }
    }

    if (recipients.length === 0) {
      throw new Error("No valid recipients found in the Excel file");
    }

    return recipients;
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <>
      {/* Upload Method Selection */}
      <div className="sm:flex justify-between mb-6">
        <div className="flex items-center space-x-4 mb-4">
          <Button
            onClick={() => onUploadMethodChange("file-upload")}
            className={`px-4 py-3 h-[46px] rounded-xl text-sm font-medium ${
              uploadMethod === "file-upload"
                ? "bg-[#4A48FF] text-white hover:bg-[#3a38ef]"
                : "bg-white text-gray-900 border border-gray-300 hover:bg-gray-100"
            }`}
          >
            File Upload
          </Button>
          <Button
            onClick={() => onUploadMethodChange("manual-input")}
            className={`px-4 py-3 h-[46px] rounded-xl text-sm font-medium ${
              uploadMethod === "manual-input"
                ? "bg-[#4A48FF] text-white hover:bg-[#3a38ef]"
                : "bg-white text-gray-900 border border-gray-300 hover:bg-gray-100"
            }`}
          >
            Manual Input
          </Button>
        </div>
        <div className="flex">
          {uploadMethod === "file-upload" ? (
            <Button
              variant="outline"
              onClick={onDownloadSampleFile}
              className="px-4 py-3 h-[46px] rounded-xl border-gray-300 text-gray-900 hover:bg-gray-100 text-sm font-medium"
            >
              <Download className="h-5 w-5 min-h-5 min-w-5 mr-2" />
              Download Sample File
            </Button>
          ) : (
            <Button
              variant="outline"
              onClick={onAddRecipient}
              className="px-4 py-3 h-[46px] rounded-xl border-gray-300 text-gray-900 hover:bg-gray-100 text-sm font-medium"
            >
              <Plus className="h-5 w-5 min-h-5 min-w-5 mr-2" />
              Add Recipient
            </Button>
          )}
        </div>
      </div>

      {/* File Upload Area */}
      {uploadMethod === "file-upload" && (
        <>
          <div className="mb-6">
            <div
              className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                isDragOver ? "border-[#4A48FF] bg-[#EDEDFF]" : "border-gray-300"
              } ${isProcessing ? "opacity-50 pointer-events-none" : ""}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <Upload
                className={`h-12 w-12 mx-auto mb-4 ${
                  isDragOver ? "text-[#4A48FF]" : "text-gray-400"
                }`}
              />
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {isProcessing ? "Processing file..." : "Upload recipient file"}
              </h3>
              <p className="font-bold font-manrope text-gray-600 mb-4">
                Drag and drop your CSV or Excel file here, or click to browse
              </p>
              <Button
                variant="outline"
                className="border-gray-300 text-gray-700 hover:bg-gray-50"
                onClick={handleBrowseClick}
                disabled={isProcessing}
              >
                Choose File
              </Button>
              <p className="text-base font-bold font-manrope text-gray-500 mt-2">
                csv, .xlsx (max 25MB)
              </p>

              {/* Hidden file input */}
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,.xlsx,.xls"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>

            {/* Error message */}
            {uploadError && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-red-700 font-semibold text-base">{uploadError}</p>
              </div>
            )}

            {/* Success message */}
            {recipients.length > 0 && !uploadError && (
              <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-xl">
                <p className="text-green-700 font-semibold text-base">
                  Successfully uploaded {recipients.length} recipient
                  {recipients.length !== 1 ? "s" : ""}
                </p>
              </div>
            )}
          </div>

          {/* Template Information */}
          <div className="mb-8">
            <p className="text-gray-700 font-bold font-manrope">
              Template includes: name, phone_number
            </p>
          </div>
        </>
      )}

      {/* Manual Input Area */}
      {uploadMethod === "manual-input" && (
        <>
          {/* Manual Input Fields */}
          <div className="mb-6">
            {recipients.map((recipient, index) => (
              <div key={recipient.id} className="flex items-end space-x-4 mb-4">
                <div className="flex-1">
                  <label className="block text-base font-manrope font-bold text-gray-900 mb-2">
                    Name
                  </label>
                  <Input
                    placeholder="Enter Name"
                    value={recipient.name}
                    onChange={(e) =>
                      onRecipientChange(index, "name", e.target.value)
                    }
                    className="w-full bg-white border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF] rounded-xl"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-base font-manrope font-bold text-gray-900 mb-2">
                    Phone Number
                  </label>
                  <Input
                    placeholder="Enter number"
                    value={recipient.phoneNumber}
                    onChange={(e) =>
                      onRecipientChange(index, "phoneNumber", e.target.value)
                    }
                    className="w-full bg-white border-gray-300 focus:border-[#4A48FF] focus:ring-[#4A48FF] rounded-xl"
                  />
                </div>
                {recipients.length > 1 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onRemoveRecipient(index)}
                    className="text-red-500 hover:text-red-700 hover:bg-red-50 !ml-2 mb-4 h-6 w-6"
                  >
                    <Trash2 className="h-5 w-5 min-h-5 min-w-5" />
                  </Button>
                )}
              </div>
            ))}
          </div>

          {/* Summary Section */}
          <div className="mb-8">
            <div className="bg-[#EDEDFF] rounded-lg p-4">
              <h3 className="text-sm font-bold text-gray-900 mb-2">Summary</h3>
              <div className="flex space-x-6 text-sm text-gray-900">
                <span>Recipient Count: {recipients.length}</span>
                <span>Input Method: Manual</span>
                <span>Status: Draft</span>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
