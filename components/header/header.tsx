"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  Moon,
  Bell,
  ChevronDown,
  User,
  Mail,
  Settings,
  LogOut,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";

interface HeaderProps {
  onMobileMenuToggle?: () => void;
}

export default function Header({ onMobileMenuToggle }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { user, logout, isAuthenticated, isLoading } = useAuth();

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsUserDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Pages that should show search input
  const pagesWithSearch = ["/dashboard", "/ai-agent/agentdetail"];
  const shouldShowSearch = pagesWithSearch.includes(pathname);

  // Handle logout
  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      setIsUserDropdownOpen(false);
      await logout();
      router.push("/auth/signin");
    } catch (error) {
      console.error("Logout failed:", error);
      // Even if logout fails, redirect to signin
      router.push("/auth/signin");
    } finally {
      setIsLoggingOut(false);
    }
  };

  // Get user display information
  const userName =
    user?.name || user?.username || (isLoading ? "Loading..." : "User");
  const userEmail =
    user?.email || (isLoading ? "Loading..." : "user@example.com");
  const userInitials = userName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <>
      {/* Header */}
      <header className="bg-white border border-gray-300 p-6 sm:py-6">
        <div className="flex items-center justify-between">
          {/* Mobile Menu Button - Always on left */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onMobileMenuToggle}
            className="lg:hidden mr-2"
          >
            <Image
              src="/images/dashboard/menu-button.svg"
              alt="Toggle menu"
              width={20}
              height={20}
              className="filter brightness-0"
            />
          </Button>

          {/* Center Content */}
          <div className="flex items-center flex-1 justify-center lg:justify-start">
            {/* Search Bar - Only show on Dashboard and AI Agent pages */}
            {shouldShowSearch && (
              <div className="flex items-center max-w-sm lg:max-w-md">
                <div className="relative w-full rounded-lg">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 " />
                  <Input
                    placeholder="Search"
                    className="pl-10 w-full h-12 bg-gray-100 border-gray-200 text-sm font-semibold font-manrope focus:border-[#4A48FF]"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-2 lg:space-x-4">
            {/* Dark Mode Button - Hidden on mobile */}
            <Button
              variant="outline"
              className="hidden lg:flex h-12 bg-gray-100 border-gray-200 text-gray-900 hover:bg-gray-200 font-bold font-manrope rounded-xl"
            >
              <Moon className="h-4 w-4 mr-2" />
              Dark
            </Button>

            {/* Notifications */}
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5 min-w-5 min-h-5" />
              <span className="absolute top-0 right-0 h-5 w-5 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center font-manrope">
                2
              </span>
            </Button>

            {/* User Profile */}
            <DropdownMenu>
              <DropdownMenuTrigger
                className="flex items-center space-x-2 cursor-pointer focus-visible:border-none focus-visible:ring-0 focus-visible:outline-none"
                onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
              >
                <Avatar className="h-10 w-10">
                  <AvatarImage
                    src={user?.profile_image_url || "/images/user-profile.jpg"}
                  />
                  <AvatarFallback>{userInitials}</AvatarFallback>
                </Avatar>
                <ChevronDown
                  className={`h-4 w-4 text-gray-600 hidden lg:block transition-transform duration-200 ${
                    isUserDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </DropdownMenuTrigger>

              {/* Dropdown Menu */}
              {isUserDropdownOpen && (
                <DropdownMenuContent
                  className="mt-2 w-auto bg-white border border-gray-200 rounded-lg shadow-lg z-50"
                  align="end"
                  ref={dropdownRef}
                >
                  <DropdownMenuItem className="p-3 flex flex-row justify-start items-center gap-1.5 border-b border-gray-100">
                    <User className="w-5 h-5 min-w-5 min-h-5" />
                    <p className="text-base text-gray-900">{userName}</p>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="p-3 flex flex-row justify-start items-center gap-1.5 border-b border-gray-100">
                    <Mail className="w-5 h-5 min-w-5 min-h-5" />
                    <p className="text-base text-gray-900">{userEmail}</p>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="p-3 flex flex-row justify-start items-center gap-1.5 border-b border-gray-100">
                    <Link
                      href="/settings"
                      className="flex flex-row justify-start items-center gap-1.5"
                    >
                      <Settings className="w-5 h-5 min-w-5 min-h-5" />
                      <p className="text-base text-gray-900">Setting</p>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="p-3 flex flex-row justify-start items-center gap-1.5 border-gray-100">
                    <Button
                      onClick={handleLogout}
                      disabled={isLoggingOut}
                      className="w-full bg-[#4A48FF] hover:bg-[#3a38ef] disabled:bg-gray-400 disabled:cursor-not-allowed text-white text-base font-semibold rounded-xl flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      {isLoggingOut ? "Logging out..." : "Logout"}
                    </Button>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              )}
            </DropdownMenu>
          </div>
        </div>
      </header>
    </>
  );
}
