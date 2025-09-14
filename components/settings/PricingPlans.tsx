"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Check, CircleCheck, CircleX } from "lucide-react";
import { settingsService } from "@/lib/services/settingsService";
import { showToast } from "@/lib/utils/toast";

export interface PricingPlansProps {
  onChangePlan: () => void;
}

const plans = [
  {
    id: "essential",
    name: "Essential",
    price: "$99",
    period: "per month",
    popular: true,
    background: "bg-white",
    textColor: "text-[#1C1C1E]",
    textColor2: "text-[#535862]",
    buttonVariant: "default",
    buttonText: "Try it Free",
    keyFeatures: [
      { text: "Minutes included 250", included: true },
      { text: "Price per extra Minute $0.40", included: true },
    ],
    otherFeatures: [
      { text: "AI Agent trained on your business", included: true },
      { text: "Email & SMS call alerts", included: true },
      { text: "Choose voice & tone", included: true },
      { text: "Appointment Booking", included: true },
      { text: "Call Transfer to Human", included: true },
      { text: "Simultaneous call handling", included: false },
      { text: "Upload Training Docs", included: false },
      { text: "Campaigns", included: false },
      { text: "Dedicated Account Manager", included: false },
    ],
    buttonAction: async () => {
      try {
        const result = await settingsService.changePlan("essential");
        if (result.success) {
          showToast.success(result.message);
        } else {
          showToast.error(result.message);
        }
      } catch (error) {
        showToast.error("Failed to change plan");
      }
    },
  },
  {
    id: "plus",
    name: "Plus",
    price: "$299",
    period: "per month",
    popular: false,
    background: "bg-[#1614A0]",
    textColor: "text-white",
    textColor2: "text-white",
    buttonVariant: "outline",
    buttonText: "Try it Free",
    keyFeatures: [
      { text: "Minutes included 750", included: true },
      { text: "Price per extra Minute $0.35", included: true },
    ],
    otherFeatures: [
      { text: "AI Agent trained on your business", included: true },
      { text: "Email & SMS call alerts", included: true },
      { text: "Choose voice & tone", included: true },
      { text: "Appointment Booking", included: true },
      { text: "Call Transfer to Human", included: true },
      { text: "Simultaneous call handling", included: true },
      { text: "Upload Training Docs", included: true },
      { text: "Campaigns", included: true },
      { text: "Dedicated Account Manager", included: false },
    ],
    buttonAction: async () => {
      try {
        const result = await settingsService.changePlan("plus");
        if (result.success) {
          showToast.success(result.message);
        } else {
          showToast.error(result.message);
        }
      } catch (error) {
        showToast.error("Failed to change plan");
      }
    },
  },
  {
    id: "elite",
    name: "Elite",
    price: "$499",
    period: "per month",
    popular: false,
    background: "bg-white",
    textColor: "text-[#1C1C1E]",
    textColor2: "text-[#535862]",
    buttonVariant: "default",
    buttonText: "Try it Free",
    keyFeatures: [
      { text: "Minutes included 1250", included: true },
      { text: "Price per extra Minute $0.30", included: true },
    ],
    otherFeatures: [
      { text: "AI Agent trained on your business", included: true },
      { text: "Email & SMS call alerts", included: true },
      { text: "Choose voice & tone", included: true },
      { text: "Appointment Booking", included: true },
      { text: "Call Transfer to Human", included: true },
      { text: "Simultaneous call handling", included: true },
      { text: "Upload Training Docs", included: true },
      { text: "Campaigns", included: true },
      { text: "Dedicated Account Manager", included: true },
    ],
    buttonAction: async () => {
      try {
        const result = await settingsService.changePlan("elite");
        if (result.success) {
          showToast.success(result.message);
        } else {
          showToast.error(result.message);
        }
      } catch (error) {
        showToast.error("Failed to change plan");
      }
    },
  },
];

export default function PricingPlans({ onChangePlan }: PricingPlansProps) {
  return (
    <section className="bg-white rounded-3xl max-w-7xl mx-auto w-full">
      <div className="flex flex-col gap-16 w-full">
        <div className="flex flex-col gap-9">
          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`relative transition-all duration-300 hover:shadow-xl ${
                  plan.background === "bg-[#1614A0]"
                    ? "bg-[#1614A0] border-none"
                    : "bg-white border border-gray-200"
                }`}
              >
                {/* Plan Header */}
                <CardHeader className="text-left p-8 flex flex-col gap-8">
                  <div className="flex flex-col gap-5">
                    <div className="flex items-center justify-between">
                      <h3
                        className={`text-2xl font-semibold font-manrope ${plan.textColor}`}
                      >
                        {plan.name}
                      </h3>
                      {/* Popular Badge */}
                      {plan.popular && (
                        <span className="bg-[#F9F5FF] text-[#6941C6] border border-[#E9D7FE] px-4 py-1 rounded-full text-sm font-medium">
                          Popular
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline justify-start gap-2">
                      <span
                        className={`text-[60px] font-extrabold font-manrope ${plan.textColor}`}
                      >
                        {plan.price}
                      </span>
                      <span
                        className={`font-bold font-manrope ${plan.textColor2}`}
                      >
                        {plan.period}
                      </span>
                    </div>
                    <h4
                      className={`font-bold text-2xl font-manrope ${plan.textColor}`}
                    >
                      Key Features
                    </h4>
                    <div className="flex flex-col gap-2">
                      <ul className="text-base font-medium font-manrope flex flex-col gap-4">
                        {plan.keyFeatures.map((feature, featureIndex) => (
                          <li
                            key={featureIndex}
                            className="flex items-center space-x-3"
                          >
                            <CircleCheck
                              className={`w-5 h-5 flex-shrink-0 ${
                                plan.background === "bg-[#1614A0]"
                                  ? "text-white"
                                  : "text-[#4A48FF]"
                              }`}
                            />
                            <span className={plan.textColor}>
                              {feature.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Button
                    variant={
                      plan.buttonVariant === "outline" ? "outline" : "default"
                    }
                    className={`w-full font-bold h-14 rounded-xl text-[18px] font-manrope ${
                      plan.background === "bg-[#1614A0]"
                        ? "bg-white text-[#414651] hover:bg-gray-100"
                        : "bg-[#4A48FF] hover:bg-[#4A48FF] text-white"
                    }`}
                    onClick={() => plan.buttonAction()}
                  >
                    {plan.buttonText}
                  </Button>
                </CardHeader>

                {/* Key Features */}
                <CardContent className="flex flex-col gap-5 p-8">
                  {/* Other Features */}
                  <div className="flex flex-col gap-6">
                    <h4
                      className={`font-bold text-2xl font-manrope ${plan.textColor}`}
                    >
                      OTHER FEATURES
                    </h4>
                    <ul className="text-base font-medium font-manrope flex flex-col gap-4">
                      {plan.otherFeatures.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="flex items-center space-x-3"
                        >
                          {feature.included ? (
                            <CircleCheck
                              className={`w-5 h-5 flex-shrink-0 ${
                                plan.background === "bg-[#1614A0]"
                                  ? "text-[#EDEDEE]"
                                  : "text-[#4A48FF]"
                              }`}
                            />
                          ) : (
                            <CircleX
                              className={`w-5 h-5 flex-shrink-0 ${
                                plan.background === "bg-[#1614A0]"
                                  ? "text-[#EDEDEE]"
                                  : "text-[#4A48FF]"
                              }`}
                            />
                          )}
                          <span
                            className={`text-base font-medium font-manrope ${plan.textColor}`}
                          >
                            {feature.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
