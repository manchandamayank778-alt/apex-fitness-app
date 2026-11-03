import React from "react";
import { Card } from "../../../components/ui/Card";
import { DayCaloriePoint } from "../../../types/activity";

interface WeeklyCalorieBarChartProps {
  data: DayCaloriePoint[];
  onViewReport: () => void;
}

export function WeeklyCalorieBarChart({ data, onViewReport }: WeeklyCalorieBarChartProps) {
  const maxVal = Math.max(...data.map((d) => d.val), 650);

  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-white font-semibold text-base font-display">Weekly Caloric Burn</h3>
        <button
          onClick={onViewReport}
          className="text-[#FF3B30] text-xs font-semibold cursor-pointer hover:underline"
        >
          Full report
        </button>
      </div>
      <Card variant="dark" padding="md" rounded="2xl">
        <div className="flex items-end gap-2 h-24 pt-2">
          {data.map((d, i) => {
            const heightPct = (d.val / maxVal) * 100;
            const isToday = d.isToday || i === data.length - 1;

            return (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1.5 group">
                <div className="w-full relative rounded-t-lg" style={{ height: "64px" }}>
                  <div
                    className="absolute bottom-0 w-full rounded-lg transition-all duration-500 ease-out group-hover:brightness-125"
                    style={{
                      height: `${heightPct}%`,
                      background: isToday
                        ? "linear-gradient(to top, #FF3B30 0%, #FF8C35 100%)"
                        : "rgba(255, 255, 255, 0.1)",
                      boxShadow: isToday ? "0 0 10px rgba(255, 59, 48, 0.45)" : "none",
                    }}
                  />
                </div>
                <span
                  className="text-[10px] font-semibold transition-colors"
                  style={{ color: isToday ? "#FF3B30" : "#666" }}
                >
                  {d.day}
                </span>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
