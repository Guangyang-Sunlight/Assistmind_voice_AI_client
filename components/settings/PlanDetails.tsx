"use client";

import React from "react";
import { Button } from "@/components/ui/button";

export interface PlanDetailsProps {
  onManageSubscription: () => void;
}

export default function PlanDetails({
  onManageSubscription,
}: PlanDetailsProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-4 mb-6 sm:p-6">
      <h2 className="text-2xl font-bold font-manrope text-gray-900 mb-6 sm:text-3xl">
        Plan Details
      </h2>
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:gap-14">
        <div className="flex-1 flex-col space-y-6">
          {/* Current Plan Row */}
          <div className="flex justify-between items-center pb-3 border-b border-gray-200">
            <span className="text-base font-semibold font-manrope text-gray-900 lg:text-lg">
              Current Plan:
            </span>
            <span className="inline-block bg-purple-100 text-purple-700 px-3 py-1 rounded-lg text-base font-semibold font-manrope">
              Pro Plan
            </span>
          </div>

          {/* Payment Method Row */}
          <div className="flex justify-between items-center pb-3 border-b border-gray-200">
            <span className="text-base font-semibold font-manrope text-gray-900 lg:text-lg">
              Payment Method:
            </span>
            <span className="text-base font-semibold font-manrope text-gray-900 lg:text-lg">
              **** 4562 VISA
            </span>
          </div>

          {/* Next Invoice Amount Row */}
          <div className="flex justify-between items-center pb-3 border-b border-gray-200">
            <span className="text-base font-semibold font-manrope text-gray-900 lg:text-lg">
              Next Invoice Amount:
            </span>
            <span className="text-base font-semibold font-manrope text-gray-900 lg:text-lg">
              $462.50
            </span>
          </div>
        </div>

        <div className="flex-1 flex-col space-y-6">
          {/* Next Invoice Date Row */}
          <div className="flex justify-between items-center pb-3 border-b border-gray-200">
            <span className="text-base font-semibold font-manrope text-gray-900 lg:text-lg">
              Next Invoice Date:
            </span>
            <span className="text-base font-semibold font-manrope text-gray-900 lg:text-lg">
              Jul 16, 2025
            </span>
          </div>

          {/* Status Row */}
          <div className="flex justify-between items-center pb-3 border-b border-gray-200">
            <span className="text-base font-semibold font-manrope text-gray-900 lg:text-lg">
              Status:
            </span>
            <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-lg text-base font-semibold font-manrope">
              Active
            </span>
          </div>
        </div>
      </div>

      {/* Manage Subscription Button */}
      <div className="flex justify-end mt-6">
        <Button
          onClick={onManageSubscription}
          className="w-full bg-[#4A48FF] hover:bg-[#4A48FF] text-white px-6 py-3 rounded-xl font-bold text-base h-14 font-manrope sm:w-auto"
        >
          Manage Subscription
        </Button>
      </div>
    </div>
  );
}
