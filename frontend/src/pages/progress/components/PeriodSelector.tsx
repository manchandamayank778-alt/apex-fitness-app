import React from "react";
import { ProgressPeriod } from "../../../types/progress";

interface PeriodSelectorProps {
  period: ProgressPeriod;
  onPeriodChange: (period: ProgressPeriod) => void;
}

export function PeriodSelector({ period, onPeriodChange }: PeriodSelectorProps) {
  const periods: ProgressPeriod[] = ["week", "month", "year"];

  return (
    <div className="flex gap-2 select-none">
      {periods.map((p) => {
        const isActive = period === p;
        return (
          <button
            key={p}
            onClick={() => onPeriodChange(p)}
            className="px-4 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all duration-200 cursor-pointer"
            style={{
              background: isActive
                ? "linear-gradient(135deg, #FF3B30 0%, #FF5C35 100%)"
                : "#111111",
              color: isActive ? "#ffffff" : "#666666",
              border: isActive ? "none" : "1px solid rgba(255, 255, 255, 0.07)",
              boxShadow: isActive ? "0 2px 10px rgba(255, 59, 48, 0.35)" : "none",
              fontFamily: "Inter, sans-serif",
            }}
          >
            {p === "week" ? "Week" : p === "month" ? "Month" : "Year"}
          </button>
        );
      })}
    </div>
  );
}
