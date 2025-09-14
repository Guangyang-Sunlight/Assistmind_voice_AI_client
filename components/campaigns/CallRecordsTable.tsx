import React, { useState } from "react";
import { Download, Play, Info, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface CallRecord {
  id: number;
  name: string;
  number: string;
  status: string;
  statusColor: string;
  duration: string;
  hasRecording: boolean;
}

interface CallRecordsTableProps {
  records: CallRecord[];
  showTooltip: boolean;
  onToggleTooltip: () => void;
  // onDownloadRecording: (recordId: number) => void;
  // onPlayRecording: (recordId: number) => void;
}

export default function CallRecordsTable({
  records,
  showTooltip,
  onToggleTooltip,
}: // onDownloadRecording,
// onPlayRecording,
CallRecordsTableProps) {
  const [loadingStates, setLoadingStates] = useState<{
    [key: string]: boolean;
  }>({});

  const handleDownload = async (recordId: number) => {
    setLoadingStates((prev) => ({ ...prev, [`download-${recordId}`]: true }));
    try {
      // await onDownloadRecording(recordId);
    } finally {
      setLoadingStates((prev) => ({
        ...prev,
        [`download-${recordId}`]: false,
      }));
    }
  };

  const handlePlay = async (recordId: number) => {
    setLoadingStates((prev) => ({ ...prev, [`play-${recordId}`]: true }));
    try {
      // await onPlayRecording(recordId);
    } finally {
      setLoadingStates((prev) => ({ ...prev, [`play-${recordId}`]: false }));
    }
  };

  return (
    <Card className="rounded-2xl shadow-md">
      <CardHeader className="px-4">
        <CardTitle className="text-xl sm:text-2xl font-bold font-manrope">
          Call Records
        </CardTitle>
      </CardHeader>
      <CardContent className="px-4">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="bg-gray-200 rounded-l-md text-left py-3 px-2 sm:px-4 sm:py-5 text-sm sm:text-base font-semibold font-manrope text-gray-700 uppercase min-w-44">
                  NAME
                </th>
                <th className="bg-gray-200 text-center py-3 px-2 sm:px-4 sm:py-5 text-sm sm:text-base font-semibold font-manrope text-gray-700 uppercase min-w-36">
                  NUMBER
                </th>
                <th className="bg-gray-200 flex justify-center items-center gap-2 w-full text-center py-3 px-2 sm:px-4 sm:py-5 text-sm sm:text-base font-semibold font-manrope text-gray-700 uppercase">
                  STATUS
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={onToggleTooltip}
                  >
                    <Info
                      className="w-4 h-4 text-[#4F4F54] cursor-pointer"
                      strokeWidth={2}
                    />
                  </Button>
                </th>
                <th className="bg-gray-200 text-center py-3 px-2 sm:px-4 sm:py-5 text-sm sm:text-base font-semibold font-manrope text-gray-700 uppercase">
                  DURATION
                </th>
                <th className="bg-gray-200 rounded-r-md text-center py-3 px-2 sm:px-4 sm:py-5 text-sm sm:text-base font-semibold font-manrope text-gray-700 uppercase">
                  ACTIONS
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {records.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50">
                  <td className="py-3 px-2 sm:px-4 sm:py-5 text-sm text-gray-900 font-medium">
                    <div className="flex flex-col sm:block">
                      <span className="font-medium">{record.name}</span>
                    </div>
                  </td>
                  <td className="text-center py-3 px-2 sm:px-4 sm:py-5 text-sm text-gray-900">
                    {record.number}
                  </td>
                  <td className="text-center py-3 px-2 sm:px-4 sm:py-5">
                    <Badge
                      className={`text-xs px-2 py-1 rounded-full ${record.statusColor}`}
                    >
                      {record.status}
                    </Badge>
                  </td>
                  <td className="text-center font-semibold py-3 px-2 sm:px-4 sm:py-5 text-sm text-gray-900">
                    {record.duration}
                  </td>
                  <td className="text-center py-3 px-2 sm:px-4 sm:py-5">
                    <div className="flex justify-center items-center w-full gap-2">
                      <Button
                        size="icon"
                        className="h-8 w-12 rounded-full bg-gray-200 hover:bg-gray-300"
                        disabled={
                          !record.hasRecording ||
                          loadingStates[`download-${record.id}`]
                        }
                        onClick={() => handleDownload(record.id)}
                      >
                        {loadingStates[`download-${record.id}`] ? (
                          <Loader2 className="h-4 w-4 animate-spin text-gray-500" />
                        ) : (
                          <Download className="h-4 w-4 text-gray-500" />
                        )}
                      </Button>
                      <Button
                        size="icon"
                        className="h-8 w-12 rounded-full bg-gray-200 hover:bg-gray-300"
                        disabled={
                          !record.hasRecording ||
                          loadingStates[`play-${record.id}`]
                        }
                        onClick={() => handlePlay(record.id)}
                      >
                        {loadingStates[`play-${record.id}`] ? (
                          <Loader2 className="h-4 w-4 animate-spin text-gray-500" />
                        ) : (
                          <Play className="h-4 w-4 text-gray-500" />
                        )}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
