"use client";

import React from "react";
import { Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

interface CancelSubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  planName?: string;
}

export default function CancelSubscriptionModal({
  isOpen,
  onClose,
  onConfirm,
  planName = "Business plan",
}: CancelSubscriptionModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[95vw] w-full mx-auto bg-white !rounded-2xl p-4 sm:p-6 md:p-8 lg:p-6 sm:max-w-md md:max-w-lg overflow-y-auto max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-start pb-4 border-b border-b-gray-200">
          <DialogTitle className="text-xl font-bold font-manrope text-gray-900 sm:text-2xl lg:text-3xl leading-tight text-start">
            Cancel subscription
          </DialogTitle>
        </div>

        {/* Modal Content */}
        <div className="text-center mb-4">
          {/* Icon */}
          <div className="w-12 h-12 sm:w-16 sm:h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
            <Users className="w-6 h-6 sm:w-8 sm:h-8 text-red-600" />
          </div>

          {/* Confirmation Message */}
          <p className="text-sm sm:text-base text-gray-700 font-manrope mb-2 font-bold">
            You'll lose access to [premium features] at the end of your billing
            period.
          </p>
          <p className="text-sm sm:text-base text-gray-700 font-manrope font-bold">
            Are you sure you want to cancel your {planName}?
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col-reverse justify-end items-center gap-3 w-full sm:flex-row sm:justify-center">
          <Button
            onClick={onClose}
            className="w-full h-12 sm:h-14 text-sm sm:text-base bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold font-manrope rounded-xl"
          >
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            className="w-full h-12 sm:h-14 text-sm sm:text-base bg-red-500 hover:bg-red-600 text-white font-semibold font-manrope rounded-xl"
          >
            Confirm
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
