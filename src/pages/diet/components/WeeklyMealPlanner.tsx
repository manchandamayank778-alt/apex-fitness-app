import React, { useState } from "react";
import { Meal } from "../../../types/diet";

interface WeeklyMealPlannerProps {
  meals: Meal[];
}

export function WeeklyMealPlanner({ meals }: WeeklyMealPlannerProps) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const [activeDay, setActiveDay] = useState(2); // Wednesday default

  return (
    <div className="px-5">
      {/* Day Ribbon Selector */}
      <div className="flex gap-2 mb-5 overflow-x-auto select-none" style={{ scrollbarWidth: "none" }}>
        {days.map((d, i) => {
          const isActive = activeDay === i;
          return (
            <button
              key={d}
              onClick={() => setActiveDay(i)}
              className="flex-shrink-0 flex flex-col items-center w-12 py-2.5 rounded-2xl transition-all duration-200 cursor-pointer active:scale-95"
              style={{
                background: isActive
                  ? "linear-gradient(135deg, #FF3B30 0%, #FF5C35 100%)"
                  : "#111111",
                border: isActive ? "none" : "1px solid rgba(255, 255, 255, 0.07)",
                boxShadow: isActive ? "0 4px 12px rgba(255, 59, 48, 0.35)" : "none",
              }}
            >
              <span
                className="text-[10px] font-medium"
                style={{ color: isActive ? "rgba(255,255,255,0.8)" : "#555555" }}
              >
                {d}
              </span>
              <span
                className="text-sm font-bold mt-0.5 font-display"
                style={{ color: isActive ? "#ffffff" : "#888888" }}
              >
                {i + 12}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-3">
        {meals.map((m) => (
          <div
            key={m.type}
            className="rounded-2xl overflow-hidden flex gap-3 p-3 transition-colors hover:border-white/20"
            style={{ background: "#111111", border: "1px solid rgba(255, 255, 255, 0.06)" }}
          >
            <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
              <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-gray-500 text-[11px] font-medium">
                {m.emoji} {m.type}
              </div>
              <div className="text-white font-semibold text-xs mt-0.5 font-display">{m.name}</div>
              <div className="text-gray-500 text-[11px] mt-0.5">{m.calories} kcal • Macro balanced</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
