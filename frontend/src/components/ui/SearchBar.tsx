import React from "react";
import { SearchIcon, FilterIcon } from "../icons/Icons";

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  onFilterClick?: () => void;
}

export function SearchBar({
  value,
  onChange,
  placeholder = "Search...",
  onFilterClick,
}: SearchBarProps) {
  return (
    <div
      className="flex items-center gap-3 px-4 py-3 rounded-2xl transition-all focus-within:border-[#FF3B30]/50"
      style={{ background: "#111111", border: "1px solid rgba(255, 255, 255, 0.07)" }}
    >
      <SearchIcon size={16} color="#666" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 bg-transparent text-white text-sm outline-none placeholder-gray-600 font-normal"
        style={{ fontFamily: "Inter, sans-serif" }}
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="text-gray-500 hover:text-white text-xs px-1 cursor-pointer"
        >
          ✕
        </button>
      )}
      {onFilterClick && (
        <button
          onClick={onFilterClick}
          className="w-7 h-7 rounded-xl flex items-center justify-center cursor-pointer transition-colors"
          style={{ background: "rgba(255, 59, 48, 0.15)" }}
        >
          <FilterIcon size={12} color="#FF3B30" />
        </button>
      )}
    </div>
  );
}
