import React from "react";
import { Button } from "@/components/ui/button";
import { NavigationTab } from "./types";

interface NavigationTabsProps {
  tabs: NavigationTab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export default function NavigationTabs({
  tabs,
  activeTab,
  onTabChange,
}: NavigationTabsProps) {
  return (
    <div className="bg-white rounded-[20px] p-1 shadow-md w-auto sm:w-[564px]">
      <nav
        className="overflow-x-auto"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
        }}
      >
        <div className="flex gap-1">
          {tabs.map((tab) => (
            <Button
              key={tab.id}
              variant="ghost"
              onClick={() => onTabChange(tab.id)}
              className={`w-full rounded-2xl p-4 h-12 text-lg font-bold font-manrope transition-colors ${
                activeTab === tab.id
                  ? "bg-[#EDEDFF] text-[#4A48FF]"
                  : "text-gray-900 hover:bg-gray-50"
              }`}
            >
              {tab.label}
            </Button>
          ))}
        </div>
      </nav>
    </div>
  );
}
