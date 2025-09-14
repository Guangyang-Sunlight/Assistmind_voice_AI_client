import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Recipient } from "./types";

interface RecipientsTableProps {
  recipients: Recipient[];
}

export default function RecipientsTable({ recipients }: RecipientsTableProps) {
  return (
    <Card className="rounded-lg shadow-md">
      <CardHeader>
        <CardTitle className="text-xl sm:text-2xl font-bold font-manrope">
          Recipients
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
                <th className="bg-gray-200 text-center py-3 px-2 sm:px-4 sm:py-5 text-sm sm:text-base font-semibold font-manrope text-gray-700 uppercase min-w-36">
                  LANGUAGE
                </th>
                <th className="bg-gray-200 text-center py-3 px-2 sm:px-4 sm:py-5 text-sm sm:text-base font-semibold font-manrope text-gray-700 uppercase min-w-36">
                  STATUS
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recipients.map((recipient) => (
                <tr key={recipient.id} className="hover:bg-gray-50">
                  <td className="py-3 px-2 sm:px-4 sm:py-5 text-sm text-gray-900 font-medium">
                    {recipient.name}
                  </td>
                  <td className="text-center py-3 px-2 sm:px-4 sm:py-5 text-sm text-gray-900 font-medium">
                    {recipient.number}
                  </td>
                  <td className="text-center py-3 px-2 sm:px-4 sm:py-5 text-sm text-gray-900 font-medium">
                    {recipient.language}
                  </td>
                  <td className="text-center py-3 px-2 sm:px-4 sm:py-5">
                    <Badge
                      className={`text-xs px-2 py-1 rounded-full ${recipient.statusColor}`}
                    >
                      {recipient.status}
                    </Badge>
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
