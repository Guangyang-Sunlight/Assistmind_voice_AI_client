import React from "react";
import { Search, RefreshCw, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CampaignFilters as CampaignFiltersType } from "./types";
import { STATUS_OPTIONS, DATE_RANGE_OPTIONS, SORT_OPTIONS } from "./constants";

interface CampaignFiltersProps {
  filters: CampaignFiltersType;
  onFiltersChange: (filters: CampaignFiltersType) => void;
}

export default function CampaignFilters({
  filters,
  onFiltersChange,
}: CampaignFiltersProps) {
  const handleFilterChange = (
    key: keyof CampaignFiltersType,
    value: string
  ) => {
    onFiltersChange({
      ...filters,
      [key]: value,
    });
  };

  return (
    <div className="bg-white rounded-2xl p-4 shadow-md sm:p-5">
      <div className="flex flex-col items-start gap-3 2xl:flex-row 2xl:items-center">
        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <Input
            placeholder="Search campaigns..."
            value={filters.search}
            onChange={(e) => handleFilterChange("search", e.target.value)}
            className="w-full h-12 pl-12 border-none bg-gray-100 lg:w-64"
          />
          <Button className="w-12 h-12 rounded-xl bg-[#4A48FF] hover:bg-[#3A38FF] sm:w-[100px]">
            <Search className="w-6 h-6 min-w-6 min-h-6" />
          </Button>
          <Search className="absolute w-6 h-6 text-gray-500" />
        </div>

        <div className="flex flex-col justify-between items-start gap-4 w-full md:flex-row md:items-center">
          <div className="flex flex-row items-center gap-2 sm:gap-3">
            <Select
              value={filters.status}
              onValueChange={(value) => handleFilterChange("status", value)}
            >
              <SelectTrigger className="w-[110px] h-12 pl-2 pr-1 bg-white border-gray-200 text-sm font-bold font-manrope rounded-xl sm:px-3 sm:w-36 sm:text-base">
                <SelectValue placeholder="Completed" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                {STATUS_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={filters.dateRange}
              onValueChange={(value) => handleFilterChange("dateRange", value)}
            >
              <SelectTrigger className="w-[120px] h-12 pl-2 pr-1 bg-white border-gray-200 text-sm font-bold font-manrope rounded-xl sm:px-3 sm:w-36 sm:text-base">
                <SelectValue placeholder="Last 7 days" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                {DATE_RANGE_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={filters.sortBy}
              onValueChange={(value) => handleFilterChange("sortBy", value)}
            >
              <SelectTrigger className="w-20 h-12 pl-2 pr-1 bg-white border-gray-200 text-sm font-bold font-manrope rounded-xl sm:px-3 sm:w-28 sm:text-base">
                <SelectValue placeholder="Newest" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                {SORT_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-3">
            <Button
              variant="outline"
              size="sm"
              className="h-12 px-2 bg-white border-gray-200 text-sm font-bold font-manrope rounded-xl sm:text-base sm:px-3"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-12 px-2 bg-white border-gray-200 text-sm font-bold font-manrope rounded-xl sm:text-base sm:px-3"
            >
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
