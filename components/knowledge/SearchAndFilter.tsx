import React from "react";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FilterState } from "./types";
import { FILTER_OPTIONS } from "./constants";

interface SearchAndFilterProps {
  filterState: FilterState;
  onSearchChange: (query: string) => void;
  onFilterChange: (filter: string) => void;
}

export default function SearchAndFilter({
  filterState,
  onSearchChange,
  onFilterChange,
}: SearchAndFilterProps) {
  return (
    <div className="flex flex-col justify-between items-start gap-4 mb-6 2xl:flex-row 2xl:gap-2 2xl:items-center">
      {/* Search Row */}
      <div className="flex items-center gap-2 w-full 2xl:w-auto">
        <div className="relative w-full 2xl:w-auto">
          <Input
            placeholder="Search..."
            value={filterState.searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full h-12 px-12 border-none bg-gray-100 2xl:w-56"
          />
          {filterState.searchQuery && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 transform -translate-y-1/2 h-6 w-6"
              onClick={() => onSearchChange("")}
            >
              <X className="h-3 w-3" />
            </Button>
          )}
          <Search className="absolute left-4 top-3 w-6 h-6 text-gray-500" />
        </div>
        <Button className="w-12 h-12 rounded-xl bg-[#4A48FF] hover:bg-[#3A38FF] sm:w-[80px]">
          <Search className="w-6 h-6 min-w-6 min-h-6" />
        </Button>
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap justify-start gap-2 w-full 2xl:justify-end">
        {FILTER_OPTIONS.map((filter) => (
          <Button
            key={filter}
            variant={
              filterState.selectedFilter === filter ? "default" : "outline"
            }
            size="sm"
            onClick={() => onFilterChange(filter)}
            className={`h-12 px-4 text-sm font-bold rounded-xl sm:text-base ${
              filterState.selectedFilter === filter
                ? "bg-[#4A48FF] hover:bg-[#3A38FF]"
                : ""
            }`}
          >
            {filter}
          </Button>
        ))}
      </div>
    </div>
  );
}
