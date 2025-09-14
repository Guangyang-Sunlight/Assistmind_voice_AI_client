import React from 'react'
import { Button } from '@/components/ui/button'

export interface TabItem {
  id: string
  label: string
}

interface CampaignDetailTabsProps {
  tabs: TabItem[]
  activeTab: string
  onTabChange: (tabId: string) => void
}

export default function CampaignDetailTabs({
  tabs,
  activeTab,
  onTabChange
}: CampaignDetailTabsProps) {
  return (
    <nav
      className="overflow-x-auto"
      style={{
        scrollbarWidth: "none",
        msOverflowStyle: "none",
        WebkitOverflowScrolling: "touch",
      }}
    >
      <div className="flex flex-row gap-2 bg-white rounded-[20px] p-1.5 shadow-md m-0.5 w-full h-14 sm:w-fit sm:h-[68px]">
        {tabs.map((tab) => (
          <Button
            key={tab.id}
            variant="ghost"
            onClick={() => onTabChange(tab.id)}
            className={`rounded-2xl h-11 px-3 sm:px-10 py-3.5 text-base sm:text-lg font-manrope font-bold transition-colors flex-1 sm:flex-none sm:h-14 ${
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
  );
}