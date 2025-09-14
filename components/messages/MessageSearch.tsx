import React from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageSearchProps } from "./types";

export default function MessageSearch({
  placeholder = "Search messages...",
  onSearch,
  className = "",
}: MessageSearchProps) {
  const [query, setQuery] = React.useState("");

  const handleSearch = () => {
    onSearch(query);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div
      className={`flex items-center space-x-3 w-full sm:w-auto ${className}`}
    >
      <Input
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyPress={handleKeyPress}
        className="w-full h-12 pl-12 border-none bg-gray-100 lg:w-64"
      />
      <Button
        className="w-12 h-12 rounded-xl bg-[#4A48FF] hover:bg-[#3A38FF] sm:w-[100px]"
        onClick={handleSearch}
      >
        <Search className="w-6 h-6 min-w-6 min-h-6" />
      </Button>
      <Search className="absolute w-6 h-6 text-gray-500" />
    </div>
  );
}
