"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Play } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function Home() {
  const router = useRouter();

  const handlePlayClick = () => {
    // Scroll to the AI Agent Demo section
    const aiAgentSection = document.getElementById("ai-agent-demo");
    if (aiAgentSection) {
      aiAgentSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative bg-[#060483] rounded-3xl w-full mx-auto"
    >
      <div
        className="absolute left-[50%] top-[50%] -translate-x-1/2 -translate-y-1/2 w-1/2 aspect-square rounded-full blur-3xl opacity-60"
        style={{
          background:
            "radial-gradient(circle, #4342E8 0%, rgba(67, 66, 232, 0.8) 30%, rgba(6, 4, 131, 0.6) 70%, transparent 100%)",
        }}
      />

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-6 pb-0 md:px-6 md:py-20 md:pb-0 text-center flex flex-col gap-9 justify-center items-center">
        {/* Hero Content */}
        <div className="flex flex-col gap-12 md:gap-[54px] items-center px-2 md:px-20">
          <h1 className="text-[34px] md:text-[56px] font-bold font-poppins text-white leading-tight">
            Turn every call into a lead with 24/7 AI agents for your business
          </h1>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full md:w-1/2">
            <Button
              className="bg-[#4A48FF] hover:bg-[#4A48FF] border border-[#4A48FF] text-white text-lg py-3 h-14 font-bold font-manrope rounded-xl flex-1 w-full"
              onClick={() => {
                router.push("/signup/meet-agent");
              }}
            >
              Try Free
            </Button>
            <Button
              variant="outline"
              className="border-white text-[#414651] text-lg py-3 h-14 font-bold font-manrope rounded-xl flex-1 w-full"
              onClick={handlePlayClick}
            >
              <Play
                className="w-5 h-5 min-w-5 min-h-5 p-0.5 rounded-full border-2 border-[#414651] mr-1 text-[#414651]"
                strokeWidth={3}
              />
              Listen to AI in action
            </Button>
          </div>
        </div>
        <Image
          src="/images/landing/computer.svg"
          alt="Computer"
          width={999}
          height={643}
          className="w-full max-w-[90%]"
        />
      </div>
    </section>
  );
}
