"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function Header() {
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-white px-4 sm:px-6 py-4 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex-shrink-0 cursor-pointer" onClick={() => router.push("/")}>
          <Image
            src="/images/logo2.png"
            alt="AssistMind AI"
            width={160}
            height={32}
            className="w-48 lg:w-52"
          />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          <Link
            href="/"
            className="text-lg text-[#4A48FF] font-extrabold font-manrope hover:text-[#4A48FF] transition-colors"
          >
            Home
          </Link>
          <Link
            href="#features"
            className="text-lg text-[#4F4F54] hover:text-[#4A48FF] font-bold font-manrope transition-colors"
          >
            Features
          </Link>
          <Link
            href="#how-it-works"
            className="text-lg text-[#4F4F54] hover:text-[#4A48FF] font-bold font-manrope transition-colors"
          >
            How it works
          </Link>
          <Link
            href="#resources"
            className="text-lg text-[#4F4F54] hover:text-[#4A48FF] font-bold font-manrope transition-colors"
          >
            Resources
          </Link>
          <Link
            href="#pricing"
            className="text-lg text-[#4F4F54] hover:text-[#4A48FF] font-bold font-manrope transition-colors"
          >
            Pricing
          </Link>
        </nav>

        {/* Desktop CTA Buttons */}
        <div className="hidden lg:flex items-center space-x-4">
          <Button
            variant="outline"
            className="text-lg border-[#C8C8CA] border-2 text-[#211A1A] font-bold font-manrope rounded-lg"
            onClick={() => {
              router.push("/auth/signin");
            }}
          >
            Sign In
          </Button>
          <Button
            className="text-lg bg-[#4A48FF] hover:bg-[#4A48FF] text-white font-bold font-manrope rounded-lg"
            onClick={() => {
              router.push("/signup/meet-agent");
            }}
          >
            Sign Up
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMobileMenu}
          className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-200 shadow-lg">
            {/* Mobile Navigation Links */}
            <nav className="flex flex-col space-y-2">
              <Link
                href="/"
                className="text-[#4A48FF] font-bold font-manrope px-3 py-2 rounded-md hover:bg-gray-50 transition-colors"
                onClick={closeMobileMenu}
              >
                Home
              </Link>
              <Link
                href="#features"
                className="text-[#4F4F54] hover:text-[#4A48FF] font-semibold font-manrope px-3 py-2 rounded-md hover:bg-gray-50 transition-colors"
                onClick={closeMobileMenu}
              >
                Features
              </Link>
              <Link
                href="#how-it-works"
                className="text-[#4F4F54] hover:text-[#4A48FF] font-semibold font-manrope px-3 py-2 rounded-md hover:bg-gray-50 transition-colors"
                onClick={closeMobileMenu}
              >
                How it works
              </Link>
              <Link
                href="#resources"
                className="text-[#4F4F54] hover:text-[#4A48FF] font-semibold font-manrope px-3 py-2 rounded-md hover:bg-gray-50 transition-colors"
                onClick={closeMobileMenu}
              >
                Resources
              </Link>
              <Link
                href="#pricing"
                className="text-[#4F4F54] hover:text-[#4A48FF] font-semibold font-manrope px-3 py-2 rounded-md hover:bg-gray-50 transition-colors"
                onClick={closeMobileMenu}
              >
                Pricing
              </Link>
            </nav>

            {/* Mobile CTA Buttons */}
            <div className="flex flex-col space-y-3 pt-4 border-t border-gray-200">
              <Button
                variant="outline"
                className="border-[#C8C8CA] border-2 text-[#211A1A] font-semibold font-manrope rounded-lg w-full"
                onClick={() => {
                  closeMobileMenu();
                  router.push("/auth/signin");
                }}
              >
                Sign In
              </Button>
              <Button
                className="bg-[#4A48FF] hover:bg-[#4A48FF] text-white font-semibold font-manrope rounded-lg w-full"
                onClick={() => {
                  closeMobileMenu();
                  router.push("/signup/meet-agent");
                }}
              >
                Sign Up
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
