"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, Facebook, Linkedin, Youtube, Instagram } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export default function Footer() {
  return (
    <footer className="bg-[#00021F] text-white py-12 md:py-16 px-6 md:px-24 w-screen -mx-4 md:-mx-[47px]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-4 md:gap-36 text-center md:text-left md:justify-between">
          {/* Company Information */}
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-4">
              <Image
                src="/images/logo.png"
                alt="AssistMind AI"
                width={200}
                height={32}
              />
            </div>
            <p className="text-gray-300 leading-relaxed font-semibold">
              AssistMind AI provides 24/7 AI-powered agents that answer calls,
              book appointments, and capture leads so your business never misses
              an opportunity.
            </p>
          </div>

          <div className="flex-1 flex flex-col md:flex-row flex-wrap gap-4 justify-between">
            <div>
              <h3 className="font-bold text-lg md:text-xl mb-4">Quick links</h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="#features"
                    className="text-gray-300 hover:text-white transition-colors text-sm md:text-base font-semibold"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    href="#how-it-works"
                    className="text-gray-300 hover:text-white transition-colors text-sm md:text-base font-semibold"
                  >
                    How it works
                  </Link>
                </li>
                <li>
                  <Link
                    href="#resources"
                    className="text-gray-300 hover:text-white transition-colors text-sm md:text-base font-semibold"
                  >
                    Resources
                  </Link>
                </li>
                <li>
                  <Link
                    href="#pricing"
                    className="text-gray-300 hover:text-white transition-colors text-sm md:text-base font-semibold"
                  >
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href="#faq"
                    className="text-gray-300 hover:text-white transition-colors font-semibold"
                  >
                    FAQs
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg md:text-xl mb-4">Resources</h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors text-sm md:text-base font-semibold"
                  >
                    Get A Demo
                  </Link>
                </li>
                <li>
                  <Link
                    href="/signup/meet-agent"
                    className="text-gray-300 hover:text-white transition-colors text-sm md:text-base font-semibold"
                  >
                    Start Free Trial
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors text-sm md:text-base font-semibold"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors text-sm md:text-base font-semibold"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors text-sm md:text-base font-semibold"
                  >
                    Cookie Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Us */}
          <div className="flex-1">
            <h3 className="font-bold text-lg md:text-xl mb-4 text-center md:text-left">
              Contact us
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-2 md:justify-start">
                <Mail className="w-5 h-5 text-gray-300" strokeWidth={2.5} />
                <a
                  href="mailto:hello@assistmind.ai"
                  className="text-gray-300 hover:text-white transition-colors text-sm md:text-base font-semibold"
                >
                  hello@assistmind.ai
                </a>
              </div>

              {/* Social Media Icons */}
              <div className="flex gap-8 pt-2 justify-center md:justify-start">
                <Facebook className="w-6 h-6 cursor-pointer" />
                <Linkedin className="w-6 h-6 cursor-pointer" />
                <Instagram className="w-6 h-6 cursor-pointer" />
                <Youtube className="w-6 h-6 cursor-pointer" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
