"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";

export interface BillingInformationProps {
  onUpdateInformation: () => void;
  onCancelSubscription: () => void;
  onChangePlan: () => void;
}

export default function BillingInformation({
  onUpdateInformation,
  onCancelSubscription,
  onChangePlan,
}: BillingInformationProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-4 mb-6 border border-gray-300 sm:p-6">
      <div className="flex flex-col items-start justify-between gap-4 mb-6 sm:flex-row sm:items-center">
        <h2 className="text-2xl font-bold font-manrope text-gray-900">
          Billing Information
        </h2>
        <button
          onClick={onUpdateInformation}
          className="flex items-center space-x-1 text-gray-600 text-sm hover:text-gray-800 font-semibold font-manrope"
        >
          <span>Update Information</span>
          <Edit className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-4 sm:space-y-6">
        {/* Name and Email Row */}
        <div className="flex gap-4">
          <div>
            <p className="text-sm font-semibold font-manrope text-gray-900 mb-2 sm:text-lg">
              Name
            </p>
            <p className="text-base font-bold font-manrope text-gray-900 sm:text-lg">
              Alex B.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold font-manrope text-gray-900 mb-2 sm:text-lg">
              Email
            </p>
            <p className="text-base font-bold font-manrope text-gray-900 sm:text-lg">
              alexb.@gmail.com
            </p>
          </div>
        </div>

        {/* Amount Row */}
        <div className="flex flex-col items-start justify-between gap-4 w-full sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold font-manrope text-gray-900 mb-2 sm:text-lg">
              Amount
            </p>
            <p className="truncate text-lg font-bold font-manrope text-gray-900 sm:text-xl">
              $50 per month
            </p>
          </div>
          {/* Action Buttons */}
          <div className="flex flex-col justify-end gap-4 mt-0 w-full sm:mt-6 sm:flex-row">
            <Button
              onClick={onCancelSubscription}
              className="h-14 bg-[#f36666] hover:bg-red-500 text-white px-4 py-2 rounded-xl font-semibold font-manrope text-base"
            >
              Cancel Subscription
            </Button>
            <Button
              onClick={onChangePlan}
              className="h-14 bg-white border-2 border-gray-300 hover:bg-gray-50 text-gray-900 px-6 py-2 rounded-xl font-semibold font-manrope text-base"
            >
              Change Plan
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
