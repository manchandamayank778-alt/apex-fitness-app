import React from "react";

interface QuickPromptChipsProps {
  suggestions: string[];
  onSelect: (text: string) => void;
}

export function QuickPromptChips({ suggestions, onSelect }: QuickPromptChipsProps) {
  return (
    <div
      className="px-4 pb-2 flex gap-2 overflow-x-auto flex-shrink-0 select-none"
      style={{ scrollbarWidth: "none" }}
    >
      {suggestions.map((s) => (
        <button
          key={s}
          onClick={() => onSelect(s)}
          className="flex-shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all active:scale-95 cursor-pointer hover:bg-[#FF3B30]/20"
          style={{
            background: "rgba(255, 59, 48, 0.12)",
            border: "1px solid rgba(255, 59, 48, 0.28)",
            color: "#FF3B30",
            fontFamily: "Inter, sans-serif",
          }}
        >
          {s}
        </button>
      ))}
    </div>
  );
}
