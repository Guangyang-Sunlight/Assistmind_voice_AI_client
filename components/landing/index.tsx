"use client";

import React from "react";
import Header from "./Header";
import Home from "./Home";
import Features from "./Features";
import HowItWorks from "./HowItWorks";
import Resources from "./Resources";
import Pricing from "./Pricing";
import Footer from "./Footer";

export default function Landing() {
  return (
    <div className="bg-white flex flex-col gap-[26px]">
      <Header />
      <div className="flex flex-col gap-8 px-4 md:px-8 sm:gap-[100px]">
        <Home />
        <Features />
        <HowItWorks />
        <Pricing />
        <Resources />
        <Footer />
      </div>
    </div>
  );
}
