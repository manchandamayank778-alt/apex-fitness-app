import React from "react";
import { Card } from "../../../components/ui/Card";

export function PerformanceTilesGrid() {
  const tiles = [
    { emoji: "🔥", label: "Energy Expenditure", value: "487 kcal", change: "+12% vs avg" },
    { emoji: "⚡", label: "Time in Heart Zone", value: "47 min", change: "Optimal threshold" },
    { emoji: "🏃", label: "Aerobic Cadence", value: "12 days", change: "Peak streak" },
    { emoji: "📊", label: "Daily Milestones", value: "3/4 tasks", change: "75% completed" },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 mb-4">
      {tiles.map((t) => (
        <Card key={t.label} variant="dark" padding="md" rounded="2xl">
          <span className="text-2xl">{t.emoji}</span>
          <div className="text-white font-bold text-lg font-display mt-2">{t.value}</div>
          <div className="text-gray-500 text-xs font-medium">{t.label}</div>
          <div className="text-[#30D158] text-[10px] font-semibold mt-1">{t.change}</div>
        </Card>
      ))}
    </div>
  );
}
