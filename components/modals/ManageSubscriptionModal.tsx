"use client";

import React from "react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

interface ManageSubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onChangePlan: () => void;
  onUpdatePayment: () => void;
  onCancelSubscription: () => void;
  onDownloadInvoice: () => void;
  subscriptionData?: {
    plan: string;
    amount: string;
    status: string;
    nextBillingDate: string;
    paymentMethod: string;
  };
}

export default function ManageSubscriptionModal({
  isOpen,
  onClose,
  onChangePlan,
  onUpdatePayment,
  onCancelSubscription,
  onDownloadInvoice,
  subscriptionData = {
    plan: "Business plan",
    amount: "$50",
    status: "Active",
    nextBillingDate: "July 16, 2026",
    paymentMethod: "**** 4562 VISA",
  },
}: ManageSubscriptionModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[95vw] w-full mx-auto bg-white !rounded-2xl p-4 sm:p-6 md:p-8 lg:p-6 sm:max-w-lg md:max-w-xl overflow-y-auto max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <DialogTitle className="text-xl font-bold font-manrope text-gray-900 sm:text-2xl lg:text-3xl leading-tight">
            Manage your subscription
          </DialogTitle>
        </div>

        {/* Subscription Details */}
        <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
          <div className="flex justify-between items-center">
            <p className="text-sm sm:text-base font-semibold font-manrope text-gray-600">
              Plan
            </p>
            <p className="text-sm sm:text-base font-bold font-manrope text-gray-900">
              {subscriptionData.plan}
            </p>
          </div>
          <div className="flex justify-between items-center">
            <p className="text-sm sm:text-base font-semibold font-manrope text-gray-600">
              Amount
            </p>
            <p className="text-sm sm:text-base font-bold font-manrope text-gray-900">
              {subscriptionData.amount}
            </p>
          </div>
          <div className="flex justify-between items-center">
            <p className="text-sm sm:text-base font-semibold font-manrope text-gray-600">
              Status
            </p>
            <span className="inline-block bg-green-100 text-green-700 px-2 sm:px-3 py-1 rounded-full text-sm sm:text-base font-semibold font-manrope">
              {subscriptionData.status}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <p className="text-sm sm:text-base font-semibold font-manrope text-gray-600">
              Next Billing date
            </p>
            <p className="text-sm sm:text-base font-bold font-manrope text-gray-900">
              {subscriptionData.nextBillingDate}
            </p>
          </div>
          <div className="flex justify-between items-center">
            <p className="text-sm sm:text-base font-semibold font-manrope text-gray-600">
              Payment method
            </p>
            <p className="text-sm sm:text-base font-bold font-manrope text-gray-900">
              {subscriptionData.paymentMethod}
            </p>
          </div>
          <div className="flex justify-between items-center">
            <p className="text-sm sm:text-base font-semibold font-manrope text-gray-600">
              Download invoice
            </p>
            <button
              onClick={onDownloadInvoice}
              className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-semibold font-manrope p-1 rounded-lg hover:bg-blue-50"
            >
              <Image
                src="/images/settings/download.svg"
                alt="download"
                width={40}
                height={40}
                className="w-4 h-4 sm:w-5 sm:h-5"
              />
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 sm:space-y-3">
          <Button
            onClick={onChangePlan}
            className="w-full h-12 sm:h-14 text-sm sm:text-base bg-white border-2 border-gray-300 text-gray-900 hover:bg-gray-50 font-semibold font-manrope rounded-xl"
          >
            Change Plan
          </Button>
          <Button
            onClick={onUpdatePayment}
            className="w-full h-12 sm:h-14 text-sm sm:text-base bg-white border-2 border-gray-300 text-gray-900 hover:bg-gray-50 font-semibold font-manrope rounded-xl"
          >
            Update Payment method
          </Button>
          <Button
            onClick={onCancelSubscription}
            className="w-full h-12 sm:h-14 text-sm sm:text-base bg-red-500 hover:bg-red-600 text-white font-semibold font-manrope rounded-xl"
          >
            Cancel subscription
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
