import React from "react";
import { StreakData } from "../../../types/progress";
import { Card } from "../../../components/ui/Card";

interface StreakTrackerBannerProps {
  streak: StreakData | null;
}

export function StreakTrackerBanner({ streak }: StreakTrackerBannerProps) {
  const currentDays = streak?.currentStreakDays || 12;
  const bestDays = streak?.bestStreakDays || 21;

  return (
    <Card variant="gradient-red" padding="lg" rounded="3xl" className="mb-5">
      <div
        className="absolute right-0 top-0 w-32 h-32 opacity-15 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #FF3B30 0%, transparent 70%)",
          transform: "translate(20%, -20%)",
        }}
      />
      <div className="flex items-center justify-between">
        <div>
          <div className="text-gray-400 text-xs font-semibold mb-1">Current Streak 🔥</div>
          <div className="text-white font-black text-5xl font-display">{currentDays}</div>
          <div className="text-gray-400 text-xs mt-1">consecutive days active</div>
        </div>
        <div className="text-right">
          <div className="text-gray-400 text-xs font-semibold mb-1">Personal Best</div>
          <div className="text-[#FF3B30] font-bold text-2xl font-display">{bestDays}</div>
          <div className="text-gray-500 text-xs">days</div>
        </div>
      </div>

      {/* 14-day history indicators */}
      <div className="flex gap-1.5 mt-5">
        {Array.from({ length: 14 }).map((_, i) => {
          const isCompleted = i < currentDays;
          return (
            <div
              key={i}
              className="flex-1 h-2 rounded-full transition-all duration-300"
              style={{
                background: isCompleted
                  ? "linear-gradient(90deg, #FF3B30 0%, #FF6B35 100%)"
                  : "rgba(255, 255, 255, 0.1)",
                boxShadow: isCompleted ? "0 0 6px rgba(255, 59, 48, 0.5)" : "none",
              }}
            />
          );
        })}
      </div>
    </Card>
  );
}
