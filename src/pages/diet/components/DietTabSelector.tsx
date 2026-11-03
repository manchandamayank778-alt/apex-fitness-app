import React from "react";

export type DietTab = "today" | "plan" | "recipes";

interface DietTabSelectorProps {
  activeTab: DietTab;
  onTabChange: (tab: DietTab) => void;
}

export function DietTabSelector({ activeTab, onTabChange }: DietTabSelectorProps) {
  const tabs: { id: DietTab; label: string }[] = [
    { id: "today", label: "Today's Log" },
    { id: "plan", label: "Meal Plan" },
    { id: "recipes", label: "Recipes" },
  ];

  return (
    <div
      className="flex rounded-2xl p-1 mb-4 select-none"
      style={{ background: "#111111", border: "1px solid rgba(255, 255, 255, 0.06)" }}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className="flex-1 py-2 rounded-xl text-xs font-semibold capitalize transition-all duration-200 cursor-pointer"
            style={{
              background: isActive
                ? "linear-gradient(135deg, #FF3B30 0%, #FF5C35 100%)"
                : "transparent",
              color: isActive ? "#ffffff" : "#666666",
              boxShadow: isActive ? "0 2px 10px rgba(255, 59, 48, 0.3)" : "none",
              fontFamily: "Inter, sans-serif",
            }}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
