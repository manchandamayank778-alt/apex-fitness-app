import React from "react";
import { WorkoutCategory } from "../../../types/workout";

interface WorkoutCategoryTabsProps {
  categories: WorkoutCategory[];
  activeCategory: WorkoutCategory;
  onSelectCategory: (category: WorkoutCategory) => void;
}

export function WorkoutCategoryTabs({
  categories,
  activeCategory,
  onSelectCategory,
}: WorkoutCategoryTabsProps) {
  return (
    <div
      className="flex gap-2 px-5 mb-5 overflow-x-auto select-none"
      style={{ scrollbarWidth: "none" }}
    >
      {categories.map((cat) => {
        const isActive = cat === activeCategory;
        return (
          <button
            key={cat}
            onClick={() => onSelectCategory(cat)}
            className="flex-shrink-0 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer active:scale-95"
            style={{
              background: isActive
                ? "linear-gradient(135deg, #FF3B30 0%, #FF5C35 100%)"
                : "#111111",
              color: isActive ? "#ffffff" : "#666666",
              border: isActive ? "none" : "1px solid rgba(255, 255, 255, 0.07)",
              boxShadow: isActive ? "0 4px 14px rgba(255, 59, 48, 0.35)" : "none",
              fontFamily: "Inter, sans-serif",
            }}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
