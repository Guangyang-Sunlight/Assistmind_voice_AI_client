"use client";

import { Card, CardContent } from "@/components/ui/card";

const steps = [
  {
    number: "01",
    title: "We learn your business",
    description: "Pulling data from your website, services, and FAQs.",
  },
  {
    number: "02",
    title: "You customize the voice, tone & tasks",
    description: "Choose what the agent should say and do.",
  },
  {
    number: "03",
    title: "Go live in minutes",
    description:
      "Your agent answers calls 24/7 and delivers leads directly to you.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-[#080686] rounded-3xl max-w-7xl mx-auto pt-10 pb-16 md:pb-[165px] px-6 md:px-11 relative"
    >
      <div
        className="absolute left-[50%] top-[50%] -translate-x-1/2 -translate-y-1/2 w-1/3 aspect-square rounded-full blur-3xl opacity-60"
        style={{
          background:
            "radial-gradient(circle, #4342E8 0%, rgba(67, 66, 232, 0.8) 30%, rgba(6, 4, 131, 0.6) 70%, transparent 100%)",
        }}
      />
      <div className="max-w-7xl mx-auto flex flex-col gap-4 md:gap-16 relative">
        {/* Section Header */}
        <div className="text-center flex flex-col gap-4">
          <h2 className="text-2xl sm:text-[40px] font-bold font-poppins text-white leading-tight">
            How it works
          </h2>
        </div>

        {/* Steps Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-10">
          {steps.map((step, index) => (
            <Card
              key={index}
              className="bg-white border-0 shadow-lg rounded-xl hover:shadow-xl transition-shadow duration-300 border-none"
            >
              <CardContent className="p-8 text-center flex flex-col gap-3">
                {/* Step Number */}
                <div
                  className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto ${
                    index === 1 ? "bg-[#2752E7]" : "bg-[#4A48FF]"
                  }`}
                >
                  <span className="text-white font-bold text-3xl">
                    {step.number}
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  {/* Step Title */}
                  <h3 className="text-xl font-bold font-manrope text-[#2C3131]">
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p className="text-[#38383C] leading-relaxed text-base font-semibold font-manrope">
                    {step.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
