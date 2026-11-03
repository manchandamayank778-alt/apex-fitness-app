import React from "react";
import { Card } from "../../../components/ui/Card";
import { DayCaloriePoint } from "../../../types/activity";

interface WeeklyBarChartDetailProps {
  data: DayCaloriePoint[];
}

export function WeeklyBarChartDetail({ data }: WeeklyBarChartDetailProps) {
  const maxVal = Math.max(...data.map((d) => d.val), 650);

  return (
    <Card variant="dark" padding="md" rounded="2xl" className="mb-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold text-xs font-display">Daily Caloric Dispersion</h3>
        <span className="text-gray-500 text-[11px] font-medium">Avg 461 kcal/day</span>
      </div>

      <div className="flex items-end gap-2 h-24">
        {data.map((d, i) => {
          const heightPct = (d.val / maxVal) * 100;
          const isToday = d.isToday || i === data.length - 1;

          return (
            <div key={d.day} className="flex-1 flex flex-col items-center gap-1.5 group">
              <div className="relative w-full rounded-t-lg" style={{ height: "76px" }}>
                <div
                  className="absolute bottom-0 w-full rounded-lg transition-all duration-500 ease-out group-hover:brightness-125"
                  style={{
                    height: `${heightPct}%`,
                    background: isToday
                      ? "linear-gradient(to top, #FF3B30 0%, #FF6B35 100%)"
                      : "rgba(255, 255, 255, 0.1)",
                    boxShadow: isToday ? "0 0 10px rgba(255, 59, 48, 0.45)" : "none",
                  }}
                />
              </div>
              <span
                className="text-[10px] font-semibold"
                style={{ color: isToday ? "#FF3B30" : "#666666" }}
              >
                {d.day}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
